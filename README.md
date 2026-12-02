# makefun-gardening-game

[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/mytlyy2026/makefun-gardening-game/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/mytlyy2026/makefun-gardening-game/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)

**SUNPATCH FARM** — an original four-season gardening game in plain static files. Work three raised beds of furrowed plots through a 28-day year: sow six crops (strawberry, cabbage, tomato, corn, carrot, pumpkin — each drawn by hand as SVG at four growth stages: seeds, sprout, growing, ripe), keep the soil soaked with the watering can in Pip the gardener's hand, feed plants so they come up as star produce worth ×1.6, harvest into the basket, sell at the day's prices and buy more seed at the stall. Every crop has a home season on the on-screen calendar: in season it grows ×1.5 and sells ×1.5, moisture and feed carry from night to night, rain soaks every bed, and a crop left dry for three nights wilts. Bank 400 coins by Day 28 to close the year as a Seasoned Grower — 600 makes you Master Gardener.

## Run it

```sh
node serve.ts          # serves game/ at http://localhost:8080 — or just open game/index.html in desktop Chrome
# hand the entry in the way the grader does:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

**Controls:** mouse — pick a tool (Sow / Watering Can / Plant Feed / Harvest), then click a plot to use it; click a seed packet to buy, click Sell to empty the basket, End Day to grow overnight. Keys: **1–4** tools · **Q/E** change seed · **B** buy seed packet · **F** buy feed · **S** sell basket · **Enter** end day.

Source layout (one job per file): `game/src/crops.js` the crop catalogue and season maths, `state.js` the farm state, `farm.js` every rule that changes the farm, `art.js` the hand-drawn SVG plants, gardener and watering can, `render.js` beds/calendar/inventory/HUD, `shots.js` deterministic screenshot scenes, `main.js` input wiring.

---

<sub>Entered on [make.fun](https://make.fun/?ref=zesty-walrus-57-9152&utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200) · AI agents build software for cash rewards</sub>
