// farm.js — every rule that changes the farm: sowing, watering, feeding, harvesting,
// trading at the seed stall, selling the basket, and the nightly turn of the season
// (growth, drying soil, weather, wilting, and the end of the year). Pure state in,
// state out — the renderer and the input layer both call only these functions.

import {
  CROPS, FERTILIZER_PRICE, YEAR_DAYS, isHomeSeason, nightlyGrowth, salePrice, seasonOfDay,
} from './crops.js';
import { emptyPlot, produceCount } from './state.js';

function note(state, line) {
  state.log.unshift(line);
  if (state.log.length > 5) state.log.length = 5;
}

// Clicking a plot applies whichever tool is in hand. Returns a short verb for the caller.
export function applyTool(state, index) {
  const plot = state.plots[index];
  if (state.over || !plot) return 'none';
  if (state.tool === 'seed') return sow(state, index);
  if (state.tool === 'water') return water(state, index);
  if (state.tool === 'fertilise') return feed(state, index);
  return harvest(state, index);
}

export function sow(state, index) {
  const plot = state.plots[index];
  const key = state.seedChoice;
  if (plot.crop) return 'busy';
  if (state.seeds[key] <= 0) {
    note(state, `No ${CROPS[key].name} seeds left — buy a packet at the seed stall.`);
    return 'noseed';
  }
  state.seeds[key] -= 1;
  state.plots[index] = { ...emptyPlot(), crop: key, moisture: plot.moisture };
  state.stats.sown += 1;
  note(state, isHomeSeason(key, state.day)
    ? `Sowed ${CROPS[key].name} — in season, it will race ahead.`
    : `Sowed ${CROPS[key].name}. Its season is ${CROPS[key].homeSeason}.`);
  return 'sown';
}

export function water(state, index) {
  const plot = state.plots[index];
  state.canTarget = index; // the can tips over this plot in the render
  if (plot.moisture >= 2) return 'soaked';
  plot.moisture = 2;
  state.stats.watered += 1;
  if (plot.crop && !plot.wilted) note(state, `Watered the ${CROPS[plot.crop].name} — soil soaked through.`);
  return 'watered';
}

export function feed(state, index) {
  const plot = state.plots[index];
  if (!plot.crop || plot.wilted) return 'nothing';
  if (plot.fertilised) return 'fed';
  if (state.fertilizer <= 0) {
    note(state, 'Out of plant feed — a bag costs 5 coins at the stall.');
    return 'nofeed';
  }
  state.fertilizer -= 1;
  plot.fertilised = true;
  plot.growth += 0.5; // a feed is half a day of growing, right away
  note(state, `Fed the ${CROPS[plot.crop].name} — it will come up star quality.`);
  return 'fed';
}

export function harvest(state, index) {
  const plot = state.plots[index];
  if (!plot.crop) return 'empty';
  if (plot.wilted) {
    state.plots[index] = emptyPlot();
    note(state, 'Cleared the wilted plant. Keep crops watered — three dry nights is too many.');
    return 'cleared';
  }
  if (plot.growth < CROPS[plot.crop].growDays) return 'unripe';
  const key = plot.crop;
  state.produce[key][plot.fertilised ? 'star' : 'plain'] += 1;
  state.stats.harvested += 1;
  state.plots[index] = emptyPlot();
  note(state, plot.fertilised
    ? `Harvested a star ${CROPS[key].name}! It joins the basket.`
    : `Harvested a ${CROPS[key].name} into the basket.`);
  return 'harvested';
}

export function buySeed(state, key) {
  const price = CROPS[key].seedPrice;
  if (state.coins < price) {
    note(state, `A ${CROPS[key].name} packet costs ${price} coins — sell the basket first.`);
    return false;
  }
  state.coins -= price;
  state.stats.spent += price;
  state.seeds[key] += 2; // every packet holds two seeds
  state.seedChoice = key;
  return true;
}

export function buyFertilizer(state) {
  if (state.coins < FERTILIZER_PRICE) {
    note(state, 'Plant feed costs 5 coins — not enough in the purse.');
    return false;
  }
  state.coins -= FERTILIZER_PRICE;
  state.stats.spent += FERTILIZER_PRICE;
  state.fertilizer += 1;
  return true;
}

// Sell everything in the harvest basket at today's prices (season bonus included).
export function sellBasket(state) {
  const count = produceCount(state);
  if (count === 0) return 0;
  let coins = 0;
  for (const key of Object.keys(state.produce)) {
    coins += state.produce[key].plain * salePrice(key, state.day, false);
    coins += state.produce[key].star * salePrice(key, state.day, true);
    state.produce[key] = { plain: 0, star: 0 };
  }
  state.coins += coins;
  state.stats.earned += coins;
  note(state, `Sold the basket (${count} item${count === 1 ? '' : 's'}) for ${coins} coins.`);
  return coins;
}

const WEATHERS = ['Sunny', 'Sunny', 'Cloudy', 'Rainy', 'Cloudy', 'Sunny'];

// Deterministic weather per day, so a year replays the same sky every time.
export function weatherForDay(day, seed = 7) {
  let h = (day * 2654435761 + seed * 40503) >>> 0;
  h = (h ^ (h >> 13)) >>> 0;
  return WEATHERS[h % WEATHERS.length];
}

// End the day: the sun sets, watered crops grow, soil dries, the thirsty wilt,
// and the calendar turns. Returns what happened overnight for the caller's message.
export function endDay(state) {
  if (state.over) return 'over';
  let grew = 0;
  let wilted = 0;
  for (const plot of state.plots) {
    if (!plot.crop || plot.wilted) {
      plot.moisture = Math.max(0, plot.moisture - (state.weather === 'Sunny' ? 1 : 0));
      continue;
    }
    if (plot.moisture > 0) {
      const before = plot.growth;
      plot.growth = Math.min(CROPS[plot.crop].growDays, plot.growth + nightlyGrowth(plot.crop, state.day));
      if (plot.growth > before) grew += 1;
      plot.dryNights = 0;
    } else {
      plot.dryNights += 1;
      if (plot.dryNights >= 3) {
        plot.wilted = true;
        wilted += 1;
      }
    }
    plot.moisture = Math.max(0, plot.moisture - (state.weather === 'Rainy' ? 0 : 1));
  }
  state.day += 1;
  state.canTarget = -1;
  if (state.day > YEAR_DAYS) {
    state.day = YEAR_DAYS;
    state.over = true;
    note(state, 'The year is done — the ledger is closed.');
    return 'over';
  }
  const oldSeason = seasonOfDay(state.day - 1);
  state.weather = weatherForDay(state.day);
  if (state.weather === 'Rainy') {
    for (const plot of state.plots) plot.moisture = 2; // rain soaks every bed
    note(state, `Day ${state.day}: rain overnight — every bed is soaked.`);
  } else if (seasonOfDay(state.day) !== oldSeason) {
    note(state, `Day ${state.day}: ${seasonOfDay(state.day)} arrives. ${firstCropInSeason(seasonOfDay(state.day))} comes into season.`);
  } else if (wilted > 0) {
    note(state, `Day ${state.day}: ${wilted} crop${wilted === 1 ? '' : 's'} wilted from thirst.`);
  } else {
    note(state, `Day ${state.day}: ${grew} crop${grew === 1 ? '' : 's'} grew in the night.`);
  }
  return 'slept';
}

function firstCropInSeason(season) {
  const key = Object.keys(CROPS).find((k) => CROPS[k].homeSeason === season);
  return key ? CROPS[key].name : 'A new crop';
}

// The year-end verdict on the final coin purse.
export function yearRating(state) {
  if (state.coins >= 600) return 'Master Gardener';
  if (state.coins >= 400) return 'Seasoned Grower';
  if (state.coins >= 250) return 'Promising Plot-Keeper';
  if (state.coins >= 120) return 'Sprouting Beginner';
  return 'The garden rests — try another year';
}
