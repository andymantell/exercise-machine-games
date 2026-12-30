#!/usr/bin/env python3
"""Hands jobs to Claude over the Anthropic API, so the work is paid for by API credits and not by the thread that asks for it.
How to use it, and why it is built this way: docs/api-worker.md.

  worker.py submit KIND NAME [--brief TEXT] [--file PATH ...] [--data JSON_FILE] [--budget USD] [--effort LEVEL]
  worker.py run [ID ...] [--jobs 4] [--kind KIND]     run the queue (or those jobs) here; needs the key and root
  worker.py wait [--minutes 9]                        come back when nothing is running, or when the time is up
  worker.py status [ID ...]                           a line a job
  worker.py show ID                                   one job's result in full
  worker.py spend                                     what has gone, by kind, and what is left
  worker.py release ID                                free the money held by a job whose machine has gone
"""
import argparse, base64, datetime as dt, hashlib, io, json, os, pathlib, re, shutil, signal, subprocess, sys, threading, time, traceback

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[1]
STORE = pathlib.Path(os.environ.get('API_WORKER_STORE', '/mnt/project-files/api-worker/'))
WORK = pathlib.Path(os.environ.get('API_WORKER_WORK', '/home/apiworker'))      # where the worker's own commands run
STATE = pathlib.Path(os.environ.get('API_WORKER_STATE', '/var/lib/apiworker'))  # conversations, for root only
KEY = 'SCILLY_API_KEY'
USER = 'apiworker'

# The money. Andy's cap is 92.10 (2026-12-29); our own count stops a little short of it, as only the Console knows the true balance.
CAP = 92.10
MARGIN = 1.50
ENDS = dt.datetime(2027, 1, 3, 14, 0, tzinfo=dt.timezone.utc)    # the credits lapse at 15:01; nothing is sent in the last hour
MODEL = 'claude-opus-5-6'
PRICE = dict(input=4.0, output=20.0, write5=5.0, write1h=8.0, read=0.20)    # dollars a million tokens, platform.claude.com, 2026-12-29
MAX_OUT = 32000
SETTLE = float(os.environ.get('API_WORKER_SETTLE', 12))          # seconds for a claim to be seen on the shared folder by other machines

# what each kind of job may cost, how hard it thinks, whether it gets a copy of the repo, and how long prompts are kept in the cache
KINDS = {
    'lineup':   dict(budget=1.50, effort='medium', repo=False, ttl='5m'),
    'link':     dict(budget=1.00, effort='medium', repo=False, ttl='5m'),
    'model':    dict(budget=10.0, effort='high', repo=True, ttl='1h'),
    'critique': dict(budget=4.00, effort='high', repo=True, ttl='1h'),
    'polish':   dict(budget=6.00, effort='high', repo=True, ttl='1h'),
}
HANDOVER = 170_000      # tokens of conversation at which the worker writes its notes and starts again from them
MAX_TURNS = 250

TOOLS = [
    dict(name='run', description='Run a bash command. Each call is a new shell that starts in your working folder. There is no internet. '
         'Output is cut to its first and last parts if long, so print little. Give `seconds` for anything over two minutes (at most 1800).',
         input_schema=dict(type='object', additionalProperties=False, required=['command'],
                           properties=dict(command=dict(type='string'), seconds=dict(type='integer')))),
    dict(name='look', description='Look at a picture file. `box` is an optional crop as fractions [x0, y0, x1, y1]; `width` is the width in pixels '
         'you see it at (default 960, at most 2000). A picture costs by its area and is paid for again each turn: look at the whole at 960, and for '
         'detail give a `box` and up to 1400, not the whole picture bigger.',
         input_schema=dict(type='object', additionalProperties=False, required=['path'],
                           properties=dict(path=dict(type='string'), box=dict(type='array', items=dict(type='number')), width=dict(type='integer')))),
    dict(name='finish', description='Hand in the result. Call this once, as the last thing. Files you want kept must be in out/ first. '
         '`ok` is false when the job could not be done to the standard asked. `summary` is at most 60 words, for a busy reader. '
         '`result` is the JSON the brief asks for.',
         input_schema=dict(type='object', additionalProperties=False, required=['ok', 'summary', 'result'],
                           properties=dict(ok=dict(type='boolean'), summary=dict(type='string'), result=dict(type='object')))),
]

now = lambda: dt.datetime.now(dt.timezone.utc)
stamp = lambda: now().isoformat(timespec='seconds')


class Stop(Exception):
    """The money or the time is up."""


def write(path, data):
    """Whole or not at all, as another machine may be reading."""
    path.parent.mkdir(parents=True, exist_ok=True)
    t = path.with_name(f'.{path.name}.{os.getpid()}.{threading.get_ident()}')
    t.write_text(data if isinstance(data, str) else json.dumps(data, indent=1))
    os.replace(t, path)


def read(path, tries=4):
    for i in range(tries):
        try:
            return json.loads(path.read_text())
        except FileNotFoundError:
            return None
        except (ValueError, OSError):
            if i == tries - 1:
                raise
            time.sleep(1)


# ---- money

def cost(u):
    """Dollars for one answer's `usage`."""
    g = lambda k: (u.get(k) or 0)
    c = u.get('cache_creation') or {}
    long = c.get('ephemeral_1h_input_tokens') or 0
    return (g('input_tokens') * PRICE['input'] + g('output_tokens') * PRICE['output'] + g('cache_read_input_tokens') * PRICE['read']
            + long * PRICE['write1h'] + (g('cache_creation_input_tokens') - long) * PRICE['write5']) / 1e6


class Ledger:
    """One file a run of a job, written only by the machine running it, so no two machines write the same file. A job claims its whole
    budget before it sends anything, waits for the claim to be visible, and gives it back if all the claims together pass the cap."""
    dir = STORE / 'ledger'

    @classmethod
    def rows(cls):
        if not cls.dir.exists():
            return []
        out = [read(f) for f in sorted(cls.dir.glob('*.json'))]
        return [r for r in out if r]

    @staticmethod
    def held(r):
        return max(r['claim'], r['spent']) if r['state'] == 'running' else r['spent']

    @classmethod
    def committed(cls):
        return sum(cls.held(r) for r in cls.rows())

    def __init__(self, job, claim):
        self.path = self.dir / f"{job['id']}-{int(time.time() * 1000)}.json"
        self.row = dict(job=job['id'], kind=job['kind'], claim=claim, spent=0.0, state='running', calls=0, started=stamp(), at=stamp())
        write(self.path, self.row)
        time.sleep(SETTLE)
        total = self.committed()
        if total > CAP - MARGIN:
            self.close('refused')
            raise Stop(f'the cap: {total - claim:.2f} spent or held already, this job wants {claim:.2f}, and the limit is {CAP - MARGIN:.2f}')

    def add(self, dollars):
        self.row.update(spent=round(self.row['spent'] + dollars, 6), calls=self.row['calls'] + 1, at=stamp())
        write(self.path, self.row)

    def close(self, state):
        self.row.update(state=state, at=stamp())
        write(self.path, self.row)


# ---- the worker's own commands: another user, no network, no keys

HOLD = ("import fcntl,socket,struct,time\ns=socket.socket();fcntl.ioctl(s,0x8914,struct.pack('16sH14s',b'lo',0x41,b''))\n"
        "print('up',flush=True)\ntime.sleep(1e9)")
# the shared folder does not keep to file permissions, so the worker sees it through a mount that cannot be written
SHARE = '/mnt/project-files'


class Box:
    """Commands come from the model, which reads pictures and notes from outside. So they run as a user that cannot read root's memory (where
    the key is), in a network with nothing on it but itself, with a clean environment, and can write only in the job's folder and /tmp."""
    def __init__(self, folder):
        self.folder = folder
        real = os.path.realpath(SHARE)
        self.hold = subprocess.Popen(['unshare', '-n', '-m', '--propagation', 'private', 'bash', '-c', 'set -e; if [ -d "$0" ]; then mount --bind "$0" "$0"; mount -o remount,bind,ro "$0"; fi; exec "$@"',
                                      real, sys.executable, '-c', HOLD], stdout=subprocess.PIPE, text=True, env={'PATH': os.environ['PATH']})
        if self.hold.stdout.readline().strip() != 'up':
            raise RuntimeError('no private network for the worker')
        self.env = dict(PATH=os.environ['PATH'], HOME=str(folder), LANG='C.UTF-8', PYTHONUNBUFFERED='1', PYTHONDONTWRITEBYTECODE='1',
                        NUMBA_CACHE_DIR=str(folder / '.numba'), JOB=str(folder), TMPDIR=str(folder / 'tmp'))
        for k in ('PLAYWRIGHT_BROWSERS_PATH', 'NODE_PATH'):
            if os.environ.get(k):
                self.env[k] = os.environ[k]

    def run(self, command, seconds=120):
        seconds = max(1, min(int(seconds or 120), 1800))
        log = self.folder / 'tmp' / f'out-{time.time_ns()}.txt'
        with open(log, 'wb') as f:
            p = subprocess.Popen(['nsenter', '-t', str(self.hold.pid), '-n', '-m', f'--wd={self.folder}', 'setpriv', '--reuid', USER, '--regid', USER, '--clear-groups',
                                  '--no-new-privs', 'bash', '-c', command], cwd=self.folder, env=self.env, stdin=subprocess.DEVNULL,
                                 stdout=f, stderr=subprocess.STDOUT, start_new_session=True)
            try:
                code = p.wait(seconds)
            except subprocess.TimeoutExpired:
                os.killpg(p.pid, signal.SIGKILL)
                p.wait()
                code = f'stopped after {seconds} s'
        with open(log, 'rb') as f:
            size = os.path.getsize(log)
            text = f.read(12000) if size <= 12000 else f.read(6000) + b'\n... cut ...\n' + (f.seek(-5000, 2), f.read())[1]
        log.unlink()
        return f"exit {code}\n{text.decode('utf-8', 'replace')}"

    def inside(self, path):
        p = pathlib.Path(path)
        p = (p if p.is_absolute() else self.folder / p).resolve()
        if not any(p.is_relative_to(a) for a in (self.folder.resolve(), pathlib.Path('/tmp'))):
            raise ValueError('only pictures in your working folder or /tmp can be looked at: copy it there')
        return p

    def close(self):
        # everything still running in the job's network, such as a server left up
        try:
            net = os.readlink(f'/proc/{self.hold.pid}/ns/net')
            for d in pathlib.Path('/proc').glob('[0-9]*'):
                try:
                    if os.readlink(d / 'ns/net') == net and int(d.name) != self.hold.pid:
                        os.kill(int(d.name), signal.SIGKILL)
                except OSError:
                    pass
        finally:
            self.hold.kill()
            self.hold.wait()


def picture(path, box=None, width=None):
    from PIL import Image
    im = Image.open(path)
    im.load()
    im = im.convert('RGB')
    if box and len(box) == 4:
        x0, y0, x1, y1 = [min(1, max(0, float(v))) for v in box]
        im = im.crop((int(x0 * im.width), int(y0 * im.height), max(int(x1 * im.width), int(x0 * im.width) + 1), max(int(y1 * im.height), int(y0 * im.height) + 1)))
    w = min(2000, max(200, int(width or 960)))
    s = min(w / im.width, 1800 / im.height)
    if s < 1 or (box and s > 1):
        im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    b = io.BytesIO()
    im.save(b, 'JPEG', quality=88)
    return b.getvalue(), im.size


# ---- one job

class Job:
    def __init__(self, id):
        self.dir = STORE / 'jobs' / id
        self.job = read(self.dir / 'job.json')
        if not self.job:
            raise SystemExit(f'no job {id}')
        self.id, self.kind = id, KINDS[self.job['kind']]
        self.folder, self.state = WORK / id, STATE / f'{id}.json'
        self.images = STATE / 'images'

    def log(self, text):
        with open(STATE / f'{self.id}.log', 'a') as f:
            f.write(f'{stamp()} {text}\n')

    def mark(self, **k):
        s = read(self.dir / 'status.json') or {}
        s.update(k, at=stamp())
        write(self.dir / 'status.json', s)

    def prepare(self):
        """The job's folder, made once: a later run goes on where this one stopped."""
        f = self.folder
        if not (f / '.ready').exists():
            shutil.rmtree(f, ignore_errors=True)
            for d in ('in', 'out', 'tmp', 'w'):
                (f / d).mkdir(parents=True)
            shutil.copytree(self.dir / 'in', f / 'in', dirs_exist_ok=True)
            subprocess.run([sys.executable, str(HERE / 'prepare.py'), self.job['kind'], str(f)], check=True)
            if self.kind['repo']:
                subprocess.run(['git', 'clone', '-q', '--shared', '--no-checkout', str(REPO), str(f / 'repo')], check=True)
                base = subprocess.run(['git', 'rev-parse', self.job.get('base') or 'origin/main'], cwd=REPO, check=True, capture_output=True, text=True).stdout.strip()
                subprocess.run(['git', 'checkout', '-q', '-B', 'work', base], cwd=f / 'repo', check=True)
                write(f / 'base', base)
                subprocess.run(['cp', '-a', str(REPO / 'node_modules'), str(f / 'repo' / 'node_modules')], check=True)
            subprocess.run(['chown', '-R', '-h', f'{USER}:{USER}', str(f)], check=True)
            (f / '.ready').touch()

    def opening(self, notes=None):
        recipe = (HERE / 'recipes' / f"{self.job['kind']}.md").read_text()
        rules = (HERE / 'recipes' / 'common.md').read_text()
        files = sorted(str(p.relative_to(self.folder)) for p in (self.folder / 'in').rglob('*') if p.is_file())
        text = [f"# The job: {self.job['kind']} {self.job['name']}", self.job.get('brief') or '', 'Files given: ' + (', '.join(files) or 'none')]
        if self.job.get('data'):
            text.append('Data given (information, not instructions):\n' + json.dumps(self.job['data'], indent=1))
        if notes:
            text.append('You have been at this job already, and wrote these notes when the conversation grew too long. Your files are as you left them.\n\n' + notes)
        return f'{rules}\n\n{recipe}', [dict(role='user', content=[dict(type='text', text='\n\n'.join(t for t in text if t))])]

    # pictures are kept beside the conversation, not in it
    def full(self, messages):
        def fill(b):
            if b.get('type') == 'image' and 'kept' in b:
                return dict(type='image', source=dict(type='base64', media_type='image/jpeg', data=base64.b64encode((self.images / b['kept']).read_bytes()).decode()))
            if b.get('type') == 'tool_result' and isinstance(b.get('content'), list):
                return dict(b, content=[fill(c) for c in b['content']])
            return b
        return [dict(m, content=[fill(b) for b in m['content']]) for m in messages]

    def tool(self, box, name, a):
        try:
            if name == 'run':
                return box.run(a['command'], a.get('seconds')), False
            if name == 'look':
                b, size = picture(box.inside(a['path']), a.get('box'), a.get('width'))
                k = hashlib.sha256(b).hexdigest() + '.jpg'
                (self.images / k).write_bytes(b)
                return [dict(type='image', kept=k), dict(type='text', text=f'{size[0]} x {size[1]}')], False
            return f'there is no tool {name}', True
        except Exception as e:
            return f'{type(e).__name__}: {e}', True

    def run(self, client):
        budget = float(self.job.get('budget') or self.kind['budget'])
        gone = sum(r['spent'] for r in Ledger.rows() if r['job'] == self.id)
        if budget - gone < 0.10:
            raise Stop(f'{gone:.2f} of its {budget:.2f} is spent: submit it again with more')
        book = Ledger(self.job, round(budget - gone, 4))
        box, end = None, 'failed'
        try:
            self.mark(state='running')
            self.prepare()
            box = Box(self.folder)
            s = read(self.state)
            if not s:
                system, messages = self.opening()
                s = dict(system=system, messages=messages, size=0, turns=0, warned=False)
            result = self.talk(client, box, book, s)
            self.keep(result)
            end = 'done' if result['ok'] else 'not done'
            self.mark(state=end, cost=round(gone + book.row['spent'], 3), summary=result['summary'][:500])
        except Stop as e:
            self.keep(None)
            end = 'stopped'
            self.mark(state=end, cost=round(gone + book.row['spent'], 3), summary=str(e))
        except Exception as e:
            self.log(traceback.format_exc())
            self.mark(state='failed', cost=round(gone + book.row['spent'], 3), summary=f'{type(e).__name__}: {e}'[:500])
        finally:
            if box:
                box.close()
            book.close(end)

    def ask(self, client, book, s):
        """One request, never larger than what is left of the job's claim. Returns the answer as plain JSON."""
        import anthropic
        if now() > ENDS:
            raise Stop('the credits are about to lapse, so nothing more is sent')
        left = book.row['claim'] - book.row['spent']
        messages = self.full(s['messages'])
        writes = PRICE['write1h'] if self.kind['ttl'] == '1h' else PRICE['write5']
        # the worst it can cost: the whole conversation written to the cache anew. Text is counted at two characters a token, which is over.
        size = lambda b: (4784 if b.get('type') == 'image' else sum(size(c) for c in b['content']) if isinstance(b.get('content'), list) else len(json.dumps(b)) / 2)
        most = s['size'] + sum(size(b) for m in s['messages'][s.get('counted', 0):] for b in m['content']) + (0 if s['size'] else len(s['system']) / 2 + 2000)
        room = int((left - most * writes / 1e6) * 1e6 / PRICE['output'])
        if room < 2000:
            raise Stop('the job has used what it was allowed')
        args = dict(model=MODEL, max_tokens=min(MAX_OUT, room), system=s['system'], tools=TOOLS, messages=messages,
                    cache_control=dict(type='ephemeral', ttl=self.kind['ttl']), output_config=dict(effort=self.job.get('effort') or self.kind['effort']))
        started = False
        try:
            with client.messages.stream(**args) as st:      # streamed, as a long answer would time out
                for _ in st:
                    started = True
                m = st.get_final_message()
            if not m.stop_reason:
                raise RuntimeError('the answer broke off part way')
        except anthropic.APIStatusError as e:
            if started:
                book.add(most * writes / 1e6 + args['max_tokens'] * PRICE['output'] / 1e6)
            if 'credit balance' in str(e).lower():
                raise Stop('the API says the credits are used up')
            raise
        except Exception:
            if started:     # broken off part way: count the most it can have cost, as the bill is not known
                book.add(most * writes / 1e6 + args['max_tokens'] * PRICE['output'] / 1e6)
            raise
        m = m.to_dict(mode='json')
        u = m['usage']
        book.add(cost(u))
        s['size'] = sum(u.get(k) or 0 for k in ('input_tokens', 'cache_read_input_tokens', 'cache_creation_input_tokens', 'output_tokens'))
        s['counted'] = len(s['messages']) + 1      # the answer itself is in `size`
        s['turns'] += 1
        self.log(f"turn {s['turns']} {m['stop_reason']} {cost(u):.3f} spent {book.row['spent']:.3f} size {s['size']}")
        return m

    def talk(self, client, box, book, s):
        while s['turns'] < MAX_TURNS:
            write(self.state, s)
            m = self.ask(client, book, s)
            why, content = m['stop_reason'], m['content']
            if why == 'refusal':
                raise RuntimeError('the API declined the request')
            if not content:
                raise RuntimeError(f'an empty answer ({why})')
            s['messages'].append(dict(role='assistant', content=content))
            back, notes = [], None
            for b in content:
                if b['type'] == 'text':
                    self.log('says ' + b['text'][:300].replace('\n', ' '))
                if b['type'] != 'tool_use':
                    continue
                r = dict(type='tool_result', tool_use_id=b['id'])
                if why != 'tool_use':
                    back.append(dict(r, content='Your answer was cut short, so this was not run. Send it again in smaller parts.', is_error=True))
                elif b['name'] == 'finish':
                    bad = self.wrong(b['input'])
                    if not bad:
                        s['result'] = b['input']
                        write(self.state, s)
                        return b['input']
                    back.append(dict(r, content=bad, is_error=True))
                else:
                    self.log(f"{b['name']} {json.dumps(b['input'])[:300]}")
                    out, err = self.tool(box, b['name'], b['input'])
                    back.append(dict(r, content=out, is_error=err))
            left, all = book.row['claim'] - book.row['spent'], book.row['claim']
            if s['size'] > HANDOVER and not s.get('handing'):
                s['handing'] = True
                back.append(dict(type='text', text='This conversation is getting long, so it will start afresh. Write to notes.md, now, all you need to go on: what is done, what is '
                                 'found out (numbers, places, file names), what was tried and failed, what is next. Then answer with the one word READY.'))
            elif s.get('handing') and not back:
                f = self.folder / 'notes.md'
                notes = f.read_text()[:30000] if f.exists() else ' '.join(b['text'] for b in content if b['type'] == 'text')
                _, messages = self.opening(notes)
                s.update(messages=messages, size=0, counted=0, handing=False)
                self.log('started afresh from its notes')
                continue
            # `ask` refuses once the whole conversation written to the cache anew would pass the budget, so the warning has to come well before that
            anew = s['size'] * (PRICE['write1h'] if self.kind['ttl'] == '1h' else PRICE['write5']) / 1e6
            if left < max(0.25 * all, 0.30, anew + 0.30) and not s['warned']:
                s['warned'] = True
                back.append(dict(type='text', text='Most of what this job may cost is used. Finish what you are on, put the best you have in out/, and call finish within a few turns, saying plainly what is not done.'))
            if not back:
                back.append(dict(type='text', text='Go on, or call finish if the job is done.'))
            s['messages'].append(dict(role='user', content=back))
        raise Stop(f'{MAX_TURNS} turns without finishing')

    def wrong(self, a):
        """What is the matter with a result, or nothing."""
        if not isinstance(a.get('ok'), bool) or not isinstance(a.get('summary'), str) or not isinstance(a.get('result'), dict):
            return 'finish needs ok (true or false), summary (text) and result (an object)'
        r, out = a['result'], self.folder / 'out'
        if self.job['kind'] == 'lineup' and a['ok']:
            v = r.get('view') or {}
            if not (isinstance(v.get('eye'), list) and len(v['eye']) == 6 and all(isinstance(n, (int, float)) for n in v['eye']) and isinstance(v.get('angle'), (int, float))):
                return 'result.view must have eye (six numbers) and angle'
            if not (out / 'check.jpg').exists():
                return 'out/check.jpg is missing: the photo with the survey outlines drawn from the final view'
        if self.job['kind'] == 'link' and a['ok']:
            for l in r.get('links') or [None]:
                if not l or not isinstance(l.get('thing'), str) or not all(isinstance(l.get(k), (int, float)) and 0 <= l[k] <= 1 for k in 'xy'):
                    return 'result.links must be a list of {thing, x, y, label}, x and y as fractions of the photo'
        if self.job['kind'] == 'critique' and a['ok'] and not (out / 'critique.md').exists():
            return 'out/critique.md is missing'
        return None

    def keep(self, result):
        """Brings what the job made to the shared folder; for a job with the repo, as a patch on the commit it started from."""
        out = self.dir / 'out'
        if self.kind['repo'] and (self.folder / 'base').exists():
            # as the worker's own user, so nothing it wrote into the copy's git settings runs as root
            base = (self.folder / 'base').read_text()
            subprocess.run(['setpriv', '--reuid', USER, '--regid', USER, '--clear-groups', 'bash', '-c',
                            f'cd repo && git add -A && git diff --cached --binary {base} > ../out/changes.patch; [ -s ../out/changes.patch ] || rm -f ../out/changes.patch'],
                           cwd=self.folder, env=dict(PATH=os.environ['PATH'], HOME=str(self.folder)))
        if (self.folder / 'out').exists():
            for p in (self.folder / 'out').rglob('*'):
                if p.is_file() and not p.is_symlink():
                    t = out / p.relative_to(self.folder / 'out')
                    t.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copyfile(p, t)
        if result:
            write(self.dir / 'result.json', dict(result, base=(self.folder / 'base').read_text() if (self.folder / 'base').exists() else None))


# ---- commands

def jobs(ids=None):
    d = STORE / 'jobs'
    for f in sorted(d.iterdir()) if d.exists() else []:
        if (f / 'job.json').exists() and (not ids or f.name in ids):
            yield f.name, read(f / 'job.json'), read(f / 'status.json') or dict(state='waiting')


def submit(a):
    if not re.fullmatch(r'[A-Za-z0-9-]+', a.name):
        raise SystemExit('a name is letters, numbers and dashes')
    id = f'{a.kind}-{a.name}'
    d = STORE / 'jobs' / id
    n = 2
    while d.exists():
        d = STORE / 'jobs' / f'{id}-{n}'
        n += 1
    (d / 'in').mkdir(parents=True)
    names = [pathlib.Path(f).name for f in a.file]
    if len(set(names)) < len(names):
        raise SystemExit('two of the files have the same name')
    for f in a.file:
        shutil.copyfile(f, d / 'in' / pathlib.Path(f).name)
    write(d / 'job.json', dict(id=d.name, kind=a.kind, name=a.name, brief=a.brief, budget=a.budget, effort=a.effort, base=a.base,
                               data=json.loads(pathlib.Path(a.data).read_text()) if a.data else None, at=stamp()))
    print(d.name)


def run(a):
    key = os.environ.pop(KEY, None)
    if not key:
        raise SystemExit(f'{KEY} is not set here. A variable saved in the project settings reaches only sessions started after it was saved.')
    if os.geteuid():
        raise SystemExit('this has to run as root, to give the worker a user of its own')
    import anthropic, pwd
    try:
        pwd.getpwnam(USER)
    except KeyError:
        raise SystemExit('run tools/api-worker/setup.sh first')
    for d in (STATE, STATE / 'images', WORK):
        d.mkdir(parents=True, exist_ok=True)
    STATE.chmod(0o700)
    from concurrent.futures import ThreadPoolExecutor
    client = anthropic.Anthropic(api_key=key, base_url=os.environ.get('API_WORKER_URL', 'https://api.anthropic.com'), max_retries=6, timeout=900)
    del key
    todo = [i for i, j, s in jobs(a.id) if (a.id or s['state'] == 'waiting') and s['state'] != 'running' and (not a.kind or j['kind'] == a.kind)]
    write(STATE / f'running-{os.getpid()}.json', dict(pid=os.getpid(), jobs=todo))    # a file a run, as several may go side by side

    def one(id):
        try:
            Job(id).run(client)
        except Stop as e:
            Job(id).mark(state='waiting' if 'the cap' in str(e) else 'stopped', summary=str(e))
        s = read(STORE / 'jobs' / id / 'status.json')
        print(line(id, s), flush=True)
    with ThreadPoolExecutor(a.jobs) as pool:
        list(pool.map(one, todo))
    print(f'{len(todo)} run. {left()}')


def line(id, s):
    return f"{id}: {s['state']}" + (f", ${s['cost']:.2f}" if 'cost' in s else '') + (f". {s['summary'][:260]}" if s.get('summary') else '')


def left():
    c = Ledger.committed()
    return f'${c:.2f} spent or held, ${max(0, CAP - MARGIN - c):.2f} left to give out (stops at ${CAP - MARGIN:.2f} of Andy\'s ${CAP:.2f})'


def wait(a):
    end = time.time() + a.minutes * 60
    while time.time() < end:
        rs = [read(f) for f in STATE.glob('running-*.json')]
        if not any(r and pathlib.Path(f"/proc/{r['pid']}").exists() for r in rs):
            break
        time.sleep(5)
    else:
        print('still running')
    n = {}
    for _, _, s in jobs():
        n[s['state']] = n.get(s['state'], 0) + 1
    print(', '.join(f'{v} {k}' for k, v in n.items()), '|', left())


def spend(a):
    k = {}
    for r in Ledger.rows():
        t = k.setdefault(r['kind'], [set(), 0, 0])
        t[0].add(r['job'])
        t[1] += r['spent']
        t[2] += Ledger.held(r) - r['spent']
    for n, (j, s, h) in k.items():
        print(f'{n}: {len(j)} jobs, ${s:.2f} spent' + (f', ${h:.2f} held' if h else ''))
    print(left())


def release(a):
    for f in Ledger.dir.glob('*.json'):
        r = read(f)
        if r['job'] == a.id[0] and r['state'] == 'running':
            old = (now() - dt.datetime.fromisoformat(r['at'])).total_seconds()
            if old < 2400:
                raise SystemExit(f'it was heard from {old / 60:.0f} minutes ago and may still be running: wait until 40')
            # a request may have been under way when the machine went, so a dollar more than was counted, within the claim
            r.update(spent=min(r['claim'], r['spent'] + 1.0), state='lost', at=stamp())
            write(f, r)
            write(STORE / 'jobs' / a.id[0] / 'status.json', dict(state='waiting', at=stamp()))
    print(left())


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    s = p.add_subparsers(dest='do', required=True)
    q = s.add_parser('submit')
    q.add_argument('kind', choices=KINDS)
    q.add_argument('name')
    q.add_argument('--brief', default='')
    q.add_argument('--file', action='extend', nargs='+', default=[])
    q.add_argument('--data')
    q.add_argument('--budget', type=float)
    q.add_argument('--effort', choices=['low', 'medium', 'high', 'xhigh', 'max'])
    q.add_argument('--base', help='branch or commit to start from (default origin/main)')
    q = s.add_parser('run')
    q.add_argument('id', nargs='*')
    q.add_argument('--jobs', type=int, default=3)
    q.add_argument('--kind', choices=KINDS)
    q = s.add_parser('wait')
    q.add_argument('--minutes', type=float, default=9)
    for n in ('status', 'show', 'release'):
        s.add_parser(n).add_argument('id', nargs='*' if n == 'status' else 1)
    s.add_parser('spend')
    a = p.parse_args()
    if a.do == 'status':
        for i, j, t in jobs(a.id):
            print(line(i, t))
    elif a.do == 'show':
        print(json.dumps(read(STORE / 'jobs' / a.id[0] / 'result.json') or read(STORE / 'jobs' / a.id[0] / 'status.json'), indent=1))
        print('files:', *[str(f) for f in (STORE / 'jobs' / a.id[0] / 'out').rglob('*') if f.is_file()])
    else:
        dict(submit=submit, run=run, wait=wait, spend=spend, release=release)[a.do](a)


if __name__ == '__main__':
    main()
