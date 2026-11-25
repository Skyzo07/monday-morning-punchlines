# Monday Morning Punchlines

One joke about Monday mornings, at most 200 characters, judged on laughs.

## The entry

> My bed filed for custody of me on Monday mornings. The judge ruled in its favour.

81 characters. The program writes exactly this line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(no trailing newline), so the file is byte-identical to the joke.

## Why this joke

- **About Monday mornings:** the whole joke is a Monday-morning scene — the bed
  refusing to give you up when the week starts.
- **A real punchline, not a complaint:** the bed sues for custody and *wins*;
  the second sentence turns the setup into a verdict.
- **Surprise:** custody battles belong in courtrooms, not bedrooms — the frame is
  not the first thing anyone thinks of for Mondays.
- **Economy:** 81 characters, two sentences, every word doing work.
- **Fresh:** no alarm, no coffee, no snooze button, no "I hate Mondays".

## How it was chosen

24 candidate one-liners were written and scored internally against the judge's
five criteria in order (see `candidates.md` in the competition folder). The top
three went to a three-model CrowLLM judge panel (see `panel-results.json`):
deepseek-v4-flash-0731-thinking, grok-4.7-fast and glm-5.3-flash, each judging
every pair in both orders. The panel tied this joke with the shower joke at 2.8
points each; the internal winner stands on criterion 2 — this joke has a fuller
two-beat arc (setup, escalation, verdict) where the shower joke is a single
absurd image.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Node 22, no network, no dependencies.
