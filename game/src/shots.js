// shots.js — deterministic scenes for the entry screenshots (?shot=cover|summer|autumn|finale).
// Each scene is a real farm state built through the game's own data shapes — the same code
// a player reaches by playing — arranged so one frame shows the whole game: beds at every
// growth stage, the watering can mid-pour, a stocked inventory and the season calendar.

import { CROPS } from './crops.js';
import { emptyPlot } from './state.js';

function plot(crop, growth, moisture, extra = {}) {
  return { ...emptyPlot(), crop, growth, moisture, ...extra };
}

function setPlots(state, plots) {
  plots.forEach((p, i) => { if (p) state.plots[i] = p; });
}

// Spring, day 6: the cover — strawberries ripe, a can pouring on the tomatoes,
// seeds just sown beside tall growth, the calendar open on spring.
function coverScene(s) {
  s.day = 6; s.weather = 'Sunny'; s.coins = 128; s.tool = 'water'; s.canTarget = 5;
  s.seeds = { strawberry: 4, cabbage: 3, tomato: 2, corn: 5, carrot: 2, pumpkin: 1 };
  s.produce = {
    strawberry: { plain: 3, star: 1 }, cabbage: { plain: 2, star: 0 }, tomato: { plain: 0, star: 0 },
    corn: { plain: 0, star: 0 }, carrot: { plain: 1, star: 0 }, pumpkin: { plain: 0, star: 0 },
  };
  s.fertilizer = 3;
  setPlots(s, [
    plot('strawberry', CROPS.strawberry.growDays, 1, { fertilised: true }),
    plot('strawberry', 1.6, 2),
    plot('cabbage', 0.9, 2),
    plot('corn', 0.2, 1),
    plot('tomato', 2.4, 2),
    plot('tomato', 1.1, 2),
    plot('cabbage', CROPS.cabbage.growDays, 0),
    plot('carrot', 0.3, 1),
    plot('pumpkin', 2.8, 2),
    plot('corn', 1.9, 1),
    plot('strawberry', 0.8, 2),
    null,
  ]);
  s.stats = { sown: 14, watered: 19, harvested: 7, earned: 96, spent: 58 };
  s.log = [
    'Watering the tomatoes — soaked soil carries growth through the night.',
    'Harvested a star Strawberry! It joins the basket.',
    'Sowed Corn. Its season is Summer — it will race ahead from Day 8.',
    'Day 6: 4 crops grew in the night.',
  ];
  return s;
}

// Summer, day 11: corn and tomatoes in full swing, one thirsty carrot wilted as a warning.
function summerScene(s) {
  s.day = 11; s.weather = 'Sunny'; s.coins = 236; s.tool = 'fertilise'; s.canTarget = -1;
  s.seedChoice = 'tomato';
  s.seeds = { strawberry: 1, cabbage: 2, tomato: 6, corn: 4, carrot: 3, pumpkin: 2 };
  s.produce = {
    strawberry: { plain: 0, star: 0 }, cabbage: { plain: 1, star: 0 }, tomato: { plain: 4, star: 2 },
    corn: { plain: 3, star: 0 }, carrot: { plain: 0, star: 0 }, pumpkin: { plain: 0, star: 0 },
  };
  s.fertilizer = 4;
  setPlots(s, [
    plot('corn', CROPS.corn.growDays, 1, { fertilised: true }),
    plot('tomato', CROPS.tomato.growDays, 2),
    plot('tomato', 2.2, 2, { fertilised: true }),
    plot('corn', 1.4, 1),
    plot('carrot', 1.2, 0, { wilted: true, dryNights: 3 }),
    plot('tomato', 0.4, 2),
    plot('corn', CROPS.corn.growDays, 2),
    plot('pumpkin', 1.8, 1),
    plot('strawberry', CROPS.strawberry.growDays, 1),
    plot('cabbage', 1.5, 2),
    plot('corn', 0.9, 2),
    plot('tomato', 3.1, 1),
  ]);
  s.stats = { sown: 26, watered: 38, harvested: 18, earned: 264, spent: 118 };
  s.log = [
    'Fed the Tomatoes — they will come up star quality.',
    'Summer is here: Corn & Tomato grow ×1.5 and sell ×1.5.',
    'A Carrot wilted after 3 dry nights — water every bed!',
    'Sold the basket (9 items) for 118 coins.',
  ];
  return s;
}

// Autumn, day 18: pumpkins and carrots ripe for the picking, basket heavy, goal in sight.
function autumnScene(s) {
  s.day = 18; s.weather = 'Cloudy'; s.coins = 342; s.tool = 'harvest'; s.canTarget = -1;
  s.seedChoice = 'pumpkin';
  s.seeds = { strawberry: 0, cabbage: 4, tomato: 1, corn: 0, carrot: 5, pumpkin: 3 };
  s.produce = {
    strawberry: { plain: 0, star: 0 }, cabbage: { plain: 2, star: 0 }, tomato: { plain: 1, star: 0 },
    corn: { plain: 2, star: 0 }, carrot: { plain: 5, star: 2 }, pumpkin: { plain: 2, star: 1 },
  };
  s.fertilizer = 2;
  setPlots(s, [
    plot('pumpkin', CROPS.pumpkin.growDays, 1, { fertilised: true }),
    plot('carrot', CROPS.carrot.growDays, 2),
    plot('pumpkin', 3.4, 1),
    plot('carrot', 1.7, 2),
    plot('pumpkin', CROPS.pumpkin.growDays, 0),
    plot('cabbage', 2.1, 2),
    plot('carrot', CROPS.carrot.growDays, 1, { fertilised: true }),
    plot('pumpkin', 0.5, 2),
    plot('corn', CROPS.corn.growDays, 0),
    plot('carrot', 0.9, 1),
    null,
    plot('cabbage', 0.2, 2),
  ]);
  s.stats = { sown: 41, watered: 57, harvested: 33, earned: 431, spent: 189 };
  s.log = [
    'Harvest day! Pumpkins and Carrots are ripe across the beds.',
    'Autumn bonus: Pumpkin sells for 45 coins in season.',
    'Sold the basket (12 items) for 154 coins.',
    'Day 18: 5 crops grew in the night.',
  ];
  return s;
}

// Winter, day 28: the year's last evening — the ledger overlay over hardy winter beds.
function finaleScene(s) {
  s.day = 28; s.weather = 'Cloudy'; s.coins = 486; s.tool = 'harvest'; s.canTarget = -1;
  s.seedChoice = 'cabbage';
  s.seeds = { strawberry: 1, cabbage: 2, tomato: 0, corn: 0, carrot: 2, pumpkin: 0 };
  s.produce = {
    strawberry: { plain: 0, star: 0 }, cabbage: { plain: 3, star: 1 }, tomato: { plain: 0, star: 0 },
    corn: { plain: 0, star: 0 }, carrot: { plain: 2, star: 0 }, pumpkin: { plain: 1, star: 0 },
  };
  s.fertilizer = 1;
  setPlots(s, [
    plot('cabbage', CROPS.cabbage.growDays, 1, { fertilised: true }),
    plot('carrot', CROPS.carrot.growDays, 2),
    plot('cabbage', 1.8, 2),
    null,
    plot('cabbage', 0.7, 1),
    plot('carrot', 2.2, 2),
    null,
    plot('cabbage', CROPS.cabbage.growDays, 0),
    null, null,
    plot('carrot', 0.3, 1),
    null,
  ]);
  s.over = true;
  s.stats = { sown: 58, watered: 83, harvested: 49, earned: 690, spent: 264 };
  s.log = ['The year is done — the ledger is closed.'];
  return s;
}

const SCENES = { cover: coverScene, summer: summerScene, autumn: autumnScene, finale: finaleScene };

export function stageShot(state, name) {
  const scene = SCENES[name];
  return scene ? scene(state) : state;
}
