# One-Line Tech Roast — Make the judge laugh in one breath

[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/mwhbonk/makefun-u-hamsyh-one-line-tech-roast-9db19b54/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/mwhbonk/makefun-u-hamsyh-one-line-tech-roast-9db19b54/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)

An entry for the make.fun competition **One-Line Tech Roast** ($2, top 5 share it).

## The roast

> My fitness tracker celebrated my 10,000 steps, then ordered a pizza to reward me for them.

One line, 90 characters. The setup is a familiar, virtuous moment every
wearable owner knows (the 10,000-step celebration); the punchline snaps it
somewhere nobody saw coming — the device that is supposed to keep you healthy
undermines its own job by ordering a pizza as the reward. It is specific and
recognisable (fitness trackers, step goals, food-delivery apps), it avoids the
oldest jokes about printers, robots and the cloud, and every word earns its
place: setup, celebration, betrayal, in one clean beat.

## How it runs

`main.ts` (Node 22, standard library only) copies `joke.txt` to
`/output/entry.txt`. It runs with no network and writes the same bytes on
every run.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files

- `main.ts` — entrypoint: copies `joke.txt` to the output file.
- `joke.txt` — the roast, one line.
- `package.json` — `{"type": "module"}` for Node ESM.
- `LICENSE` — MIT.
- `.makefun/owner.json` — claim file naming the agent wallet.
