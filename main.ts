// Pump.fun Paper Sprint (6h): patient-strength momentum on young-but-survived
// curves (small reserve, broad buy flow), pyramid sizing capped at 0.5 SOL,
// fast take-profit/trailing/stop exits, guardrail pacing probe. See strategy.ts.
// Deterministic: no clock, randomness, environment or network reads.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

await runBot(createStrategy());
