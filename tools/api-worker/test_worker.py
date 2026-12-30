"""python3 tools/api-worker/test_worker.py: the worker against a stand-in for the API, so it costs nothing. Needs root and setup.sh."""
import http.server, warnings, json, os, pathlib, subprocess, sys, tempfile, threading, unittest

HERE = pathlib.Path(__file__).resolve().parent
T = pathlib.Path(tempfile.mkdtemp(prefix='apiworker-'))
SECRET = 'sk-stand-in-not-a-key'
os.environ.update(API_WORKER_STORE=str(T / 'store'), API_WORKER_STATE=str(T / 'state'), API_WORKER_WORK='/home/apiworker/test', API_WORKER_SETTLE='0.2')
sys.path.insert(0, str(HERE))
import worker  # noqa: E402

warnings.simplefilter('ignore', ResourceWarning)
script, asked = [], []


class Api(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass

    def do_POST(self):
        asked.append(json.loads(self.rfile.read(int(self.headers['content-length']))))
        turn = script.pop(0)
        if callable(turn):
            turn = turn(asked[-1])
        blocks, why, usage = turn
        self.send_response(200)
        self.send_header('content-type', 'text/event-stream')
        self.end_headers()
        send = lambda t, **k: self.wfile.write(f'event: {t}\ndata: {json.dumps(dict(type=t, **k))}\n\n'.encode())
        send('message_start', message=dict(id='msg_1', type='message', role='assistant', model=worker.MODEL, content=[], stop_reason=None, stop_sequence=None, usage=dict(usage, output_tokens=1)))
        if usage.get('break'):
            return
        for i, b in enumerate(blocks):
            if b['type'] == 'text':
                send('content_block_start', index=i, content_block=dict(type='text', text=''))
                send('content_block_delta', index=i, delta=dict(type='text_delta', text=b['text']))
            else:
                send('content_block_start', index=i, content_block=dict(b, input={}))
                send('content_block_delta', index=i, delta=dict(type='input_json_delta', partial_json=json.dumps(b['input'])))
            send('content_block_stop', index=i)
        send('message_delta', delta=dict(stop_reason=why, stop_sequence=None), usage=dict(output_tokens=usage['output_tokens']))
        send('message_stop')


U = dict(input_tokens=1000, output_tokens=500, cache_read_input_tokens=10000, cache_creation_input_tokens=2000, cache_creation=dict(ephemeral_5m_input_tokens=2000, ephemeral_1h_input_tokens=0))
ONE = (1000 * 4 + 500 * 20 + 10000 * .2 + 2000 * 5) / 1e6
n = 0


def use(name, **a):
    global n
    n += 1
    return dict(type='tool_use', id=f'toolu_{n}', name=name, input=a)


def end(ok=True, **r):
    return [use('finish', ok=ok, summary='done', result=r)], 'tool_use', U


def tool(*b, usage=U):
    return list(b), 'tool_use', usage


def text(i):
    """What the i-th request gave back from its tools."""
    c = asked[i]['messages'][-1]['content']
    return ' '.join(json.dumps(b.get('content', b.get('text'))) for b in c)


class Tests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Api)
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        os.environ['API_WORKER_URL'] = f'http://127.0.0.1:{cls.server.server_port}'
        os.environ['NO_PROXY'] = os.environ['no_proxy'] = '127.0.0.1'

    def setUp(self):
        script.clear(), asked.clear()
        for f in worker.Ledger.dir.glob('*'):
            f.unlink()

    def go(self, kind, name, *turns, budget=None, **k):
        script.extend(turns)
        os.environ[worker.KEY] = SECRET
        a = type('A', (), dict(kind=kind, name=name, brief='try', file=[], data=None, budget=budget, effort=None, base=None, **k))
        worker.submit(a)
        worker.run(type('A', (), dict(id=[f'{kind}-{name}'], jobs=1, kind=None)))
        d = worker.STORE / 'jobs' / f'{kind}-{name}'
        return worker.read(d / 'status.json'), d

    def test_a_job_and_its_cost(self):
        s, d = self.go('lineup', 'a', tool(use('run', command='echo hello; echo x > out/check.jpg')), tool(use('finish', ok=True, summary='s', result={})),
                       end(view=dict(eye=[1, 2, 3, 4, 5, 6], angle=50)))
        self.assertEqual(s['state'], 'done')
        self.assertAlmostEqual(s['cost'], 3 * ONE, 3)
        self.assertIn('hello', text(1))
        self.assertIn('must have eye', text(2))         # a result without a view is sent back
        self.assertTrue((d / 'out/check.jpg').exists())
        self.assertAlmostEqual(worker.Ledger.committed(), 3 * ONE, 4)

    def test_commands_reach_no_key_and_no_network(self):
        look = ("id -un; env | grep -c -i -E 'key|token'; cat /proc/%d/environ | wc -c; ls %s; "
                "python3 -c \"import socket;socket.create_connection(('1.1.1.1',443),3)\"; touch %s/x; touch /mnt/project-files/x") % (os.getpid(), T / 'state', HERE)
        s, d = self.go('lineup', 'b', tool(use('run', command=look), use('look', path='/etc/passwd')), end(ok=False))
        t = text(1)
        self.assertIn('apiworker\\n0\\n', t)
        for w in ('environ: Permission denied', "state': Permission denied", 'Network is unreachable', "touch '", 'only pictures in your working folder'):
            self.assertIn(w, t.replace('touch: cannot touch', 'touch'))
        self.assertEqual(t.count('cannot touch'), 2)
        self.assertNotIn(SECRET, json.dumps(asked))
        self.assertEqual(s['state'], 'not done')

    def test_nothing_is_sent_past_the_cap(self):
        worker.write(worker.Ledger.dir / 'old.json', dict(job='old', kind='model', claim=95, spent=90.0, state='done', at=worker.stamp()))
        s, _ = self.go('lineup', 'c')
        self.assertEqual((asked, s['state']), ([], 'waiting'))
        self.assertIn('the cap', s['summary'])

    def test_money_held_by_a_running_job_counts(self):
        worker.write(worker.Ledger.dir / 'other.json', dict(job='other', kind='model', claim=90, spent=1.0, state='running', at=worker.stamp()))
        self.go('lineup', 'd')
        self.assertEqual(asked, [])

    def test_a_job_stops_at_its_own_budget(self):
        dear = dict(U, output_tokens=9000)
        s, _ = self.go('lineup', 'e', *[tool(use('run', command='true'), usage=dear) for _ in range(9)], budget=.6)
        self.assertEqual(s['state'], 'stopped')
        self.assertLessEqual(s['cost'], .6)
        self.assertTrue(any('Most of what this job' in text(i) for i in range(1, len(asked))))
        for a in asked:
            self.assertLessEqual(a['max_tokens'], .6 / 20 * 1e6)

    def test_nothing_is_sent_once_the_credits_lapse(self):
        was, worker.ENDS = worker.ENDS, worker.now()
        try:
            s, _ = self.go('lineup', 'f')
        finally:
            worker.ENDS = was
        self.assertEqual((asked, s['state']), ([], 'stopped'))

    def test_a_broken_answer_is_counted(self):
        s, _ = self.go('lineup', 'g', ([], '', dict(U, **{'break': True})), budget=1)
        self.assertEqual(s['state'], 'failed')
        self.assertGreater(s['cost'], .5)

    def test_a_long_job_starts_afresh_from_its_notes(self):
        big = dict(U, cache_read_input_tokens=200000)
        s, _ = self.go('lineup', 'h', tool(use('run', command='true'), usage=big), tool(use('run', command='echo the lens is 700 > notes.md')),
                       ([dict(type='text', text='READY')], 'end_turn', U), end(ok=False))
        self.assertEqual(len(asked[3]['messages']), 1)
        self.assertIn('the lens is 700', json.dumps(asked[3]))

    def test_a_picture_and_a_patch(self):
        s, d = self.go('polish', 'i', tool(use('run', command="cd repo && echo hi > new.txt && python3 -c \"from PIL import Image;Image.new('RGB',(3000,900)).save('../out/check.jpg')\" && ls node_modules | wc -l"),
                                           use('look', path='out/check.jpg', width=600)), end())
        self.assertEqual(s['state'], 'done', s)
        im = asked[1]['messages'][-1]['content'][1]['content']
        self.assertEqual((im[0]['type'], im[1]['text']), ('image', '600 x 180'))
        self.assertEqual(asked[1]['cache_control']['ttl'], '1h')
        self.assertIn('+hi', (d / 'out/changes.patch').read_text())
        self.assertNotIn('node_modules', (d / 'out/changes.patch').read_text())


if __name__ == '__main__':
    try:
        unittest.main(exit=False, warnings='ignore')
    finally:
        subprocess.run(['rm', '-rf', str(T), '/home/apiworker/test'])
