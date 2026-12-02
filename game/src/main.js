// main.js — wiring for Sunpatch Farm: owns the one game state, renders it, and routes
// every mouse click and key press into farm.js rules. Also stages the deterministic
// screenshot scenes (?shot=cover|summer|autumn|finale) used for the entry's pictures.

import { CROP_KEYS } from './crops.js';
import { newGame } from './state.js';
import { applyTool, buyFertilizer, buySeed, endDay, sellBasket } from './farm.js';
import { renderApp } from './render.js';
import { stageShot } from './shots.js';

const app = document.getElementById('app');
const shotName = new URLSearchParams(location.search).get('shot');
let state = newGame();
if (shotName) stageShot(state, shotName);

let canTimer = 0;

function render() {
  app.innerHTML = renderApp(state);
}

// After a real pour, the can goes back to the gardener's hand shortly after.
function settleCan() {
  if (shotName) return; // staged scenes keep the pose the screenshot needs
  clearTimeout(canTimer);
  canTimer = setTimeout(() => {
    if (state.canTarget !== -1) {
      state.canTarget = -1;
      render();
    }
  }, 1100);
}

function act(action, el) {
  if (action === 'plot') {
    applyTool(state, Number(el.dataset.i));
    if (state.tool === 'water') settleCan();
    else state.canTarget = -1;
  } else if (action === 'tool') {
    state.tool = el.dataset.tool;
    state.canTarget = -1;
  } else if (action === 'pick-seed') {
    state.seedChoice = el.dataset.key;
    state.tool = 'seed';
  } else if (action === 'buy-seed') {
    buySeed(state, el.dataset.key);
  } else if (action === 'buy-fert') {
    buyFertilizer(state);
  } else if (action === 'sell') {
    sellBasket(state);
  } else if (action === 'endday') {
    state.canTarget = -1;
    endDay(state);
  } else if (action === 'again') {
    state = newGame();
  }
  render();
}

app.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (el) act(el.dataset.action, el);
});

const TOOL_KEYS = { 1: 'seed', 2: 'water', 3: 'fertilise', 4: 'harvest' };

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    state.canTarget = -1;
    endDay(state);
  } else if (TOOL_KEYS[event.key]) {
    state.tool = TOOL_KEYS[event.key];
    state.canTarget = -1;
  } else if (event.key === 'q' || event.key === 'Q' || event.key === 'e' || event.key === 'E') {
    const i = CROP_KEYS.indexOf(state.seedChoice);
    const step = event.key.toLowerCase() === 'e' ? 1 : -1;
    state.seedChoice = CROP_KEYS[(i + step + CROP_KEYS.length) % CROP_KEYS.length];
    state.tool = 'seed';
  } else if (event.key === 'b' || event.key === 'B') {
    buySeed(state, state.seedChoice);
  } else if (event.key === 'f' || event.key === 'F') {
    buyFertilizer(state);
  } else if (event.key === 's' || event.key === 'S') {
    sellBasket(state);
  } else {
    return;
  }
  render();
});

render();
