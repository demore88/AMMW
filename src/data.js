// Army Men: Microplastic Warfare — game data: armies, pieces (classes), weapons, cosmetics, names.
export const TEAMS = [
  { id: 'green', name: 'Green Army', color: 0x3f7d2a, css: '#3f7d2a' },
  { id: 'tan', name: 'Tan Army', color: 0xc9a96b, css: '#b8975a' },
  { id: 'blue', name: 'Blue Army', color: 0x3561b5, css: '#3561b5' },
  { id: 'grey', name: 'Grey Army', color: 0x858b92, css: '#7a8087' },
];

// Each piece is a classic bag-of-army-men pose with its own weapon.
// Each piece is a classic bag-of-army-men pose with its own weapon. The held weapon decides the pose,
// so a soldier who picks up a scattergun becomes a scattergun piece until he swaps back.
export const CLASSES = {
  rifle:   { name: 'Rifleman',  blurb: 'Steady all-rounder', hp: 100, speed: 4.0, weapon: 'rifle' },
  bazooka: { name: 'Bazooka',   blurb: 'Blasts groups apart', hp: 100, speed: 3.6, weapon: 'bazooka' },
  sniper:  { name: 'Sniper',    blurb: 'Long shots, scope',   hp: 100, speed: 3.85, weapon: 'sniper' },
  flamer:  { name: 'Flamer',    blurb: 'Melts plastic up close', hp: 100, speed: 4.1, weapon: 'flamer' },
  pistol:  { name: 'Sidearm',   blurb: 'Quick backup gun', hp: 100, speed: 4.15, weapon: 'pistol' },
  shotgun: { name: 'Scattergun', blurb: 'Point blank power', hp: 100, speed: 3.95, weapon: 'shotgun' },
};
export const CLASS_IDS = ['rifle', 'bazooka', 'sniper', 'flamer'];

// mag = rounds per load, res = spare rounds you carry. Walk over a gun you already hold to take its ammo.
export const WEAPONS = {
  rifle:   { name: 'Rifle', recoil: 0.012, wob: 0.006, dmg: 34, rate: 0.16, mag: 24, res: 96, reload: 1.5, spread: 0.014, range: 70, kind: 'hit' },
  pistol:  { name: 'Sidearm', recoil: 0.03, wob: 0.01, dmg: 34, rate: 0.3, mag: 8, res: 32, reload: 1.2, spread: 0.008, range: 60, kind: 'hit' },
  shotgun: { name: 'Scattergun', recoil: 0.09, wob: 0.02, dmg: 16, pellets: 9, rate: 0.85, mag: 6, res: 18, reload: 2.2, spread: 0.075, range: 16, kind: 'hit', power: 1 },
  bazooka: { name: 'Bazooka', recoil: 0.06, wob: 0.01, dmg: 95, rate: 1.2,  mag: 1,  res: 3, reload: 1.7, spread: 0.004, range: 80, kind: 'rocket', speed: 34, radius: 3.4, power: 1 },
  sniper:  { name: 'Sniper', recoil: 0.07, wob: 0.012, dmg: 55, rate: 1.05, mag: 5,  res: 15, reload: 2.0, spread: 0.035, scoped: 0.0015, range: 140, kind: 'hit', power: 1 },
  flamer:  { name: 'Flamer', recoil: 0.0, wob: 0.0, dmg: 85, rate: 0.05, mag: 100, res: 100, reload: 2.2, spread: 0.0, range: 7.5, kind: 'flame', use: 30, power: 1 },
};
export const NADE = { dmg: 90, radius: 3.6, fuse: 2.0, per: 2 };

export const MAPS = {
  living:   { name: 'Living Room', blurb: 'Rug, couch and coffee-table legs' },
  kitchen:  { name: 'Kitchen',     blurb: 'Tile floor, chair-leg forest' },
  backyard: { name: 'Backyard',    blurb: 'Grass, sandbox and flower pots' },
};

// kind decides how points are scored; unit is what the score counts
export const MODES = {
  slayer: { name: 'Team Knockdown', blurb: 'Most knockdowns wins', kind: 'slayer', teams: 2, goal: 25, unit: 'knockdowns' },
  ctf:    { name: 'Capture the Flag', blurb: 'Steal their flag, run it home', kind: 'ctf', teams: 2, goal: 3, unit: 'captures' },
  koth:   { name: 'King of the Hill', blurb: 'Hold the hill. It moves.', kind: 'koth', teams: 2, goal: 100, unit: 'seconds' },
  marble: { name: 'Keep the Marble', blurb: 'Hold the giant marble', kind: 'marble', teams: 2, goal: 90, unit: 'seconds' },
  brawl:  { name: '4-Army Brawl', blurb: 'Every colour for itself', kind: 'slayer', teams: 4, goal: 15, unit: 'knockdowns' },
};
// soldiers per army for each battle size (4-army brawls use the smaller number)
export const SIZES = {
  small:  { name: 'Small', blurb: '3 a side', per: 3, per4: 2 },
  medium: { name: 'Medium', blurb: '5 a side', per: 5, per4: 3 },
  large:  { name: 'Large', blurb: '8 a side', per: 8, per4: 4 },
};
export const LOADOUTS = {
  equal:  { name: 'Equal start', blurb: 'Rifle + sidearm. Big guns on the map' },
  pieces: { name: 'Pick your piece', blurb: 'Start with the piece you chose' },
};

// Cosmetics bought with allowance earned in matches.
export const COSMETICS = {
  head: [
    { id: 'helmet', name: 'Steel Pot', price: 0 },
    { id: 'cap', name: 'Patrol Cap', price: 120 },
    { id: 'beret', name: 'Beret', price: 150 },
    { id: 'bandana', name: 'Bandana', price: 180 },
    { id: 'bare', name: 'Bare Head', price: 90 },
    { id: 'tanker', name: 'Goggle Helmet', price: 0, req: ['headshots', 25, 'headshots'] },
    { id: 'boonie', name: 'Boonie Hat', price: 220 },
  ],
  finish: [
    { id: 'standard', name: 'Out of the Bag', price: 0 },
    { id: 'glossy', name: 'Extra Glossy', price: 120 },
    { id: 'faded', name: 'Sun Faded', price: 120 },
    { id: 'marbled', name: 'Marbled Swirl', price: 350 },
    { id: 'glow', name: 'Glow in the Dark', price: 450 },
    { id: 'chrome', name: 'Chrome Paint', price: 0, req: ['kills', 150, 'knockdowns'] },
    { id: 'gold', name: 'Gold Paint', price: 0, req: ['caps', 10, 'flag captures'] },
  ],
  base: [
    { id: 'square', name: 'Square Base', price: 0 },
    { id: 'round', name: 'Round Base', price: 80 },
    { id: 'oval', name: 'Oval Base', price: 80 },
    { id: 'hex', name: 'Hex Base', price: 150 },
    { id: 'star', name: 'Star Base', price: 280 },
  ],
  gear: [
    { id: 'none', name: 'No Gear', price: 0 },
    { id: 'canteen', name: 'Canteen', price: 80 },
    { id: 'pack', name: 'Backpack', price: 120 },
    { id: 'belt', name: 'Ammo Belt', price: 150 },
    { id: 'radio', name: 'Radio Pack', price: 0, req: ['returns', 10, 'flag returns'] },
    { id: 'roll', name: 'Bedroll', price: 160 },
  ],
};
export const COS_SLOTS = [['head', 'Headgear'], ['finish', 'Plastic'], ['gear', 'Gear']];

const RANKS = ['Pvt.', 'Pfc.', 'Cpl.', 'Sgt.', 'Lt.', 'Cpt.', 'Maj.'];
const NAMES = ['Pickle', 'Crayon', 'Biscuit', 'Gravel', 'Noodle', 'Tater', 'Sprocket', 'Muffin', 'Rascal', 'Dusty', 'Buttons', 'Waffles',
  'Sneakers', 'Marbles', 'Puddle', 'Thimble', 'Gumdrop', 'Rocket', 'Crumbs', 'Domino', 'Socks', 'Bolt', 'Pebble', 'Ranger', 'Taco',
  'Scooter', 'Peanut', 'Jinx', 'Clicker', 'Moose', 'Stomp', 'Ziggy', 'Brick', 'Sarsaparilla', 'Hopper', 'Lint', 'Dingo', 'Pretzel'];
export function botName(used) {
  for (let i = 0; i < 40; i++) {
    const n = RANKS[(Math.random() * RANKS.length) | 0] + ' ' + NAMES[(Math.random() * NAMES.length) | 0];
    if (!used.has(n)) { used.add(n); return n; }
  }
  return 'Pvt. Number ' + used.size;
}
export function randomCos() {
  const pick = (a) => a[(Math.random() * a.length) | 0].id;
  return { skin: ['#f2c9a8', '#e3b08a', '#c98f63', '#a46b44', '#7a4a2c', '#5a3520'][(Math.random() * 6) | 0], head: Math.random() < 0.55 ? 'helmet' : pick(COSMETICS.head), finish: Math.random() < 0.75 ? 'standard' : pick(COSMETICS.finish.slice(0, 4)), base: pick(COSMETICS.base.slice(0, 4)), gear: pick(COSMETICS.gear) };
}
