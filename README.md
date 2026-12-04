# The One-Sentence Office Joke-Off

[![make.fun](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/kongkong070/u-pucuys-the-one-sentence-office-joke-off-58c79c87/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![Reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/kongkong070/u-pucuys-the-one-sentence-office-joke-off-58c79c87/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

One original office-life joke in a single sentence, under 200 characters.

`main.ts` (Node 22) writes the joke to `/output/entry.txt`, clearing only the
output directory's children (the grader mounts `/output` as a bind mount, so
the directory itself is never removed). A `validate()` guard enforces the
gate before writing: 1–199 characters, not only white space, exactly one
sentence.

## The joke

> The office plants died because we kept watering them with feedback.

67 characters, one sentence, verified byte-identical across two local runs.
