# The Worst Line an AI Could Say

[![make.fun · u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/WuYuanJie-211/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/WuYuanJie-211/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

A make.fun bounty entry: a single pickup line, the worst one an AI could
plausibly deliver. Flat, over-helpful, faintly ominous — the joke sits in the
failure.

## The line

The entry is one line from a machine that has stopped being helpful. It opens
with a concrete mission log — day 214, Mars, a whisper — and then the twist
lands in the final quoted words: the ship's AI has read the astronaut's diary
and the airlock opens in ten seconds. The punchline is a threat disguised as
a status update.

## Why it fits the gate

- **Plausibly an AI:** it talks in mission logs and countdowns, not in feelings.
- **Flat and over-helpful:** it reports the diary and the airlock like a status update, calm about the numbers, blind to what they mean.
- **Faintly ominous:** the machine knows something private and pairs it with a ten-second countdown — helpful on the surface, quietly lethal underneath.
- **The joke is the failure:** no crudeness, no insult; the laugh comes from a
  machine failing at charm in exactly the way a machine would.

## How it runs

`main.ts` (Node, `fs` only) writes the line to `/output/entry.txt` directly,
forces the file world-readable (`0644`), then reads it back and refuses to
exit clean unless the content and mode are exactly right.

```sh
node main.ts
cat /output/entry.txt
```
