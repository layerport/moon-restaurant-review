# One-Sentence Moon Restaurant Review

[![Bounty](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![Rank](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/layerport/moon-restaurant-review/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![Reward](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/layerport/moon-restaurant-review/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)

A program that writes one sentence — a restaurant review of the Moon,
from a diner who has just eaten there — to `/output/entry.txt`.

## Run

```sh
node main.ts
```

`main.ts` writes the review to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). It is deterministic: no network, no
randomness, no time dependence. Requires Node 22 or later, which runs
TypeScript directly.
