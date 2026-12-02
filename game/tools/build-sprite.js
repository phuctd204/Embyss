/* Builds assets/icons/sprite.svg from every Lucide icon the game and the landing name.
   node game/tools/build-sprite.js            (needs the taste-skill scripts: set TASTE_SKILL or edit SK below)
   Icons come from the skill's icons.mjs (Lucide, ISC licence); the credits file is copied to assets/icons/. */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const root = path.join(__dirname, '..', '..');
const SK = process.env.TASTE_SKILL || 'C:/Users/admin/AppData/Local/Temp/claude/3363049b9d348384/9ceb2ac6-e105-40e3-a50e-191292c1b889/scratchpad/taste-full/taste-skill';
const cache = path.join(__dirname, '.icon-cache');
fs.mkdirSync(cache, { recursive: true });

globalThis.EmbyssData = undefined;
const dataDir = path.join(root, 'game', 'data');
['core.js', 'items-extra.js', 'scenarios.js'].concat(fs.readdirSync(dataDir).filter(f => f.startsWith('events-'))).forEach(f => { if (fs.existsSync(path.join(dataDir, f))) require(path.join(dataDir, f)); });
const D = globalThis.EmbyssData;

const names = new Set(['sun', 'sunrise', 'sunset', 'moon', 'droplet', 'utensils', 'tree-pine', 'hammer', 'tent', 'flame', 'users', 'user', 'backpack', 'compass',
  'shield', 'radio-tower', 'heart-pulse', 'heart', 'zap', 'smile', 'frown', 'skull', 'package', 'map', 'search', 'x', 'check', 'arrow-left', 'arrow-right', 'chevron-right',
  'play', 'rotate-ccw', 'save', 'download', 'info', 'triangle-alert', 'cloud-rain', 'cloud-lightning', 'thermometer-sun', 'snowflake', 'cloud-fog', 'wheat', 'fish',
  'shirt', 'mountain', 'wrench', 'link', 'pill', 'bandage', 'swords', 'axe', 'sword', 'flask-conical', 'siren', 'radio', 'battery', 'coins', 'sprout', 'flashlight',
  'infinity', 'hourglass', 'life-buoy', 'ship', 'binoculars', 'languages', 'menu', 'log-out', 'bed', 'backpack', 'footprints', 'crosshair', 'waves', 'trees', 'building-2',
  'tornado', 'castle', 'sailboat', 'plane', 'sun-medium', 'cable', 'plug', 'music', 'volume-2', 'volume-x']);
Object.values(D.items).forEach(i => i.icon && names.add(i.icon));
Object.values(D.locations).forEach(l => l.icon && names.add(l.icon));
Object.values(D.structures).forEach(s => s.icon && names.add(s.icon));
Object.values(D.traits).forEach(t => t.icon && names.add(t.icon));
Object.values(D.weather).forEach(w => w.icon && names.add(w.icon));

const missing = [], symbols = [];
for (const n of [...names].sort()) {
  const f = path.join(cache, 'ui-' + n + '.svg');
  if (!fs.existsSync(f)) {
    try { execFileSync('node', [path.join(SK, 'scripts', 'icons.mjs'), 'fetch', 'ui:' + n, '--out', cache], { stdio: 'pipe' }); } catch (e) { /* reported below */ }
  }
  if (!fs.existsSync(f)) { missing.push(n); continue; }
  const svg = fs.readFileSync(f, 'utf8');
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  symbols.push(`<symbol id="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</symbol>`);
}
const out = path.join(root, 'assets', 'icons', 'sprite.svg');
fs.writeFileSync(out, `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">${symbols.join('')}</svg>\n`);
const cr = path.join(cache, 'icons-credits.json'); if (fs.existsSync(cr)) fs.copyFileSync(cr, path.join(root, 'icons-credits.json'));
console.log('sprite:', symbols.length, 'icons ->', path.relative(root, out));
if (missing.length) { console.log('MISSING (not a Lucide name):', missing.join(', ')); process.exit(1); }
