// art.js — every picture in Sunpatch Farm is drawn here as hand-made inline SVG: each crop
// at each of its four growth stages (seed, sprout, growing, ripe), a wilted plant, the
// gardener with the watering can in her hand, and the can mid-pour. No image files, no
// borrowed art: simple bold shapes in the game's own palette, readable at thumbnail size.

const LEAF = '#3f9e4d';
const LEAF_DARK = '#2c7a3a';
const STEM = '#35794a';

// --- the four growth stages, drawn per crop -------------------------------------------

function seedStage(fruit) {
  return `<ellipse cx="50" cy="80" rx="30" ry="9" fill="#5d3a1e"/>
    <circle cx="38" cy="76" r="4.5" fill="${fruit}"/><circle cx="52" cy="72" r="4.5" fill="${fruit}"/>
    <circle cx="63" cy="77" r="4.5" fill="${fruit}"/>
    <path d="M50 68 q2 -8 8 -10" stroke="${STEM}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
}

function sproutStage() {
  return `<path d="M50 84 L50 58" stroke="${STEM}" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 62 q-16 -2 -20 -16 q14 0 20 10 Z" fill="${LEAF}"/>
    <path d="M50 58 q16 -4 19 -18 q-14 1 -19 12 Z" fill="${LEAF_DARK}"/>`;
}

function growingStage(crop) {
  const buds = crop === 'corn'
    ? `<path d="M50 84 L50 22" stroke="${STEM}" stroke-width="5" stroke-linecap="round"/>
       <path d="M50 44 q-18 -2 -24 -16 M50 56 q18 -4 24 -18 M50 34 q14 -10 24 -8" stroke="${LEAF}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    : `<path d="M32 84 q-4 -22 8 -34 M50 84 q0 -28 2 -38 M68 84 q4 -22 -8 -34" stroke="${STEM}" stroke-width="4" fill="none" stroke-linecap="round"/>
       <circle cx="34" cy="52" r="11" fill="${LEAF}"/><circle cx="52" cy="44" r="13" fill="${LEAF_DARK}"/>
       <circle cx="67" cy="54" r="10" fill="${LEAF}"/>
       <circle cx="44" cy="58" r="4" fill="${crop === 'cabbage' ? '#cfe8a8' : '#ffd9d9'}"/>
       <circle cx="60" cy="62" r="4" fill="${crop === 'cabbage' ? '#cfe8a8' : '#ffd9d9'}"/>`;
  return buds;
}

function ripeStage(crop, leaf, fruit) {
  switch (crop) {
    case 'carrot':
      return `<path d="M34 40 q-8 -18 -18 -22 M38 38 q-2 -18 6 -26 M44 38 q6 -16 16 -20" stroke="${LEAF}" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M22 46 q14 -8 26 0 q-2 10 -13 10 q-11 0 -13 -10Z" fill="${fruit}"/>
        <path d="M56 48 q12 -7 24 -1 q-2 9 -12 9 q-10 0 -12 -8Z" fill="${fruit}"/>
        <path d="M78 62 l10 16 q2 5 -3 5 q-4 0 -6 -4 l-7 -13Z" fill="${fruit}"/>
        <path d="M84 60 q6 -8 12 -8" stroke="${LEAF}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    case 'tomato':
      return `<path d="M50 86 L50 30 M50 52 q-16 -2 -22 -14 M50 44 q16 -4 22 -16" stroke="${STEM}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <circle cx="30" cy="46" r="10" fill="${LEAF}"/><circle cx="72" cy="38" r="10" fill="${LEAF}"/>
        <circle cx="36" cy="64" r="11" fill="${fruit}"/><circle cx="58" cy="72" r="12" fill="${fruit}"/>
        <circle cx="64" cy="50" r="9" fill="${fruit}"/>
        <path d="M33 56 l3 -4 M55 64 l3 -4 M61 42 l3 -4" stroke="${LEAF_DARK}" stroke-width="3" stroke-linecap="round"/>`;
    case 'pumpkin':
      return `<path d="M16 78 q18 -14 34 -6 M84 74 q-16 -12 -32 -6" stroke="${STEM}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <circle cx="24" cy="66" r="9" fill="${LEAF}"/><circle cx="80" cy="62" r="8" fill="${LEAF_DARK}"/>
        <ellipse cx="52" cy="66" rx="27" ry="21" fill="${fruit}"/>
        <ellipse cx="52" cy="66" rx="17" ry="21" fill="#f79e33"/><ellipse cx="52" cy="66" rx="8" ry="21" fill="${fruit}"/>
        <path d="M52 45 q0 -7 6 -9" stroke="${STEM}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    case 'corn':
      return `<path d="M50 88 L50 14" stroke="${STEM}" stroke-width="6" stroke-linecap="round"/>
        <path d="M50 40 q-20 0 -28 -14 M50 54 q20 -2 28 -16 M50 26 q16 -12 26 -10" stroke="${LEAF}" stroke-width="5" fill="none" stroke-linecap="round"/>
        <ellipse cx="63" cy="52" rx="8" ry="16" fill="${fruit}" transform="rotate(18 63 52)"/>
        <path d="M58 66 q-6 10 -2 18 M70 64 q8 8 6 18" stroke="${LEAF_DARK}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M44 30 q-4 -12 4 -18 M52 28 q2 -12 10 -16" stroke="#e8c85a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    case 'strawberry':
      return `<circle cx="32" cy="58" r="12" fill="${LEAF}"/><circle cx="52" cy="50" r="14" fill="${LEAF_DARK}"/><circle cx="70" cy="60" r="11" fill="${LEAF}"/>
        <path d="M30 66 q8 -6 12 2 q-2 12 -8 14 q-6 -2 -6 -10 q0 -4 2 -6Z" fill="${fruit}"/>
        <path d="M56 62 q8 -6 12 2 q-2 12 -8 14 q-6 -2 -6 -10 q0 -4 2 -6Z" fill="${fruit}"/>
        <path d="M44 74 q6 -5 10 1 q-1 9 -6 11 q-5 -1 -5 -8 q0 -3 1 -4Z" fill="#f0566a"/>
        <circle cx="34" cy="72" r="1.3" fill="#ffe9ec"/><circle cx="60" cy="68" r="1.3" fill="#ffe9ec"/><circle cx="48" cy="79" r="1.3" fill="#ffe9ec"/>`;
    default: // cabbage
      return `<circle cx="50" cy="62" r="24" fill="${leaf}"/>
        <circle cx="50" cy="60" r="17" fill="#8fce6d"/><circle cx="50" cy="59" r="10" fill="#b5e396"/>
        <path d="M30 52 q-10 12 -4 26 M70 52 q10 12 4 26 M50 38 q-4 10 0 20" stroke="${LEAF_DARK}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="24" cy="70" r="8" fill="${LEAF}"/><circle cx="78" cy="70" r="8" fill="${LEAF_DARK}"/>`;
  }
}

function wiltedStage() {
  return `<path d="M50 84 L48 60" stroke="#8a6f4d" stroke-width="4" stroke-linecap="round"/>
    <path d="M48 64 q-14 6 -22 -2 q10 -8 20 -4Z" fill="#a08b5f"/>
    <path d="M49 58 q12 8 22 2 q-9 -9 -20 -6Z" fill="#8f7a52"/>
    <path d="M50 84 q10 2 14 8 M50 84 q-10 2 -14 8" stroke="#8a6f4d" stroke-width="3" fill="none"/>`;
}

// The plant picture for one plot: `stage` from state.stageOf, `crop` its catalogue entry.
export function plantArt(cropKey, crop, stage) {
  let body;
  if (stage === -2) body = wiltedStage();
  else if (stage === 0) body = seedStage(crop.fruit);
  else if (stage === 1) body = sproutStage();
  else if (stage === 2) body = growingStage(cropKey);
  else body = ripeStage(cropKey, crop.leaf, crop.fruit);
  return `<svg class="plant" viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`;
}

// The watering can on its own, spout down with three falling drops — drawn over a plot
// while the can is pouring, and carried in the gardener's hand the rest of the time.
export function canArt(pouring) {
  const drops = pouring
    ? `<circle cx="14" cy="66" r="3" fill="#57b6e8"/><circle cx="8" cy="78" r="2.6" fill="#57b6e8"/><circle cx="22" cy="80" r="2.6" fill="#7cc7ef"/>`
    : '';
  return `<svg class="can ${pouring ? 'pouring' : ''}" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M30 34 q-16 6 -18 20 l4 3 q4 -10 14 -13Z" fill="#4d9ec4"/>
    <rect x="30" y="28" width="42" height="40" rx="7" fill="#63b3d9"/>
    <rect x="30" y="28" width="42" height="10" rx="5" fill="#4d9ec4"/>
    <path d="M72 36 q14 4 12 16 q-2 10 -12 10" stroke="#4d9ec4" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M38 20 q13 -10 26 0" stroke="#4d9ec4" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${drops}</svg>`;
}

// The gardener herself, straw hat and apron, watering can held in her right hand —
// she stands at the end of the beds in every scene, so the can is always in hand.
export function gardenerArt() {
  return `<svg class="gardener" viewBox="0 0 120 190" aria-hidden="true">
    <ellipse cx="60" cy="182" rx="34" ry="6" fill="rgba(90,60,20,.25)"/>
    <path d="M38 108 L34 176 M82 108 L86 176" stroke="#5b4632" stroke-width="11" stroke-linecap="round"/>
    <path d="M30 176 h14 M76 176 h14" stroke="#4a3826" stroke-width="7" stroke-linecap="round"/>
    <path d="M40 62 h40 l6 52 q-26 10 -52 0Z" fill="#e2725b"/>
    <path d="M46 84 h28 l3 30 q-17 6 -34 0Z" fill="#f7ead2"/>
    <path d="M40 66 q-16 14 -18 34" stroke="#e8a183" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M80 66 q14 8 16 24" stroke="#e8a183" stroke-width="10" fill="none" stroke-linecap="round"/>
    <circle cx="60" cy="42" r="17" fill="#f2c29b"/>
    <path d="M38 36 q22 -14 44 0 l6 6 q-28 8 -56 0Z" fill="#f0c94e"/>
    <path d="M46 30 q14 -12 28 0 q-14 6 -28 0Z" fill="#e0b73e"/>
    <circle cx="54" cy="42" r="2" fill="#43302a"/><circle cx="66" cy="42" r="2" fill="#43302a"/>
    <path d="M55 50 q5 4 10 0" stroke="#43302a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <g transform="translate(76 88) scale(0.52)">
      <path d="M30 34 q-16 6 -18 20 l4 3 q4 -10 14 -13Z" fill="#4d9ec4"/>
      <rect x="30" y="28" width="42" height="40" rx="7" fill="#63b3d9"/>
      <rect x="30" y="28" width="42" height="10" rx="5" fill="#4d9ec4"/>
      <path d="M72 36 q14 4 12 16 q-2 10 -12 10" stroke="#4d9ec4" stroke-width="6" fill="none" stroke-linecap="round"/>
    </g></svg>`;
}
