// crops.js — the crop catalogue for Sunpatch Farm: every plantable crop with its seed price,
// sale price, days to maturity, home season and soil needs. The season matters twice over:
// a crop planted in its home season grows half again as fast and sells for half again as
// much, so what to sow is a real choice against the calendar, not a formality.

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const DAYS_PER_SEASON = 7;
export const YEAR_DAYS = DAYS_PER_SEASON * SEASONS.length;
export const GOAL_COINS = 400;

export const CROPS = {
  strawberry: {
    name: 'Strawberry', seedPrice: 6, salePrice: 16, growDays: 3, homeSeason: 'Spring',
    blurb: 'Fast and sweet. Loves spring rain.',
    leaf: '#3f9e4d', fruit: '#e83a4e', soil: 'damp',
  },
  cabbage: {
    name: 'Cabbage', seedPrice: 4, salePrice: 11, growDays: 3, homeSeason: 'Winter',
    blurb: 'Cheap, hardy, shrugs off the cold.',
    leaf: '#69b455', fruit: '#a8d97c', soil: 'any',
  },
  tomato: {
    name: 'Tomato', seedPrice: 8, salePrice: 22, growDays: 4, homeSeason: 'Summer',
    blurb: 'Thirsty, but summer pays for it.',
    leaf: '#2f8f46', fruit: '#e2483d', soil: 'wet',
  },
  corn: {
    name: 'Corn', seedPrice: 7, salePrice: 19, growDays: 4, homeSeason: 'Summer',
    blurb: 'Tall and steady through the heat.',
    leaf: '#57a639', fruit: '#f5c542', soil: 'damp',
  },
  carrot: {
    name: 'Carrot', seedPrice: 5, salePrice: 13, growDays: 3, homeSeason: 'Autumn',
    blurb: 'Sweetens as the nights cool down.',
    leaf: '#4da34e', fruit: '#f07f2e', soil: 'any',
  },
  pumpkin: {
    name: 'Pumpkin', seedPrice: 10, salePrice: 30, growDays: 5, homeSeason: 'Autumn',
    blurb: 'Slow, huge, and worth the wait.',
    leaf: '#3c8a3f', fruit: '#ef8f1f', soil: 'damp',
  },
};

export const CROP_KEYS = Object.keys(CROPS);
export const FERTILIZER_PRICE = 5;
export const SEASON_BONUS = 1.5; // price and growth multiplier in a crop's home season
export const STAR_BONUS = 1.6; // price multiplier for fertilised (star) produce

export function seasonOfDay(day) {
  return SEASONS[Math.min(SEASONS.length - 1, Math.floor((day - 1) / DAYS_PER_SEASON))];
}

export function dayInSeason(day) {
  return ((day - 1) % DAYS_PER_SEASON) + 1;
}

export function isHomeSeason(cropKey, day) {
  return CROPS[cropKey].homeSeason === seasonOfDay(day);
}

// The price one unit of produce fetches if sold on the given day.
export function salePrice(cropKey, day, star) {
  const base = CROPS[cropKey].salePrice;
  const seasonal = isHomeSeason(cropKey, day) ? base * SEASON_BONUS : base;
  return Math.round(star ? seasonal * STAR_BONUS : seasonal);
}

// How much growth one night gives a planted crop, before water is counted.
export function nightlyGrowth(cropKey, day) {
  let rate = isHomeSeason(cropKey, day) ? SEASON_BONUS : 1;
  if (seasonOfDay(day) === 'Winter' && CROPS[cropKey].homeSeason !== 'Winter' && cropKey !== 'carrot') {
    rate *= 0.5; // tender crops crawl through winter
  }
  return rate;
}
