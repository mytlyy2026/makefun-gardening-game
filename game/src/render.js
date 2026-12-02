// render.js — turns the farm state into the page: the coin/day/weather HUD, the tool belt
// and seed stall, the three raised beds with their furrowed plots, the season calendar,
// the seed-and-harvest inventory, and the year-end ledger overlay. Everything is rebuilt
// from state on every change, so what a screenshot shows is always the true game.

import {
  CROPS, CROP_KEYS, DAYS_PER_SEASON, FERTILIZER_PRICE, GOAL_COINS, SEASONS, YEAR_DAYS,
  dayInSeason, isHomeSeason, salePrice, seasonOfDay,
} from './crops.js';
import { plantArt, canArt, gardenerArt } from './art.js';
import { stageOf, produceCount, seedCount } from './state.js';
import { yearRating } from './farm.js';

const STAGE_NAMES = ['Seeds', 'Sprout', 'Growing', 'RIPE!'];
const WEATHER_ICON = { Sunny: '☀️', Cloudy: '☁️', Rainy: '🌧️' };
const SEASON_CLASS = { Spring: 'spring', Summer: 'summer', Autumn: 'autumn', Winter: 'winter' };

function hudHtml(s) {
  const season = seasonOfDay(s.day);
  const pct = Math.min(100, Math.round((s.coins / GOAL_COINS) * 100));
  return `<header class="hud">
    <div class="brand">🌻 SUNPATCH <span>FARM</span></div>
    <div class="hud-cell coins">🪙 <b>${s.coins}</b> coins</div>
    <div class="hud-cell">📅 Day <b>${s.day}</b> of ${YEAR_DAYS} · <b>${season}</b> (day ${dayInSeason(s.day)} of ${DAYS_PER_SEASON})</div>
    <div class="hud-cell">${WEATHER_ICON[s.weather]} <b>${s.weather}</b>${s.weather === 'Rainy' ? ' — beds soaked' : ''}</div>
    <div class="goal"><div class="goal-label">GOAL: bank ${GOAL_COINS} coins by Day ${YEAR_DAYS} — ${pct}%</div>
      <div class="goal-track"><div class="goal-fill" style="width:${pct}%"></div></div></div>
    <button class="endday" data-action="endday">End Day ⏭<small>grow overnight</small></button>
  </header>`;
}

function toolsHtml(s) {
  const tool = (id, icon, name, key, hint) =>
    `<button class="tool ${s.tool === id ? 'active' : ''}" data-action="tool" data-tool="${id}">
       <span class="tool-icon">${icon}</span><span>${name}</span><small>${key} · ${hint}</small></button>`;
  const packets = CROP_KEYS.map((key) => {
    const c = CROPS[key];
    const inSeason = isHomeSeason(key, s.day);
    return `<div class="packet ${s.seedChoice === key ? 'chosen' : ''}">
      <button class="packet-main" data-action="pick-seed" data-key="${key}">
        <span class="dot" style="background:${c.fruit}"></span>
        <span class="packet-name">${c.name}</span>
        <span class="packet-meta">${c.growDays} days · sells ${c.salePrice}</span>
        <span class="packet-season ${inSeason ? 'in-season' : ''}">${c.homeSeason}${inSeason ? ' ★ in season' : ''}</span>
      </button>
      <button class="buy" data-action="buy-seed" data-key="${key}" ${s.coins < c.seedPrice ? 'disabled' : ''}>
        Buy 2 seeds · ${c.seedPrice}🪙</button>
    </div>`;
  }).join('');
  return `<aside class="panel left">
    <h2>🧰 Tool Belt</h2>
    <div class="tools">
      ${tool('seed', '🌱', 'Sow Seeds', '1', 'click an empty plot')}
      ${tool('water', '🪣', 'Watering Can', '2', 'soak a plot')}
      ${tool('fertilise', '✨', 'Plant Feed', '3', 'star quality + growth')}
      ${tool('harvest', '🧺', 'Harvest', '4', 'pick ripe crops')}
    </div>
    <h2>🏪 Seed Stall</h2>
    <div class="packets">${packets}</div>
    <div class="packet">
      <button class="packet-main" data-action="buy-fert">
        <span class="dot" style="background:#b07fe8"></span>
        <span class="packet-name">Plant Feed</span>
        <span class="packet-meta">fed crops sell ×1.6 as ★ star produce</span>
        <span class="packet-season">bags in shed: ${s.fertilizer}</span>
      </button>
      <button class="buy" data-action="buy-fert" ${s.coins < FERTILIZER_PRICE ? 'disabled' : ''}>Buy 1 bag · ${FERTILIZER_PRICE}🪙</button>
    </div>
    <p class="tip">In-season crops grow ×1.5 and sell ×1.5. Water and feed carry over night after night — plan around the calendar.</p>
  </aside>`;
}

function plotHtml(s, plot, index) {
  const stage = plot.crop ? stageOf(plot, CROPS[plot.crop].growDays) : -1;
  const crop = plot.crop ? CROPS[plot.crop] : null;
  const classes = ['plot', plot.moisture === 2 ? 'soaked' : plot.moisture === 1 ? 'damp' : 'dry'];
  if (stage === 3) classes.push('ripe');
  if (stage === -2) classes.push('wilted');
  let badge = '<span class="badge empty-badge">empty bed</span>';
  let art = '';
  let meter = '';
  if (plot.crop) {
    art = plantArt(plot.crop, crop, stage);
    badge = stage === -2
      ? '<span class="badge wilt-badge">🥀 WILTED — click to clear</span>'
      : `<span class="badge ${stage === 3 ? 'ripe-badge' : ''}">${crop.name} · ${STAGE_NAMES[stage]}${plot.fertilised ? ' ★' : ''}</span>`;
    const pct = Math.min(100, Math.round((plot.growth / crop.growDays) * 100));
    meter = `<span class="meter"><span style="width:${pct}%"></span></span>`;
  }
  const drops = '💧'.repeat(plot.moisture) || '<span class="nodrop">dry</span>';
  const can = s.canTarget === index ? canArt(true) : '';
  return `<button class="${classes.join(' ')}" data-action="plot" data-i="${index}" title="Plot ${index + 1}">
    ${art}${can}
    <span class="plot-foot">${badge}<span class="drops">${drops}</span></span>${meter}
  </button>`;
}

function fieldHtml(s) {
  const beds = [0, 1, 2].map((bed) => {
    const plots = [0, 1, 2, 3].map((n) => plotHtml(s, s.plots[bed * 4 + n], bed * 4 + n)).join('');
    return `<div class="bed"><div class="bed-rail"></div><div class="bed-plots">${plots}</div><div class="bed-rail"></div></div>`;
  }).join('');
  return `<section class="field">
    <div class="field-head">
      <h2>🌱 The Beds — ${seasonOfDay(s.day)} · Day ${s.day}</h2>
      <span class="field-note">Tool in hand: <b>${{ seed: '🌱 ' + CROPS[s.seedChoice].name + ' seeds', water: '🪣 Watering can', fertilise: '✨ Plant feed', harvest: '🧺 Harvest basket' }[s.tool]}</b> — click a plot to use it</span>
    </div>
    <div class="field-body">
      <div class="beds">${beds}</div>
      <div class="gardener-box">${gardenerArt()}<div class="gardener-cap">Pip the gardener,<br>watering can in hand</div></div>
    </div>
    <div class="field-foot">Soil stays damp overnight · a crop left dry 3 nights wilts · rain soaks every bed · ★ = fed, sells for ×1.6</div>
  </section>`;
}

function calendarHtml(s) {
  const rows = SEASONS.map((season, si) => {
    const cells = Array.from({ length: DAYS_PER_SEASON }, (_, d) => {
      const day = si * DAYS_PER_SEASON + d + 1;
      const cls = day < s.day ? 'past' : day === s.day ? 'today' : 'future';
      const star = CROP_KEYS.some((k) => CROPS[k].homeSeason === season && day === si * DAYS_PER_SEASON + 1) ? '★' : '';
      return `<span class="cal-cell ${cls}">${day}${day === s.day ? '<em>TODAY</em>' : ''}${star ? `<i>${star}</i>` : ''}</span>`;
    }).join('');
    return `<div class="cal-row ${SEASON_CLASS[season]} ${seasonOfDay(s.day) === season ? 'current' : ''}">
      <span class="cal-name">${season}</span><span class="cal-cells">${cells}</span></div>`;
  }).join('');
  const inSeason = CROP_KEYS.filter((k) => isHomeSeason(k, s.day)).map((k) => CROPS[k].name).join(' & ');
  return `<div class="block calendar"><h2>🗓️ Season Calendar</h2>${rows}
    <p class="cal-note">★ = a crop's season opens · In season now: <b>${inSeason}</b> (grow ×1.5, sell ×1.5)</p></div>`;
}

function inventoryHtml(s) {
  const seedRows = CROP_KEYS.map((key) => {
    const c = CROPS[key];
    return `<div class="inv-row ${s.seedChoice === key ? 'chosen' : ''}" data-action="pick-seed" data-key="${key}">
      <span class="dot" style="background:${c.fruit}"></span><span>${c.name} seeds</span><b>× ${s.seeds[key]}</b></div>`;
  }).join('');
  let basketValue = 0;
  const produceRows = CROP_KEYS.map((key) => {
    const c = CROPS[key];
    const p = s.produce[key];
    basketValue += p.plain * salePrice(key, s.day, false) + p.star * salePrice(key, s.day, true);
    return `<div class="inv-row"><span class="dot" style="background:${c.fruit}"></span>
      <span>${c.name}</span><b>× ${p.plain}${p.star ? ` + ★${p.star}` : ''}</b>
      <small>@ ${salePrice(key, s.day, false)}🪙</small></div>`;
  }).join('');
  return `<div class="block inventory"><h2>🎒 Inventory</h2>
    <h3>Seed pouch — ${seedCount(s)} seeds</h3>${seedRows}
    <div class="inv-row feed-row"><span class="dot" style="background:#b07fe8"></span><span>Plant feed bags</span><b>× ${s.fertilizer}</b></div>
    <h3>Harvest basket — ${produceCount(s)} items</h3>${produceRows}
    <button class="sell" data-action="sell" ${produceCount(s) === 0 ? 'disabled' : ''}>
      Sell basket at today's prices · +${basketValue}🪙</button></div>`;
}

function sideHtml(s) {
  const log = s.log.map((line) => `<li>${line}</li>`).join('');
  return `<aside class="panel right">
    ${calendarHtml(s)}
    ${inventoryHtml(s)}
    <div class="block log"><h2>📜 Garden Log</h2><ul>${log}</ul></div>
  </aside>`;
}

function overHtml(s) {
  if (!s.over) return '';
  const won = s.coins >= GOAL_COINS;
  return `<div class="overlay"><div class="ledger">
    <h2>${won ? '🏆' : '🌾'} Year Complete — Final Ledger</h2>
    <div class="final-coins">Final purse: <b>${s.coins} coins</b></div>
    <div class="rating">Rating: <b>${yearRating(s)}</b>${won ? ' — goal smashed!' : ` — the goal was ${GOAL_COINS}`}</div>
    <table>
      <tr><td>Seeds sown</td><td class="num"><b>${s.stats.sown}</b></td></tr>
      <tr><td>Plots watered</td><td class="num"><b>${s.stats.watered}</b></td></tr>
      <tr><td>Crops harvested</td><td class="num"><b>${s.stats.harvested}</b></td></tr>
      <tr><td>Coins earned selling</td><td class="num"><b>${s.stats.earned}</b></td></tr>
      <tr><td>Coins spent at the stall</td><td class="num"><b>${s.stats.spent}</b></td></tr>
    </table>
    <button class="again" data-action="again">↻ Plant a New Year</button>
  </div></div>`;
}

export function renderApp(s) {
  return `${hudHtml(s)}<main class="layout">${toolsHtml(s)}${fieldHtml(s)}${sideHtml(s)}</main>
  <footer class="help">🖱️ Click a plot to use the tool in hand · Keys: <b>1–4</b> tools · <b>Q/E</b> change seed · <b>B</b> buy seed · <b>F</b> buy feed · <b>S</b> sell basket · <b>Enter</b> end day</footer>
  ${overHtml(s)}`;
}
