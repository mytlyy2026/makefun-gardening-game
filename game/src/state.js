// state.js — Sunpatch Farm's whole world in one plain object, plus the factory that starts
// a fresh year. Nothing here knows about the DOM: farm.js mutates this, render.js reads it.

import { CROP_KEYS } from './crops.js';

export const PLOT_COUNT = 12; // three raised beds of four plots

export function emptyPlot() {
  return {
    crop: null, // crop key once planted
    growth: 0, // days of growth banked; mature at the crop's growDays
    moisture: 0, // 0 dry, 1 damp, 2 soaked — carried from one day to the next
    fertilised: false, // fed plots yield star produce
    dryNights: 0, // consecutive nights with no water; three in a row wilts the crop
    wilted: false,
  };
}

export function newGame() {
  const seeds = {};
  const produce = {};
  for (const key of CROP_KEYS) {
    seeds[key] = 0;
    produce[key] = { plain: 0, star: 0 };
  }
  seeds.strawberry = 3; // a starter packet, so day one can begin with sowing
  seeds.cabbage = 2;
  return {
    day: 1,
    coins: 60,
    seeds,
    produce,
    fertilizer: 2,
    plots: Array.from({ length: PLOT_COUNT }, emptyPlot),
    tool: 'seed', // seed | water | fertilise | harvest
    seedChoice: 'strawberry',
    weather: 'Sunny',
    canTarget: -1, // plot the watering can is pouring on right now (-1 = resting)
    over: false,
    stats: { sown: 0, watered: 0, harvested: 0, earned: 0, spent: 0 },
    log: ['Welcome to Sunpatch Farm! Sow the starter seeds, keep them watered, and bank 400 coins by Day 28.'],
  };
}

// Growth stage a plot shows: 0 seeds, 1 sprout, 2 growing, 3 ripe, -1 empty, -2 wilted.
export function stageOf(plot, growDays) {
  if (!plot.crop) return -1;
  if (plot.wilted) return -2;
  if (plot.growth >= growDays) return 3;
  if (plot.growth < 0.6) return 0;
  if (plot.growth < growDays * 0.45) return 1;
  return 2;
}

export function produceCount(state) {
  let total = 0;
  for (const key of CROP_KEYS) total += state.produce[key].plain + state.produce[key].star;
  return total;
}

export function seedCount(state) {
  let total = 0;
  for (const key of CROP_KEYS) total += state.seeds[key];
  return total;
}
