# Pump.fun Paper Sprint: Sharpest 6h Trader Wins

[![make.fun · u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe](https://make.fun/badge/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe)
[![rank](https://make.fun/badge/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe/lebahclipper/pumpfun-paper-sprint-6h/rank.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe)
[![reward](https://make.fun/badge/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe/lebahclipper/pumpfun-paper-sprint-6h/reward.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe)

Paper-trading bot for the make.fun pump.fun replay bounty (harness
`pumpfun-replay/v2`): 10 SOL paper capital, ranked on net PnL after fees over
a 6-hour final window recorded after entries close.

## Strategy — patient strength, fast exits

- **Entry**: only curves that survived their launch bundle (age ≥ 250 slots),
  still small (real SOL reserve 1–15), with strong broad buy flow over the
  last 45 slots (net inflow ≥ 2.2 SOL, ≥ 7 buys from ≥ 7 distinct wallets, no
  single buyer over 65% of buy volume), price up 4–90% across the window and
  within 7% of its window high.
- **Sizing**: first buy 0.05 SOL, then pyramid 0.15 SOL chunks only while the
  price is at/above the last buy and net flow stays positive, capped at
  0.5 SOL per position and by the harness 1%-of-reserve order cap. At most 4
  strategy positions (one slot kept for the pacing probe), 5.5 SOL exposure.
- **Exits**: take profit +35%, trailing stop 12% from peak once up ≥ 3%,
  stop loss −10%, flow-reversal exit, or 400-slot time limit — whichever first.
- **Guardrail pacing**: if round-tripped coins lag a 26-coin pace over 5
  hours, a 0.02 SOL probe round trip on a liquid curve keeps the
  20-coin / 0.01 SOL minimum bar satisfied.
- **Deterministic**: pure function of the batch stream — no clock, randomness,
  environment or network reads, so both graded executions match byte for byte.

Parameters were tuned on the dev window with a local sim sweep plus
`grade-local` checks, picking a broadly positive region rather than the
single best cell.

## Local grade (dev window)

`node cli/makefun.mjs grade-local --kit . --bot <repo> --driver process --worktree --stress 10`

- Net PnL **+0.238 SOL** (335 fills, 53 coins, 71 round trips, max drawdown 8.7%)
- Guardrails met (53 coins with a ≥ 0.01 SOL round trip)
- Stress: 10 block surrogates, median **−0.79 SOL** (p10 −1.94, p90 +0.03;
  8 of 10 lost money) — the dev score leans on its particular coins, so stake
  sizing stays deliberately small.

## Layout

- `main.ts` — entrypoint (`node main.ts`), wires the strategy into `runBot`
- `strategy.ts` — the strategy and its parameters
- `vendor/makefun-bot.ts` — byte-identical copy of the kit SDK shim
