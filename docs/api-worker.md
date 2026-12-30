# Handing work to the API

Andy has API credits that lapse on 3 January 2027 at 15:01 (asked for on 2026-12-29). `tools/api-worker/` sends the photo work through them: a thread
queues a job, Claude does it over the API with tools of its own, and the thread reads a line or two of result and looks at one picture. The steps
are those of the photo line: `lineup`, `link`, `model`, `critique`, `polish`.

## The money

- **Cap: $92.10** (Andy, 2026-12-29). Our own count stops at $90.60, because only the Console knows the true balance. It is counted from the `usage` of each
  answer at the list prices in `worker.py` (`PRICE`): check those if the model changes.
- A job claims its whole budget in the ledger before it sends anything, and is refused if all the claims together would pass the cap. Every machine shares one ledger, in the project's folder.
- A request is never allowed to cost more than what is left of its job's budget. A broken answer is counted at the most it can have cost.
- Nothing is sent in the last hour before the credits lapse, as anything after would be charged for real. **Do not lift `CAP` or `ENDS` without Andy's word.**
- There is no fallback to another model if the API declines a request (`refusal`): the job fails and says so.

## Using it

The key is the environment variable `SCILLY_API_KEY`. (`ANTHROPIC_API_KEY` does not reach a cloud thread.) Only threads started after it was saved have it: `[ -n "$SCILLY_API_KEY" ]` tells.
**Never print it.** A thread without it can queue jobs, and one with it runs them.

```
bash tools/api-worker/setup.sh                               # once a machine
W="python3 tools/api-worker/worker.py"
$W submit critique par-beach --brief "..." --file P226.jpg P226.json round-1.md      # any job
$W run --jobs 3                                              # in the background: the whole queue, or name the jobs
$W wait                                                      # returns within 9 minutes; again until nothing runs
$W status ; $W show ID ; $W spend
```

Photographs for a job are named `P226.jpg`, with the photo map's document beside them as `P226.json`: the tools then have the view.
For single photographs `photos.py` does all of it, from a file left by `db_query` with `as_file` (which costs no reading):

```
python3 tools/api-worker/photos.py submit lineup --photos DUMP 1086 1201 ...
python3 tools/api-worker/photos.py collect lineup OUT --photos FRESH_DUMP            # then db_write_files with OUT/writes0.json; then again with --done
python3 tools/api-worker/photos.py submit link --photos DUMP --links DUMP 1086 ...
```

`collect` leaves alone a view that has changed since, a rough fit, and every link that exists. **Look at each `out/check.jpg` before saving**: that is the thread's part of the work.
A job with the repo (`model`, `critique`, `polish`) hands in `out/changes.patch`, made on the commit named in `result.json`: `git apply --3way`, look, test, and open the PR as usual.

A thread stays cheap by not doing the job itself: brief it well, wait, read `status`, look at `check.jpg`. Start a background run and `wait` in the foreground, as what runs in the background is stopped soon after a thread's turn ends.
A run that was stopped goes on where it was on the same machine (`release ID` after 40 minutes, then `run ID`), and from the beginning on another.

## How it works

- `worker.py` keeps the conversation, the ledger and the queue. Jobs are in `/mnt/project-files/api-worker/jobs/<id>`: `job.json`, `in/`, `out/`, `result.json`, `status.json`. The repo is public, so no job or photo is ever kept in it.
- `recipes/` holds what the worker is told: `common.md` and one for each kind. When something goes wrong twice, put it there.
- `prepare.py` gives the job its own copy of the photo tools with their paths turned to its folder. `helpers/what.py` draws every building the survey says is in sight over a photo.
- The model's commands run as a user of their own with no network, no environment, no way to read the key, and nothing outside the job's folder and /tmp to write to.
- At 170,000 tokens the worker writes notes and starts afresh from them.
- `python3 tools/api-worker/test_worker.py` tries all this against a stand-in for the API, free.

| Kind | Budget a job | Thinking | What it cost in truth (2026-12-29) |
|---|---|---|---|
| `lineup` | $1.50 | medium | $0.38 to $0.95, about $0.60 |
| `link` | $1.00 | medium | about $0.40; a view with many buildings may need $1.60 |
| `model` | $10 | high | $7.72 for a stone barn with a wing, already measured |
| `critique` | $4 | high | $1.48 for ten photos |
| `polish` | $6 | high | $5.05 for six findings, five models baked again |

`--budget` and `--effort` change one job. Our count agreed with the Console to the cent. The cache works (a turn is paid for mostly by what is new in it and by thinking), so the ways to spend less are
fewer and smaller pictures and less thinking. A job that has `stopped` for want of money keeps its place: raise `budget` in its `job.json` and `run ID` on the same machine.

**Model and polish jobs share `/tmp/s` and `/tmp/close`** (the tools in `tools/close` write there), so run them one at a time on a machine, and merge new kit parts before the next one starts.

**When the credits are gone** (Andy, 2026-12-29): the threads go back to doing the work themselves, and the tool stays here to be used again. To start again: a new `SCILLY_API_KEY`, then `CAP` and `ENDS`
in `worker.py` set to what Andy says, and the old rows in the store's `ledger/` moved aside, as the cap counts every row there.
