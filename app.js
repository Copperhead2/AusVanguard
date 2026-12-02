const achievementMembershipDays = 90;

const loyaltyTiers = [
  [0, 'Short Green Guy'],
  [7, 'Red Topaz'],
  [30, 'Sapphire'],
  [60, 'Emerald']
];

function loyaltyFor(days) {
  return loyaltyTiers.filter(([minimum]) => days !== null && days >= minimum).at(-1)?.[1] ?? 'Unknown';
}

const $ = id => document.getElementById(id);

const rankNames = {
  pv: ['Berserker', 'Inquisitor', 'Destroyer', 'TzKal'],
  sk: ['Skiller', 'Artisan', 'Prodigy', 'Completionist']
};

const rankThresholds = [100, 250, 500, 750];

function rankIcon(name) {
  const icon = document.createElement('img');
  icon.className = 'rankIcon';
  icon.src = 'rank-icons/' + name + '.png';
  icon.alt = '';
  icon.width = icon.height = 16;
  return icon;
}

for (const name of [...rankNames.pv, ...rankNames.sk]) {
  const option = document.createElement('option');
  option.textContent = name;
  $('requestedRank').append(option);

  for (const label of document.querySelectorAll('[data-rank="' + name + '"]')) {
    label.prepend(rankIcon(name));
  }
}

const catalogue = [
  ["Dragon defender", [12954], 5, "Melee"],
  ["Broken zombie axe", [28813], 5, "Melee"],
  ["Abyssal whip", [4151], 5, "Melee"],
  ["Dragon boots", [11840], 5, "Melee"],
  ["Blood Moon set", [29022, 29025, 29028, 28997], 15, "Melee"],
  ["Bandos chestplate", [11832], 15, "Melee"],
  ["Bandos tassets", [11834], 15, "Melee"],
  ["Dragon warhammer", [13576], 10, "Melee"],
  ["Osmumten\u2019s fang", [26219], 20, "Melee"],
  ["Dragon claws", [13652], 30, "Melee"],
  ["Scythe of vitur", [22325], 100, "Melee"],
  ["Torva full helm (damaged)", [26376], 35, "Melee"],
  ["Torva platebody (damaged)", [26378], 35, "Melee"],
  ["Torva platelegs (damaged)", [26380], 35, "Melee"],
  ["Avernic defender hilt", [22477], 30, "Melee"],
  ["Bandos hilt", [11812], 15, "Melee"],
  ["Saradomin hilt", [11814], 10, "Melee"],
  ["Basilisk jaw", [24268], 10, "Melee"],
  ["Primordial crystal", [13231], 5, "Melee"],
  ["Tanzanite fang", [12922], 15, "Ranged"],
  ["Enhanced crystal weapon seed", [25859], 35, "Ranged"],
  ["Crystal armour seed", [23956], 20, "Ranged"],
  ["Armadyl crossbow", [11785], 10, "Ranged"],
  ["Dragon hunter crossbow", [21012], 25, "Ranged"],
  ["Twisted bow", [20997], 100, "Ranged"],
  ["Masori mask", [27226], 30, "Ranged"],
  ["Masori body", [27229], 35, "Ranged"],
  ["Masori chaps", [27232], 35, "Ranged"],
  ["Zaryte vambraces", [26235], 40, "Ranged"],
  ["Nihil horn", [26372], 40, "Ranged"],
  ["Infinity boots", [6920], 10, "Magic"],
  ["Blue Moon set", [29013, 29016, 29019, 28988], 15, "Magic"],
  ["Ahrim set", [4708, 4710, 4712, 4714], 10, "Magic"],
  ["Magic fang", [12932], 15, "Magic"],
  ["Eternal crystal", [13227], 5, "Magic"],
  ["Sanguinesti staff", [22323], 30, "Magic"],
  ["Ancestral hat", [21018], 30, "Magic"],
  ["Ancestral robe top", [21021], 35, "Magic"],
  ["Ancestral robe bottom", [21024], 35, "Magic"],
  ["Tumeken\u2019s shadow", [27277], 100, "Magic"],
  ["Kodai insignia", [21043], 35, "Magic"],
  ["Nightmare staff", [24422], 40, "Magic"],
  ["Elidinis\u2019 ward", [25985], 15, "Magic"],
  ["Berserker ring", [6737], 5, "Utility"],
  ["Archers ring", [6733], 5, "Utility"],
  ["Seers ring", [6731], 5, "Utility"],
  ["Fire cape", [6570], 15, "Utility"],
  ["Infernal cape", [21295], 100, "Utility"],
  ["Lightbearer", [25975], 10, "Utility"],
  ["Black mask (10)", [8901], 5, "Utility"],
  ["Elysian sigil", [12819], 45, "Utility"],
  ["Arcane sigil", [12827], 20, "Utility"],
  ["Spectral sigil", [12823], 15, "Utility"],
  ["Dragon axe", [6739], 5, "Skilling"],
  ["Dragon pickaxe", [11920], 10, "Skilling"],
  ["Dragon harpoon", [21028], 10, "Skilling"],
  ["Tome of fire", [20716], 5, "Skilling"],
  ["Tome of water", [25576], 10, "Skilling"],
  ["Tackle box", [25580], 15, "Skilling"],
  ["Fish barrel", [25582], 15, "Skilling"],
  ["Herb sack", [13226], 10, "Skilling"],
  ["Seed box", [13639], 10, "Skilling"],
  ["Pyromancer outfit", [20704, 20706, 20708, 20710], 10, "Skilling"],
  ["Rogue outfit", [5553, 5554, 5555, 5556, 5557], 15, "Skilling"],
  ["Farmer outfit", [13646, 13642, 13640, 13644], 10, "Skilling"],
  ["Angler outfit", [13258, 13259, 13260, 13261], 10, "Skilling"],
  ["Prospector outfit", [12013, 12014, 12015, 12016], 10, "Skilling"],
  ["Lumberjack outfit", [10933, 10939, 10940, 10941], 10, "Skilling"],
  ["Abyssal needle", [26813], 15, "Skilling"],
  ["Imcando hammer", [25644], 15, "Skilling"],
  ["Abyssal bludgeon components", [13274, 13275, 13276], 10, "Melee"],
  ["Zamorakian spear", [11824], 10, "Melee"],
  ["Dragon hunter lance component (hydra claw)", [22966], 25, "Melee"],
  ["Noxious halberd components", [29790, 29792, 29794], 25, "Melee"],
  ["Eclipse Moon set", [29000, 29004, 29007, 29010], 15, "Ranged"],
  ["Venator shard", [27614], 5, "Ranged"],
  ["Virtus mask", [26241], 30, "Magic"],
  ["Virtus robe top", [26243], 35, "Magic"],
  ["Virtus robe bottom", [26245], 35, "Magic"],
  ["Pegasian crystal", [13229], 5, "Ranged"],
  ["Dexterous prayer scroll", [21034], 25, "Utility"],
  ["Arcane prayer scroll", [21079], 25, "Utility"],
  ["Deadeye prayer scroll", [30626], 10, "Utility"],
  ["Mystic vigour prayer scroll", [30627], 10, "Utility"],
  ["Abyssal lantern", [26822], 15, "Skilling"],
  ["Huntsman\u2019s kit", [29309], 10, "Skilling"],
  ["Golden tench", [22840], 15, "Skilling"],
  ["Rock golem", [13321], 20, "Skilling"],
  ["Beaver", [13322], 20, "Skilling"],
  ["Heron", [13320], 20, "Skilling"],
  ["Giant squirrel", [20659], 20, "Skilling"],
  ["Tangleroot", [20661], 20, "Skilling"],
  ["Rocky", [20663], 20, "Skilling"],
  ["Rift guardian", [20665], 20, "Skilling"],
  ["Phoenix", [20693], 20, "Skilling"],
  ["Herbi", [21509], 20, "Skilling"],
  ["Elder maul", [21003], 30, "Melee"],
  ["Inquisitor\u2019s mace", [24417], 45, "Melee"],
  ["Inquisitor\u2019s great helm", [24419], 25, "Melee"],
  ["Inquisitor\u2019s hauberk", [24420], 25, "Melee"],
  ["Inquisitor\u2019s plateskirt", [24421], 25, "Melee"],
  ["Twisted buckler", [21000], 25, "Ranged"],
  ["Occult necklace", [12002], 10, "Magic"],
  ["Uncharged trident", [11908], 5, "Magic"],
  ["Harmonised orb", [24511], 50, "Magic"],
  ["Volatile orb", [24514], 35, "Magic"],
  ["Eldritch orb", [24517], 35, "Magic"],
  ["Justiciar set", [22326, 22327, 22328], 50, "Utility"],
  ["Hydra leather", [22983], 25, "Utility"],
  ["Uncut zenyte", [19496], 15, "Utility"],
  ["Tormented synapse", [29580], 25, "Utility"],
  ["Dragon hunter wand", [30070], 20, "Magic"],
  ["Tome of earth (empty)", [30066], 15, "Skilling"],
  ["Dragon sword", [21009], 5, "Melee"],
  ["Kraken tentacle", [12004], 5, "Melee"]
];

const skills = 'agility herblore thieving crafting fletching mining smithing fishing cooking firemaking woodcutting farming runecrafting hunter construction sailing'.split(' ');

function show(id, s) {
  $(id).textContent = s;
}

function table(id, headers, rows) {
  let t = document.createElement('table');

  for (const row of [headers, ...rows]) {
    let tr = t.insertRow();

    for (const v of row) {
      tr.insertCell().textContent = v;
    }
  }

  $(id).append(t);
}

async function get(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);

  try {
    let r = await fetch(url, { signal: controller.signal });
    if (!r.ok) throw Error('HTTP ' + r.status);
    return await r.json();
  } finally {
    clearTimeout(timer);
  }
}

function pts(l) {
  return l >= 99 ? 30
    : l >= 95 ? 20
    : l >= 90 ? 15
    : l >= 80 ? 10
    : l >= 70 ? 5
    : l >= 60 ? 3
    : l >= 50 ? 1
    : 0;
}

function xppts(x) {
  return x >= 2e8 ? 100
    : x >= 1e8 ? 50
    : x >= 5e7 ? 25
    : x >= 25e6 ? 10
    : 0;
}

function collect(o, m) {
  if (!o || typeof o !== 'object') return;

  if ('id' in o && 'count' in o) {
    if (Number(o.count) > 0) m.add(Number(o.id));
    return;
  }

  Object.values(o).forEach(v => collect(v, m));
}

let bossRows = [];
let bossScore = null;

const bossKeys = [
  "abyssal_sire",
  "alchemical_hydra",
  "cerberus",
  "commander_zilyana",
  "general_graardor",
  "kril_tsutsaroth",
  "kreearra",
  "corporeal_beast",
  "dagannoth_prime",
  "dagannoth_rex",
  "dagannoth_supreme",
  "phantom_muspah",
  "vorkath",
  "zulrah",
  "vardorvis",
  "duke_sucellus",
  "the_leviathan",
  "the_whisperer",
  "nex",
  "the_corrupted_gauntlet",
  "the_nightmare",
  "phosanis_nightmare",
  "artio",
  "calvarion",
  "spindel",
  "callisto",
  "vetion",
  "venenatis",
  "sarachnis",
  "king_black_dragon",
  "giant_mole",
  "kraken",
  "thermonuclear_smoke_devil",
  "barrows_chests",
  "moons_of_peril",
  "the_hueycoatl",
  "amoxliatl",
  "araxxor",
  "tormented_demons",
  "the_gauntlet",
  "scurrius",
  "the_royal_titans"
];

const raidGroups = [
  ["chambers_of_xeric", "chambers_of_xeric_challenge_mode"],
  ["theatre_of_blood", "theatre_of_blood_hard_mode"],
  ["tombs_of_amascut", "tombs_of_amascut_expert"]
];

// Preserve the gear checklist used for the TzKal review when item points change.
const tzkalGearIds = new Set([13652, 22325, 26376, 26378, 26380, 20997, 27226, 27229, 27232, 26235, 26372, 21018, 21021, 21024, 27277, 21043, 21003, 24417, 24511, 24514, 24517]);

const bossAwards = [2, 5, 10, 15, 25, 40, 50];
const raidAwards = [5, 10, 20, 30, 50, 75, 100];
const bossBands = [
  [[100, 200, 500, 1000, 2000, 5000, 10000], 'barrows_chests giant_mole kraken sarachnis scurrius thermonuclear_smoke_devil dagannoth_prime dagannoth_rex dagannoth_supreme king_black_dragon'],
  [[50, 100, 250, 500, 1000, 2500, 5000], 'amoxliatl artio callisto calvarion cerberus kril_tsutsaroth kreearra commander_zilyana general_graardor moons_of_peril spindel tormented_demons venenatis vetion'],
  [[25, 50, 125, 250, 500, 1250, 2500], 'corporeal_beast abyssal_sire alchemical_hydra araxxor duke_sucellus the_hueycoatl phantom_muspah the_gauntlet the_royal_titans vorkath zulrah'],
  [[10, 25, 75, 150, 300, 750, 1500], 'nex the_nightmare the_corrupted_gauntlet the_leviathan vardorvis the_whisperer'],
  [[5, 15, 50, 100, 200, 500, 1000], 'phosanis_nightmare']
];
const raidModes = {
  chambers_of_xeric: 'Chambers of Xeric (Normal)',
  chambers_of_xeric_challenge_mode: 'Chambers of Xeric (Challenge Mode)',
  theatre_of_blood: 'Theatre of Blood (Normal)',
  theatre_of_blood_hard_mode: 'Theatre of Blood (Hard Mode)',
  tombs_of_amascut: 'Tombs of Amascut (Normal)',
  tombs_of_amascut_expert: 'Tombs of Amascut (Expert Mode)'
};
const raidMilestones = {
  chambers_of_xeric: [10, 25, 50, 100, 250, 500, 1000],
  chambers_of_xeric_challenge_mode: [5, 15, 30, 60, 150, 300, 600],
  theatre_of_blood: [5, 15, 35, 75, 175, 350, 750],
  theatre_of_blood_hard_mode: [5, 10, 20, 40, 100, 200, 400],
  tombs_of_amascut: [10, 25, 60, 120, 300, 600, 1200],
  tombs_of_amascut_expert: [5, 15, 35, 70, 175, 350, 700]
};
const encounterMilestones = Object.fromEntries([
  ...bossBands.flatMap(([kills, keys]) => keys.split(' ').map(key => [key, kills.map((kc, i) => [kc, bossAwards[i]])])),
  ...Object.entries(raidMilestones).map(([key, kills]) => [key, kills.map((kc, i) => [kc, raidAwards[i]])])
]);
function milestone(key, kills) {
  return encounterMilestones[key].reduce((points, [kc, award]) => kills >= kc ? award : points, 0);
}
function encounterRow(key, kills) {
  const next = encounterMilestones[key].find(([kc]) => kills < kc);
  const points = milestone(key, kills);
  const nextLabel = next
    ? (next[0] - Math.max(0, kills)).toLocaleString() + ' more KC for +' +
      (next[1] - points) + ' pts (' + next[0].toLocaleString() + ' KC total)'
    : 'Maximum reached';
  return [raidModes[key] ?? key.replaceAll('_', ' '), kills < 0 ? 'Unranked' : kills, points, nextLabel];
}

for (const [id, keys, awards] of [
  ['boss-milestone-table', bossKeys, bossAwards],
  ['raid-milestone-table', raidGroups.flat(), raidAwards]
]) {
  const rows = keys.map(key => [
    raidModes[key] ?? key.replaceAll('_', ' '),
    ...encounterMilestones[key].map(([kc]) => kc.toLocaleString())
  ]);
  table(id, ['Encounter', ...awards.map(points => points + ' pts')], rows);
}

function bosses(b) {
  if (!b) throw Error("Boss snapshot unavailable");

  let rows = [];

  for (let k of bossKeys) {
    if (b[k] && Number.isFinite(b[k].kills)) {
      rows.push(encounterRow(k, b[k].kills));
    }
  }

  for (let g of raidGroups) {
    let vals = [...g].reverse()
      .filter(k => b[k] && Number.isFinite(b[k].kills))
      .map(k => encounterRow(k, b[k].kills));

    if (vals.length) {
      rows.push(vals.sort((a, b) => b[2] - a[2] || Number(a[1] === "Unranked") - Number(b[1] === "Unranked"))[0]);
    }
  }

  bossScore = rows.length ? rows.reduce((a, r) => a + r[2], 0) : null;

  show(
    "boss",
    bossScore === null
      ? "No supported boss data"
      : "Boss and raid points: " + bossScore +
        " • Unranked scores zero; absent metrics omitted."
  );

  bossRows = rows;
  drawBoss();
}

function drawBoss() {
  show(
    "boss",
    bossScore === null
      ? "No supported boss data"
      : "Boss and raid points: " + bossScore +
        " • Unranked scores zero; absent metrics omitted."
  );

  table(
    "boss",
    ["Encounter / raid mode counted", "KC", "Points", "Next milestone"],
    bossRows.filter(r => $("showZero").checked || Number(r[1]) > 0)
  );
}

$("showZero").onchange = drawBoss;

let unlocked = null;
let levelScore = null;
let days = null;
let confirmedDate = false;
let logScore = null;
let skillLog = null;

const pages = {
  home: 'Home',
  clan: 'The clan',
  calculator: 'Ranks',
  pvm: 'PvM catalogue',
  skilling: 'Skilling catalogue',
  requirements: 'Rank requirements',
  leaderboard: 'Leaderboard',
  collection: 'Collection log',
  achievements: 'Achievements',
  events: 'Events',
  help: 'Help & sync'
};

function page(id) {
  if (!Object.hasOwn(pages, id)) id = 'home';

  if (location.hash !== '#' + id) {
    location.hash = id;
    return;
  }

  for (const key in pages) {
    $(key).hidden = key !== id;
  }

  for (const link of $('nav').querySelectorAll('a')) {
    const active = link.hash === '#' + id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  document.title = pages[id] + ' | AusVanguard';
  window.scrollTo(0, 0);
  if (id === 'leaderboard' && !roster.length) loadRoster();
  if (['home', 'achievements', 'events'].includes(id)) loadDashboard();
}

for (const id of ['home', 'clan', 'calculator', 'leaderboard', 'events', 'help']) {
  const link = document.createElement('a');
  link.href = '#' + id;
  link.textContent = pages[id];
  $('nav').append(link);
}

function earned(r) {
  return unlocked !== null && r[1].every(id => unlocked.has(id));
}

function renderCatalogue(id, skilling) {
  let root = $(id);
  root.replaceChildren();

  let input = document.createElement('input');
  input.placeholder = 'Search items or combat style';

  let filter = document.createElement('select');

  for (const s of ['All', 'Unlocked', 'Missing']) {
    filter.add(new Option(s, s));
  }

  const sort = document.createElement('select');
  sort.setAttribute('aria-label', 'Catalogue sort order');
  sort.add(new Option('Catalogue order', 'catalogue'));
  sort.add(new Option('Highest points first', 'points'));
  sort.onchange = draw;
  root.append(input, filter, sort);

  let out = document.createElement('div');
  out.className = 'scroll';
  root.append(out);

  function draw() {
    out.replaceChildren();

    let rows = catalogue
      .filter(r => (r[3] === 'Skilling') === skilling)
      .filter(r =>
        (r[0] + ' ' + r[3]).toLowerCase().includes(input.value.toLowerCase())
      )
      .filter(r =>
        filter.value === 'All' ||
        unlocked !== null &&
        (filter.value === 'Unlocked' ? earned(r) : !earned(r))
      );

    if (sort.value === 'points') rows.sort((a, b) => b[2] - a[2] || a[0].localeCompare(b[0]));

    let t = document.createElement('table');

    for (const row of [
      ['Item', 'Category', 'Status', 'Points available'],
      ...rows.map(r => [
        r[0],
        r[3],
        unlocked === null ? 'Not checked' : earned(r) ? 'Unlocked' : 'Missing',
        r[2]
      ])
    ]) {
      let tr = t.insertRow();

      for (const [i, v] of row.entries()) {
        let cell = tr.insertCell();

        if (i === 0 && row[0] !== 'Item') {
          let item = rows.find(r => r[0] === v);

          if (item) {
            let img = document.createElement('img');
            img.className = 'itemicon';
            img.loading = 'lazy';
            img.alt = '';
            img.src = 'https://static.runelite.net/cache/item/icon/' +
              item[1][0] + '.png';
            img.onerror = () => img.remove();
            cell.append(img);
          }
        }

        cell.append(document.createTextNode(v));
      }
    }

    out.append(t);
  }

  input.oninput = filter.onchange = draw;
  draw();
}

let ca = null;
let caScore = null;
let checkedRSN = '';
let currentRole = 'Unknown';

const caTiers = [
  'None',
  'Easy',
  'Medium',
  'Hard',
  'Elite',
  'Master',
  'Grandmaster'
];

const caValues = [0, 5, 15, 30, 60, 125, 250];

function parseCA(p) {
  if (
    !Array.isArray(p.data) ||
    !p.data.length ||
    !Number.isFinite(p.totalPoints) ||
    p.totalPoints < 0 ||
    !p.data.every(t =>
      typeof t.completed === 'boolean' &&
      typeof t.exempt === 'boolean'
    ) ||
    new Set(p.data.map(t => t.index)).size !== p.data.length
  ) {
    throw Error('Incomplete CA response');
  }

  let tier = caTiers.findIndex(t =>
    t.toLowerCase() === String(p.tierReached ?? 'None').toLowerCase()
  );

  if (tier < 0) throw Error('Unknown CA tier');

  let done = p.data.filter(t => t.completed).length;

  return {
    tier,
    done,
    total: p.data.length,
    points: p.totalPoints,
    pct: 100 * done / p.data.length
  };
}

async function loadCA(n) {
  try {
    let p = await get(
      'https://api.runeprofile.com/v1/accounts/' +
      n + '/combat-achievements/tasks'
    );

    ca = parseCA(p);
    caScore = caValues[ca.tier];

    show(
      'ca',
      caTiers[ca.tier] + ' • ' + ca.points + ' OSRS CA points • ' +
      ca.done + ' / ' + ca.total + ' tasks (' +
      ca.pct.toFixed(1) + '%) • Clan points: ' + caScore
    );
  } catch (e) {
    show(
      'ca',
      'Automatic CA unavailable: ' + e.message +
      '. Sync RuneProfile or request manual verification.'
    );
  }
}

function render() {
  let bd = $('breakdown');
  bd.replaceChildren();

  for (const [label, value] of [
    ['Equipment unlocks', logScore],
    ['Boss / raid milestones', bossScore],
    ['Combat achievements', caScore === null ? null : caScore + ' / ' + caValues.at(-1)],
    ['Skill levels / XP', levelScore],
    ['Skilling unlocks', skillLog]
  ]) {
    let x = document.createElement('p');
    x.textContent = label + ': ' + (value ?? 'Unavailable');
    bd.append(x);
  }

  $('copyRequest').disabled = !(
    confirmedDate &&
    days >= achievementMembershipDays &&
    logScore !== null &&
    bossScore !== null &&
    levelScore !== null &&
    skillLog !== null
  );

  renderCatalogue('pvmList', false);
  renderCatalogue('skillingList', true);

  show(
    'pv',
    logScore === null ? '—'
      : bossScore === null ? logScore + ' (gear only)'
      : (logScore + bossScore + (caScore ?? 0)) +
        (caScore === null ? ' (CA pending)' : '')
  );

  show(
    'sk',
    levelScore === null ? '—'
      : skillLog === null ? levelScore + ' (levels only)'
      : levelScore + skillLog
  );

  let r = $('rank');
  r.replaceChildren();

  const loyalty = loyaltyFor(days);

  let p = document.createElement('p');
  p.textContent = 'Loyalty: ' + loyalty + ' • ' +
    (days ?? 'Unknown') + ' days' +
    (confirmedDate ? '' : ' • join date requires review');

  r.append(p);

  for (const [label, score, names] of [
    [
      'PvM',
      logScore === null || bossScore === null
        ? null
        : logScore + bossScore + (caScore ?? 0),
      rankNames.pv
    ],
    [
      'Skilling',
      levelScore === null || skillLog === null
        ? null
        : levelScore + skillLog,
      rankNames.sk
    ]
  ]) {
    let thresholds = rankThresholds;
    let i = score === null ? 0 : thresholds.findIndex(t => score < t);
    let line = document.createElement('p');

    line.textContent = label + ': ' + (
      score === null ? 'Data unavailable'
        : i === -1 ? names.at(-1) + ' • top point threshold met'
        : (i ? names[i - 1] : 'No point tier yet') +
          ' • next ' + names[i] + ' (' + thresholds[i] +
          ' points; ' + (thresholds[i] - score) + ' remaining)'
    );

    if (score !== null && i !== 0) {
      line.prepend(rankIcon(i === -1 ? names.at(-1) : names[i - 1]));
    }

    r.append(line);

    if (score !== null && i !== -1) {
      let bar = document.createElement('progress');
      bar.max = thresholds[i];
      bar.value = score;
      r.append(bar);
    }
  }

  let note = document.createElement('p');
  note.textContent = 'Point tiers show your progress. PvM ranks also have ' +
    'Combat Achievement requirements. All achievement ranks require ' + achievementMembershipDays + ' days ' +
    'in the clan. Submit a rank ticket in the AusVanguard Discord for staff ' +
    'review and approval.';

  r.append(note);

  let check = document.createElement('div');

  for (const s of [
    'Membership: ' +
      (confirmedDate && days >= achievementMembershipDays ? 'Met' : 'Not verified or not met'),

    'PvM CA: ' +
      (ca ? caTiers[ca.tier] + ' (synced)' : 'pending manual verification'),

    ...rankNames.pv.map((name, i) =>
      name + ' CA requirement: ' +
      (ca ? (ca.tier >= i + 2 ? 'Met' : 'Not met') : 'Unknown')
    ),

    'Top PvM 90% tasks: ' +
      (ca ? (ca.pct >= 90 ? 'Met' : 'Not met') : 'Unknown') +
      '; staff verify near-BiS gear in Discord',

    ...['Melee', 'Ranged', 'Magic'].map(style =>
      style + ' endgame unlocks: ' +
      (unlocked === null
        ? 'Unknown'
        : catalogue.filter(r =>
          r[3] === style && tzkalGearIds.has(r[1][0]) && earned(r)
        ).length + ' / 3 proposed minimum')
    )
  ]) {
    let q = document.createElement('p');
    q.textContent = s;
    check.append(q);
  }

  r.append(check);
  renderPlayerCards();
}

render();

$('copyRequest').onclick = async () => {
  let requested = $('requestedRank').value;

  if (!requested) {
    show('copyStatus', 'Select the rank you wish to request first.');
    return;
  }

  let text = [
    'AusVanguard rank request',
    'RSN: ' + checkedRSN,
    'Current WOM role: ' + currentRole,
    'Requested rank: ' + requested,
    'Pathway: ' + (rankNames.pv.includes(requested) ? 'PvM' : 'Skilling'),
    'Membership: ' + days + ' days',
    'PvM: ' + (logScore + bossScore + (caScore ?? 0)) +
      ' (gear ' + logScore + ', KC ' + bossScore +
      ', CA ' + (caScore ?? 'pending') + ')',
    'Skilling: ' + (levelScore + skillLog) +
      ' (levels ' + levelScore + ', unlocks ' + skillLog + ')',
    'Collection log: ' + $('total').textContent,
    'Combat achievements: ' +
      (ca
        ? caTiers[ca.tier] + '; ' + ca.done + '/' + ca.total + ' tasks'
        : 'pending verification'),
    'Draft scores only — admin approval required'
  ].join('\n');

  try {
    await navigator.clipboard.writeText(text);
    show(
      'copyStatus',
      'Copied. Click Open Discord Ticket, then Create Ticket and paste your request.'
    );
  } catch (e) {
    show('copyStatus', text);
    $('copyStatus').style.whiteSpace = 'pre-wrap';
  }
};

let busy = false;

$('form').onsubmit = async e => {
  e.preventDefault();
  if (busy) return;

  busy = true;

  let b = e.target.querySelector('button');
  b.disabled = true;

  let raw = $('rsn').value.trim();
  let n = encodeURIComponent(raw);

  unlocked = levelScore = days = logScore = skillLog = bossScore = null;
  confirmedDate = false;
  ca = caScore = null;
  checkedRSN = raw;
  currentRole = 'Unknown';
  $('requestedRank').value = '';
  bossRows = [];

  show('ca', 'Loading…');
  show('copyStatus', '');
  show('total', '—');
  render();

  for (const id of ['wom', 'skill', 'clog', 'boss']) {
    show(id, 'Loading…');
  }

  show('diagnostic', 'Checking account…');

  await Promise.allSettled([
    loadCA(n),

    (async () => {
      try {
        let g = await get('https://api.wiseoldman.net/v2/groups/24850');

        let m = g.memberships.find(m =>
          [m.player?.username, m.player?.displayName].some(x =>
            x?.toLowerCase() === raw.toLowerCase()
          )
        );

        if (!m) throw Error('Not found in clan');

        currentRole = m.role ?? 'Unknown';
        confirmedDate = !!m.clientSyncJoinedAt;

        let d = Math.floor(
          (Date.now() - Date.parse(m.clientSyncJoinedAt || m.createdAt)) /
          86400000
        );

        days = Number.isFinite(d) && d >= 0 ? d : null;

        show(
          'wom',
          m.player.displayName + ' • ' + (days ?? 'Unknown') +
          ' days • ' + m.role
        );
      } catch (e) {
        show('wom', e.message);
      }
    })(),

    (async () => {
      try {
        let p = await get('https://api.wiseoldman.net/v2/players/' + n);

        try {
          bosses(p.latestSnapshot?.data?.bosses);
        } catch (e) {
          show('boss', e.message);
        }

        let s = p.latestSnapshot?.data?.skills;
        if (!s) throw Error('No snapshot');

        let rows = skills
          .filter(k => s[k]?.level > 0)
          .map(k => [
            k,
            s[k].level,
            pts(s[k].level) + xppts(s[k].experience)
          ]);

        if (rows.length === skills.length) {
          levelScore = rows.reduce((a, r) => a + r[2], 0);
        }

        show(
          'skill',
          levelScore === null
            ? 'Incomplete skill data'
            : 'Level/XP points: ' + levelScore
        );

        table('skill', ['Skill', 'Level', 'Points'], rows);
      } catch (e) {
        show('skill', e.message);
      }
    })(),

    (async () => {
      try {
        let p = await get(
          'https://ausvanguard-api.ausvanguard-clan.workers.dev/collection-log?player=' + n
        );

        if (p.error) {
          throw Error(p.error.Message || p.error.message || 'API error');
        }

        let d = p.data;

        if (
          !Array.isArray(d?.items) ||
          !d.last_checked ||
          Number(d.total_collections_in_response) !==
            Number(d.total_collections_finished)
        ) {
          throw Error('Incomplete collection log response');
        }

        const ids = new Set();
        collect(d.items, ids);

        if (ids.size !== Number(d.total_collections_in_response)) {
          throw Error(
            `Collection log count mismatch: ${ids.size} unique items, ` +
            `${d.total_collections_in_response} reported. ` +
            'Resync or contact an admin.'
          );
        }

        unlocked = ids;

        logScore = catalogue
          .filter(r => r[3] !== 'Skilling' && earned(r))
          .reduce((a, r) => a + r[2], 0);

        skillLog = catalogue
          .filter(r => r[3] === 'Skilling' && earned(r))
          .reduce((a, r) => a + r[2], 0);

        show(
          'total',
          d.total_collections_finished + ' / ' + d.total_collections_available
        );

        show(
          'clog',
          'Last sync: ' + d.last_checked +
          ' • Skilling unlock points: ' + skillLog +
          ' • Unique catalogue IDs; full sets require all listed pieces. ' +
          'Draft catalogue: ' + catalogue.length + ' entries.'
        );
      } catch (e) {
        show('clog', e.message);
      }
    })()
  ]);

  render();
  show('diagnostic', 'Lookup finished. Review individual results.');
  busy = false;
  b.disabled = false;
};

let roster = [];
let rosterBusy = false;
let scanBusy = false;
let stopScan = false;

const cacheKey = 'ausvanguard-mechanics-scoring-v1';
let scoreCache = {};

try {
  scoreCache = JSON.parse(localStorage.getItem(cacheKey) || '{}') || {};
} catch {}

const keyOf = m =>
  String(m.player?.id ?? m.playerId ?? m.player?.username);

const memberName = m =>
  m.player?.displayName || m.player?.username || '';

function memberDays(m) {
  let d = Math.floor(
    (Date.now() - Date.parse(m.clientSyncJoinedAt)) / 86400000
  );

  return Number.isFinite(d) && d >= 0 ? d : null;
}



function tierFor(p, n) {
  return p === null
    ? 'Unavailable'
    : n.filter((_, i) => p >= rankThresholds[i]).at(-1) || 'No tier';
}

function drawRoster() {
  let q = $('memberSearch').value.toLowerCase();
  let mode = $('boardMode').value;

  let rows = roster.filter(m =>
    memberName(m).toLowerCase().includes(q)
  );

  const score = m => scoreCache[keyOf(m)]?.[mode] ?? null;

  rows.sort((a, b) =>
    mode === 'loyalty'
      ? memberName(a).localeCompare(memberName(b), undefined, { sensitivity: "base" })
      : (score(b) ?? -1) - (score(a) ?? -1) ||
        memberName(a).localeCompare(memberName(b))
  );

  show(
    'rosterCount',
    roster.length + ' members • ' +
    roster.filter(m =>
      scoreCache[keyOf(m)]?.pv != null &&
      scoreCache[keyOf(m)]?.sk != null
    ).length +
    ' fully scored in this browser (not shared across devices)'
  );

  let root = $('boardRows');
  root.replaceChildren();

  let t = document.createElement('table');

  let headers = mode === 'loyalty'
    ? ['Member', 'Current WOM role', 'Days', 'Loyalty tier', 'Next milestone']
    : ['Member', 'Points', 'Point tier', achievementMembershipDays + ' days', 'CA tier', 'Checked'];

  let hr = t.createTHead().insertRow();

  for (let h of headers) {
    let th = document.createElement('th');
    th.textContent = h;
    hr.append(th);
  }

  let body = t.createTBody();

  for (let m of rows) {
    let tr = body.insertRow();
    let d = memberDays(m);
    let c = scoreCache[keyOf(m)];
    let next = loyaltyTiers.find(x => d !== null && x[0] > d);

    let b = document.createElement('button');
    b.textContent = memberName(m);

    b.onclick = () => {
      if (busy) return;
      page('calculator');
      $('rsn').value = memberName(m);
      $('form').requestSubmit();
    };

    tr.insertCell().append(b);

    let values = mode === 'loyalty'
      ? [
        m.role ?? 'Unknown',
        d ?? 'Unknown',
        loyaltyFor(d),
        d === null ? 'Verify join date'
          : next ? next[1] + ' in ' + (next[0] - d) + ' days'
          : 'Maximum loyalty'
      ]
      : [
        score(m) ?? '—',
        tierFor(score(m), mode === 'pv' ? rankNames.pv : rankNames.sk),
        d === null ? 'Unknown' : d >= achievementMembershipDays ? 'Met' : 'Not met',
        c?.ca ?? 'Unknown',
        c?.at
          ? new Date(c.at).toLocaleString() +
            (Date.now() - c.at > 86400000 ? ' (stale)' : '')
          : 'Not checked'
      ];

    for (let [index, v] of values.entries()) {
      let cell = tr.insertCell();
      cell.textContent = v;

      if (
        mode !== 'loyalty' &&
        index === 1 &&
        rankNames[mode].includes(v)
      ) {
        cell.prepend(rankIcon(v));
      }
    }
  }

  root.append(t);
}

async function loadRoster() {
  if (rosterBusy || scanBusy) return;

  rosterBusy = true;
  show('boardStatus', 'Loading clan roster…');

  try {
    let g = await get('https://api.wiseoldman.net/v2/groups/24850');

    if (!Array.isArray(g.memberships)) {
      throw Error('Roster unavailable');
    }

    roster = g.memberships.filter(m => memberName(m));
    drawRoster();

    show(
      'boardStatus',
      'Roster loaded. Refresh scores to populate achievement leaderboards.'
    );
  } catch (e) {
    show('boardStatus', 'Roster error: ' + e.message);
  } finally {
    rosterBusy = false;
  }
}

async function memberScore(m) {
  let n = encodeURIComponent(memberName(m));

  let [p, l, a] = await Promise.allSettled([
    get('https://api.wiseoldman.net/v2/players/' + n),
    get(
      'https://ausvanguard-api.ausvanguard-clan.workers.dev/collection-log?player=' + n
    ),
    get(
      'https://api.runeprofile.com/v1/accounts/' +
      n + '/combat-achievements/tasks'
    )
  ]);

  let gear = null;
  let sl = null;
  let lv = null;
  let kc = null;
  let ac = null;

  try {
    let d = l.value.data;
    let ids = new Set();
    collect(d.items, ids);

    if (
      !Array.isArray(d.items) ||
      !d.last_checked ||
      ids.size !== Number(d.total_collections_in_response) ||
      Number(d.total_collections_finished) !== ids.size
    ) {
      throw Error();
    }

    gear = catalogue
      .filter(r => r[3] !== 'Skilling' && r[1].every(id => ids.has(id)))
      .reduce((s, r) => s + r[2], 0);

    sl = catalogue
      .filter(r => r[3] === 'Skilling' && r[1].every(id => ids.has(id)))
      .reduce((s, r) => s + r[2], 0);
  } catch {}

  try {
    let s = p.value.latestSnapshot.data.skills;

    if (skills.every(k =>
      s[k]?.level > 0 && Number.isFinite(s[k].experience)
    )) {
      lv = skills.reduce(
        (v, k) => v + pts(s[k].level) + xppts(s[k].experience),
        0
      );
    }
  } catch {}

  try {
    let b = p.value.latestSnapshot.data.bosses;
    let valid = k => Number.isFinite(b[k]?.kills);

    if ([...bossKeys, ...raidGroups.flat()].some(valid)) {
      kc = bossKeys
        .filter(valid)
        .reduce((s, k) => s + milestone(k, b[k].kills), 0) +
        raidGroups.reduce(
          (s, g) => s + Math.max(
            0,
            ...g.filter(valid).map(k => milestone(k, b[k].kills))
          ),
          0
        );
    }
  } catch {}

  try {
    ac = parseCA(a.value);
  } catch {}

  return {
    pv: gear === null || kc === null || ac === null
      ? null
      : gear + kc + caValues[ac.tier],
    sk: lv === null || sl === null ? null : lv + sl,
    ca: ac ? caTiers[ac.tier] : null,
    at: Date.now()
  };
}

async function scanScores() {
  if (scanBusy || rosterBusy) return;
  if (!roster.length) await loadRoster();
  if (!roster.length || scanBusy) return;

  scanBusy = true;
  stopScan = false;
  $('scanScores').disabled = true;
  $('stopScan').disabled = false;
  $('reloadRoster').disabled = true;

  let todo = roster.filter(m => {
    let c = scoreCache[keyOf(m)];
    return !c || Date.now() - c.at > 86400000;
  }).slice(0, 10);

  try {
    for (let [i, m] of todo.entries()) {
      if (stopScan) break;

      show(
        'boardStatus',
        'Checking ' + (i + 1) + ' / ' + todo.length + ': ' + memberName(m)
      );

      let c = await memberScore(m);
      scoreCache[keyOf(m)] = c;

      try {
        localStorage.setItem(cacheKey, JSON.stringify(scoreCache));
      } catch {}

      drawRoster();

      if (i < todo.length - 1 && !stopScan) {
        await new Promise(r => setTimeout(r, 1200));
      }
    }

    show(
      'boardStatus',
      stopScan ? 'Scan stopped. Completed results retained.'
        : todo.length ? 'Batch finished. Click refresh for the next batch.'
        : 'All members attempted within the last 24 hours.'
    );
  } finally {
    scanBusy = false;
    $('scanScores').disabled = false;
    $('stopScan').disabled = true;
    $('reloadRoster').disabled = false;
  }
}

$('memberSearch').oninput = drawRoster;
$('boardMode').onchange = drawRoster;
$('reloadRoster').onclick = loadRoster;
$('scanScores').onclick = scanScores;

$('stopScan').onclick = () => {
  stopScan = true;
};

$('clearScores').onclick = () => {
  if (scanBusy) return;

  if (confirm('Clear scores saved in this browser?')) {
    scoreCache = {};

    try {
      localStorage.removeItem(cacheKey);
    } catch {}

    drawRoster();
  }
};

window.addEventListener('hashchange', () => {
  page(location.hash.slice(1));
});

for (const form of document.querySelectorAll('[data-player-search]')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (busy) return;
    const name = new FormData(form).get('rsn').trim();
    if (!name) return;
    page('calculator');
    $('rsn').value = name;
    $('form').requestSubmit();
  });
}


const clanApi = 'https://api.wiseoldman.net/v2/groups/24850';
let dashboardLoading = false;
let dashboardUpdatedAt = 0;

function setListMessage(id, message) {
  const list = $(id);
  const item = document.createElement('li');
  item.className = 'activity-meta';
  item.textContent = message;
  list.replaceChildren(item);
}

function addText(parent, tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function formatClanDate(value) {
  const date = new Date(value);
  if (!value || !Number.isFinite(date.getTime())) return 'Date unavailable';
  return date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}

function renderPlayerCards() {
  const hasAccount = checkedRSN.length > 0;
  const account = hasAccount ? checkedRSN : 'No player checked';
  const pvm = logScore === null || bossScore === null ? 'unavailable' :
    (logScore + bossScore + (caScore ?? 0)) + (caScore === null ? ' (CA pending)' : '');
  const skilling = levelScore === null || skillLog === null ? 'unavailable' : levelScore + skillLog;

  show('home-rank-summary', hasAccount ? account + ' · PvM: ' + pvm + ' · Skilling: ' + skilling :
    'Look up your RuneScape name to check your progression.');

  if (unlocked === null) {
    const message = hasAccount ? 'Collection log data is unavailable for ' + account + '. Check the calculator for details.' :
      'Look up an account to view its synced catalogue unlocks.';
    show('home-collection-status', message);
    show('collection-account', message);
    setListMessage('home-unlocks', hasAccount ? 'No synced unlocks available.' : 'No player checked yet.');
    $('collection-unlocks').replaceChildren();
    return;
  }

  const items = catalogue.filter(earned);
  const summary = account + ' · Collection log: ' + $('total').textContent + ' · ' + items.length + ' catalogue unlocks';
  show('home-collection-status', summary + '. Listed by catalogue order, not drop date.');
  show('collection-account', summary);

  for (const [id, limit] of [['home-unlocks', 3], ['collection-unlocks', items.length]]) {
    const list = $(id);
    list.replaceChildren();
    if (!items.length) {
      setListMessage(id, 'No complete catalogue unlocks found in this account’s synced data.');
      continue;
    }
    for (const item of items.slice(0, limit)) {
      const row = document.createElement('li');
      addText(row, 'span', 'item-category', item[3]);
      addText(row, 'strong', '', item[0]);
      addText(row, 'span', 'activity-meta', account + ' · ' + item[2] + ' clan points');
      list.append(row);
    }
  }
}

async function loadHomeHiscores() {
  try {
    const response = await get(clanApi + '/hiscores?metric=overall');
    if (!Array.isArray(response)) throw Error('Invalid hiscores response');
    const entries = response.filter(entry => entry.player?.displayName &&
      Number.isInteger(entry.data?.level) && entry.data.level > 0);
    entries.sort((a, b) => b.data.level - a.data.level ||
      (Number(b.data.experience) || 0) - (Number(a.data.experience) || 0) ||
      a.player.displayName.localeCompare(b.player.displayName));
    const list = $('home-leaderboard');
    list.replaceChildren();
    if (!entries.length) setListMessage('home-leaderboard', 'No synced total-level data is available.');
    entries.slice(0, 8).forEach((entry, index) => {
      const row = document.createElement('li');
      row.className = 'player-row';
      addText(row, 'span', 'player-position', String(index + 1).padStart(2, '0'));
      addText(row, 'span', 'player-name', entry.player.displayName);
      const score = addText(row, 'span', 'player-score', entry.data.level.toLocaleString() + ' total');
      score.append(document.createElement('br'));
      const xp = entry.data.experience;
      addText(score, 'small', 'muted', Number.isFinite(xp) && xp >= 0 ? xp.toLocaleString() + ' XP' : 'XP unavailable');
      list.append(row);
    });
    return true;
  } catch (error) {
    setListMessage('home-leaderboard', 'Could not load clan standings. Use Refresh clan data to retry.');
    return false;
  }
}

async function loadHomeAchievements() {
  try {
    const response = await get(clanApi + '/achievements?limit=20');
    if (!Array.isArray(response)) throw Error('Invalid achievements response');
    const entries = response.filter(entry => typeof entry.name === 'string' && entry.player?.displayName);
    entries.sort((a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
    for (const [id, limit] of [['home-achievements', 3], ['clan-achievements', 20]]) {
      const list = $(id);
      list.replaceChildren();
      if (!entries.length) setListMessage(id, 'No clan achievements returned by Wise Old Man.');
      for (const entry of entries.slice(0, limit)) {
        const row = document.createElement('li');
        addText(row, 'span', 'item-category', String(entry.metric || 'Achievement').replaceAll('_', ' '));
        addText(row, 'strong', '', entry.name);
        addText(row, 'span', 'activity-meta', entry.player.displayName + ' · ' + formatClanDate(entry.createdAt));
        list.append(row);
      }
    }
    return true;
  } catch (error) {
    for (const id of ['home-achievements', 'clan-achievements']) {
      setListMessage(id, 'Could not load clan achievements. Use Refresh clan data on Home to retry.');
    }
    return false;
  }
}

async function loadHomeCompetitions() {
  try {
    const response = await get(clanApi + '/competitions?limit=20');
    if (!Array.isArray(response)) throw Error('Invalid competitions response');
    const now = Date.now();
    const entries = response.filter(entry => typeof entry.title === 'string' &&
      Number.isFinite(Date.parse(entry.startsAt)) && Date.parse(entry.endsAt) > now);
    entries.sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
    for (const [id, limit] of [['home-events', 2], ['clan-events', entries.length]]) {
      const list = $(id);
      list.replaceChildren();
      if (!entries.length) setListMessage(id,
        'No active or upcoming competitions returned by Wise Old Man. Check Discord for other clan events.');
      for (const entry of entries.slice(0, limit)) {
        const row = document.createElement('li');
        addText(row, 'span', 'item-category', Date.parse(entry.startsAt) <= now ? 'Active competition' : 'Upcoming competition');
        addText(row, 'strong', '', entry.title);
        addText(row, 'span', 'activity-meta', 'Starts: ' + formatClanDate(entry.startsAt));
        addText(row, 'span', 'activity-meta', 'Ends: ' + formatClanDate(entry.endsAt));
        if (id === 'clan-events' && Number.isInteger(entry.id) && entry.id > 0) {
          const link = addText(row, 'a', '', 'View competition on Wise Old Man');
          link.href = 'https://wiseoldman.net/competitions/' + entry.id;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
        list.append(row);
      }
    }
    return true;
  } catch (error) {
    for (const id of ['home-events', 'clan-events']) {
      setListMessage(id, 'Could not load competitions. Check Discord or use Refresh clan data on Home to retry.');
    }
    return false;
  }
}

async function loadDashboard(force = false) {
  if (dashboardLoading || (!force && Date.now() - dashboardUpdatedAt < 300000)) return;
  dashboardLoading = true;
  $('refresh-dashboard').disabled = true;
  show('dashboard-status', 'Loading clan data from Wise Old Man…');
  try {
    const results = await Promise.allSettled([
      loadHomeHiscores(), loadHomeAchievements(), loadHomeCompetitions()
    ]);
    const complete = results.every(result => result.status === 'fulfilled' && result.value === true);
    dashboardUpdatedAt = Date.now();
    show('dashboard-status', complete ?
      'Fetched at ' + formatClanDate(dashboardUpdatedAt) + '. Player stats reflect their last Wise Old Man sync.' :
      'Some clan data could not be loaded. Available results are shown; use Refresh clan data to retry.');
  } finally {
    dashboardLoading = false;
    $('refresh-dashboard').disabled = false;
  }
}

$('refresh-dashboard').addEventListener('click', () => loadDashboard(true));

page(location.hash.slice(1) || 'home');