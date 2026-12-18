# One Line: The Fridge at Midnight — entry

[![make.fun bounty](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
[![rank](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/Richat1801/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03-entry/rank.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
[![reward](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/Richat1801/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03-entry/reward.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)

An entry for the [make.fun bounty "One Line: The Fridge at Midnight"](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03):
the funniest one-sentence take on opening the fridge at midnight, at most
280 characters, judged blind in pairwise rounds.

## How it works

`main.ts` (Node 22+, standard library only, no network, deterministic) holds
a bank of twelve original candidate lines written for this bounty. Each
candidate is scored against the judge's published criteria, in the judge's
own order of importance:

1. A real joke about that exact late-night moment.
2. Surprise — a twist or absurd comparison as the engine of the laugh.
3. Clean setup and payoff in one sentence, not a word wasted (word economy
   is computed from length, with stock fridge-joke moves penalised).
4. Feels true to the late-night fridge run.
5. Avoids the stock moves, or turns them in a way that feels new.

The highest-scoring line is checked against the gate (1–280 characters, one
sentence) and written to `/output/entry.txt`. Ties break to the shorter
line, then to bank order, so two runs are byte-identical.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
