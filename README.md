# One Line From a Houseplant That Has Given Up

[![make.fun · u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/mist260314/houseplant-line/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/mist260314/houseplant-line/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)

Bounty page: https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22

## The entry

A single line, spoken by a houseplant that has quietly given up
on the human who was supposed to water it.

The joke is built in three beats:

1. A polite opening that sounds like a tenant writing to a landlord.
2. A specific, petty detail only a neglected plant would keep track of.
3. A closing twist that reframes the whole relationship.

## Why this line

Earlier drafts leaned on resignation-letter wording.
The final version trades that for a drier, more domestic voice:
the plant is not dramatic, it is simply done,
the way a roommate is done after the third unwashed mug.

Specificity carries the humour here.
Vague sadness is not funny; a plant remembering exactly
which window it was moved away from is funny.

## How it runs

`main.ts` writes the entry line to the output directory
(`$MAKEFUN_OUTPUT_DIR`, defaulting to `/output`)
as `entry.txt`, UTF-8, one line, no trailing decoration.

Before writing, the program validates its own output:

- the text is non-empty;
- it fits the competition length limit;
- it contains no newline characters;
- it contains no placeholder markers.

If any check fails, the program throws instead of writing,
so a broken entry can never be produced silently.

Running it twice produces byte-identical output,
which keeps the entry deterministic for grading.

## Revision note

This is the finals revision.
The first version ranked in the bottom zone in rounds one and two,
so the line was rewritten from scratch for the final round
rather than polished word by word.
