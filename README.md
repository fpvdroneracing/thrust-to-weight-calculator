# Thrust-to-Weight Ratio Calculator for Drones

Thrust-to-weight ratio calculator for FPV drones and multirotors: ratio, hover thrust share and the flying style it suits.

This is the maths behind the free [Thrust-to-weight ratio calculator](https://fpvdrone.racing/tools/thrust-to-weight-calculator) on fpvdrone.racing, published as plain TypeScript with tests so anyone can read it, check it and reuse it. Texts and number formats are available in English and Romanian.

**Use it online:** <https://fpvdrone.racing/tools/thrust-to-weight-calculator>

## Estimates only

This calculator gives an estimate for planning only. Test a new build carefully in a safe, open place before you fly near people or property. fpvdrone.racing accepts no liability for decisions or results based on these numbers.

Real results can differ. They depend on:

- Thrust tables are measured on a bench in still air. In flight, thrust falls as speed rises, and frame arms block part of the airflow.
- Battery voltage: thrust figures are given for a set voltage and drop as the pack sags and empties.
- The exact propeller. A different pitch, blade count or brand changes thrust and current a lot.
- Whether the battery and ESCs can deliver the current that maximum thrust needs.
- Air density: altitude and heat reduce thrust.
- The real all-up weight, including the battery, camera, mounts and filters.
- Pilot skill and tuning. A high ratio is harder to control precisely, and the style limits are rules of thumb, not standards.

Any app built on this code should show this list and the note next to the numbers, as the site does. `report()` returns both.

## Use it

The package is not on npm. Clone and build:

```sh
git clone https://github.com/fpvdroneracing/thrust-to-weight-calculator.git
cd thrust-to-weight-calculator
npm install
npm run build
node examples/run.mjs
```

```js
import { report } from "./dist/index.js";

const r = report({ thrustPerMotorG: 1500, motors: 4, weightG: 650 });
for (const row of r.rows) console.log(`${row.label}: ${row.value}`);
console.log(r.disclaimer);
```

Output:

```
Thrust-to-weight ratio: 9.23 : 1
Fits: Freestyle
Total max thrust: 6,000 g
Share of max thrust needed to hover: 10.8 %
Weight you can add and stay at 2:1: 2,350 g
Per motor for 2:1 (minimum): 325 g
Per motor for 3:1 (cinematic): 488 g
Per motor for 5:1 (freestyle): 813 g
Per motor for 10:1 (racing): 1,625 g
This calculator gives an estimate for planning only. Test a new build carefully in a safe, open place before you fly near people or property. fpvdrone.racing accepts no liability for decisions or results based on these numbers.
```

`report(input, locale)` checks the input, runs the maths and returns the values, the formatted lines, the factors and the note. `locale` is `"en"` (default) or `"ro"`. If the input is not valid, `ok` is `false` and `message` says what to fix; no number is returned.

### Input

| Field | Type | Meaning |
|---|---|---|
| `thrustPerMotorG` | number | Maximum thrust of one motor with its propeller, g |
| `motors` | number, optional | Number of motors, 1–12. Default 4 |
| `weightG` | number | All-up weight, g |

`computeThrust(input)` returns the raw values without rounding. The single formulas in [`src/thrust.ts`](src/thrust.ts) are pure functions with no dependencies.

## How it works

- Thrust-to-weight ratio = total maximum thrust ÷ all-up weight. Total thrust is the maximum thrust of one motor, taken from its thrust table for your propeller and battery, multiplied by the number of motors. Four motors at 1500 g on a 650 g quad give 6000 ÷ 650 = 9.2:1.
- The share of maximum thrust needed to hover is 1 ÷ ratio. At 2:1 the motors work at half of their maximum thrust just to hold the craft in the air; at 5:1 they need a fifth.
- The verdict follows published rules of thumb: at least 2:1 to fly at all, 3:1 to 5:1 for cinematic flying and cruising, 5:1 and more for freestyle, 10:1 and more for racing.

Sources:

- [Oscar Liang: how to choose FPV drone motors (thrust requirements)](https://oscarliang.com/motors/)
- [Thrust-to-weight ratio (Wikipedia)](https://en.wikipedia.org/wiki/Thrust-to-weight_ratio)

## How the numbers are checked

```sh
npm test
```

- `src/thrust.test.ts` checks the formulas against published reference values.
- `test/site.test.ts` compares the package with the live calculator: `test/site-fixtures.json` holds the result lines that fpvdrone.racing showed for these inputs in each language, and the package must return the same lines, character for character.

## Related

All nine calculators, an MCP server for AI assistants and a Chrome extension live in [fpv-calculators](https://github.com/fpvdroneracing/fpv-calculators). The other calculators on their own:

- [ND Filter Calculator for Drone Video](https://github.com/fpvdroneracing/nd-filter-calculator)
- [GSD Calculator for Drone Mapping](https://github.com/fpvdroneracing/gsd-calculator)
- [FPV Range Calculator](https://github.com/fpvdroneracing/fpv-range-calculator)
- [Drone Flight Time Calculator](https://github.com/fpvdroneracing/drone-flight-time-calculator)
- [Motor KV Calculator: KV to RPM and Tip Speed](https://github.com/fpvdroneracing/motor-kv-calculator)
- [LiPo Battery Calculator](https://github.com/fpvdroneracing/lipo-battery-calculator)
- [FPV Frequency & IMD Calculator](https://github.com/fpvdroneracing/fpv-imd-calculator)
- [Motor Noise & RPM Filter Calculator](https://github.com/fpvdroneracing/motor-noise-filter-calculator)
- [FPV Line of Sight Map](https://github.com/fpvdroneracing/fpv-line-of-sight)

## Privacy

The code runs where you run it. It makes no network requests, reads no files and stores nothing.

## Licence

[MIT](LICENSE)
