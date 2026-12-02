export const WORLD_WIDTH = 2400;
export const WORLD_HEIGHT = 16500;
export const PX_PER_METER = 10;
export const FIXED_DT = 1 / 60;
export const DOCK_ZONE = Object.freeze({ x: 1200, y: 110, radius: 115 });

export const STRATA = [
  { id: 1, name: 'Twilight Silt Shelf', zhName: '황혼 실트 대륙붕', minDepth: 0, maxDepth: 350,
    waterTop: '#176778', waterBottom: '#09263e', rockColor: '#233949', rockHighlight: '#537267', accentColor: '#66eac9', ambientLight: 0.38 },
  { id: 2, name: 'Thermal Vent Canyon', zhName: '열수 협곡', minDepth: 350, maxDepth: 750,
    waterTop: '#0b2948', waterBottom: '#071525', rockColor: '#292e3d', rockHighlight: '#705247', accentColor: '#ff873e', ambientLight: 0.16 },
  { id: 3, name: 'Whispering Pressure Trench', zhName: '속삭이는 압력 해구', minDepth: 750, maxDepth: 1200,
    waterTop: '#081426', waterBottom: '#030916', rockColor: '#18222f', rockHighlight: '#34565f', accentColor: '#39e1ee', ambientLight: 0.065 },
  { id: 4, name: 'The Abyssal Choir', zhName: '심연의 성가', minDepth: 1200, maxDepth: 1650,
    waterTop: '#09091b', waterBottom: '#020309', rockColor: '#1c182b', rockHighlight: '#483655', accentColor: '#daa9ff', ambientLight: 0.025 },
];

export const clamp = (v, low, high) => Math.max(low, Math.min(high, v));
export const getStratumAtDepth = depth => STRATA.find(s => depth < s.maxDepth) ?? STRATA[3];

function system(id, name, shortLabel, costs, columns) {
  const stats = costs.map((_, i) => Object.fromEntries(Object.entries(columns).map(([k, v]) => [k, v[i]])));
  return { id, name, shortLabel, costs, maxTier: 4, stats };
}

export const UPGRADE_DEFS = {
  hull: system('hull', 'Titanium Pressure Hull', 'HULL', [0, 270, 620, 1180],
    { crushDepth: [420, 760, 1180, 1680], maxHull: [100, 145, 200, 270] }),
  drive: system('drive', 'Silent Cavitation Drive', 'DRIVE', [0, 195, 420, 790],
    { baseMass: [100, 100, 100, 100], thrustForce: [26000, 33500, 41500, 50500], noiseMult: [1, 0.82, 0.66, 0.5] }),
  light: system('light', 'Xenon Floodlight Array', 'LIGHT', [0, 150, 330, 620],
    { lightRange: [260, 340, 430, 540], lightHalfAngle: [0.44, 0.49, 0.54, 0.60] }),
  sonar: system('sonar', 'Phosphor-Array Sonar', 'SONAR', [0, 210, 480, 850],
    { sonarRange: [460, 620, 800, 1020], sonarCooldown: [3.5, 3, 2.5, 2], detectMimics: [false, true, true, true] }),
  cutter: system('cutter', 'Plasma Tether Cutter', 'CUTTER', [0, 175, 390, 700],
    { cutterRange: [140, 170, 205, 245], cutterRate: [1, 1.4, 1.85, 2.4], cutterNoise: [48, 42, 36, 30] }),
  reactor: system('reactor', 'Fission Core & Vanes', 'CORE', [0, 230, 490, 940],
    { maxBattery: [100, 135, 175, 220], maxPowerBudget: [100, 120, 140, 165], coolingRate: [2.6, 3.4, 4.4, 5.8] }),
  bay: system('bay', 'Cargo Bay & Decoy Tubes', 'BAY', [0, 220, 510, 960],
    { cargoCapacity: [5, 8, 12, 16], maxDecoys: [3, 5, 7, 10], pumpRate: [5, 7.5, 10, 14], ballastCharges: [1, 1, 2, 2] }),
};
export const DEFAULT_UPGRADES = Object.freeze(Object.fromEntries(Object.keys(UPGRADE_DEFS).map(id => [id, 1])));
export function getUpgradeStats(upgrades = {}) {
  const stats = {};
  for (const def of Object.values(UPGRADE_DEFS)) {
    const tier = clamp(Math.trunc(upgrades[def.id]) || 1, 1, 4);
    Object.assign(stats, def.stats[tier - 1]);
  }
  return stats;
}

export const SALVAGE_TYPES = [
  ['copper_alloy', 'Copper Alloy', '구리 합금', 34, 5, 10, '#d78d5f', 12, 350, 1.0],
  ['quartz_shard', 'Quartz Shard', '석영 조각', 48, 3, 9, '#9ae6db', 18, 420, 1.3],
  ['sunken_crate', 'Sunken Crate', '침몰 화물상자', 68, 10, 15, '#c5a064', 24, 520, 1.8],
  ['thermal_core', 'Thermal Core', '열수 코어', 110, 8, 13, '#ff9049', 350, 750, 2.0],
  ['titanium_scrap', 'Titanium Scrap', '티타늄 합금 파편', 92, 12, 14, '#acc0dc', 350, 1100, 1.9],
  ['abyssal_crystal', 'Abyssal Crystal', '심연 수정', 160, 7, 13, '#68d7ff', 750, 1510, 2.4],
  ['abyssal_heart', 'Abyssal Heart', '심연의 심장', 260, 11, 16, '#cf91ff', 1200, 1630, 3.0],
].map(([id, name, zhName, value, mass, radius, color, minDepth, maxDepth, mineTime]) =>
  ({ id, name, zhName, value, mass, radius, color, minDepth, maxDepth, mineTime }));

export const CHOIR_HEART_DEF = {
  id: 'choir_heart', kind: 'choir_heart', name: 'Abyssal Choir Heart', zhName: '심연 성가 코어',
  value: 900, mass: 14, radius: 20, color: '#ffdf7a', mineTime: 4, minDepth: 1480, maxDepth: 1620,
};

export const BOUNTY_DEFS = [
  ['first_haul', 'First Haul', '첫 인양', '가치 100 CR 이상의 화물을 가지고 귀환하세요.', 'Extract with cargo worth at least 100 CR.', 90],
  ['thermal_diver', 'Thermal Diver', '열수 잠항', '420m 수심에 도달한 뒤 귀환하세요.', 'Reach 420 m and extract.', 160],
  ['vault_breacher', 'Vault Breacher', '격벽 파괴자', '밀폐 금고문을 하나 이상 절단하고 귀환하세요.', 'Breach a sealed vault and extract.', 180],
  ['ghost_pilot', 'Ghost Pilot', '정숙의 유령', '300m에 도달한 뒤, 생물 경보를 한 번도 울리지 않고 귀환하세요.', 'Reach 300 m and extract without triggering a creature alert.', 220],
  ['relic_hunter', 'Relic Hunter', '심해 유물 탐색', '유물을 하나 이상 가지고 귀환하세요.', 'Extract with a relic.', 240],
  ['abyssal_choir', 'Choir Master', '성가의 대관', '심연 성가 코어를 가지고 귀환하세요.', 'Extract with the Abyssal Choir Heart.', 600],
].map(([id, name, zhName, descZh, descEn, reward]) => ({ id, name, zhName, descZh, descEn, reward }));

export function evaluateBounties(summary) {
  if (summary?.outcome !== 'EXTRACTED') return [];
  const earned = [];
  if (summary.creditsEarned >= 100) earned.push('first_haul');
  if (summary.maxDepth >= 420) earned.push('thermal_diver');
  if (summary.vaultsBreached >= 1) earned.push('vault_breacher');
  if (summary.maxDepth >= 300 && summary.alertsTriggered === 0) earned.push('ghost_pilot');
  if (summary.relicsFound?.length >= 1) earned.push('relic_hunter');
  if (summary.choirHeartExtracted === true) earned.push('abyssal_choir');
  return earned;
}

export const RELIC_DEFS = [
  ['brass_astrolabe', 'Brass Astrolabe', '황동 아스트롤라베', 240, 5, 350, 640, '#e4b760', 147],
  ['pressure_chronometer', 'Pressure Chronometer', '내압 크로노미터', 370, 4, 750, 1120, '#88d7d0', 196],
  ['leviathan_fang', 'Leviathan Fang', '레비아탄의 송곳니', 500, 9, 1200, 1560, '#d5d2b1', 110],
  ['singularity_pearl', 'Singularity Pearl', '특이점 진주', 560, 3, 1290, 1615, '#ba9fff', 294],
  ['thermal_heart', 'Thermal Heart', '열수의 심장', 320, 8, 420, 740, '#ff9258', 165],
  ['abyssal_bell', 'Abyssal Bell', '심연의 종', 640, 12, 1440, 1620, '#eacc79', 82],
].map(([id, name, zhName, value, mass, minDepth, maxDepth, color, harmonicFreq], atlasIndex) =>
  ({ id, name, zhName, value, mass, minDepth, maxDepth, color, harmonicFreq, atlasIndex, asset: 'assets/relics-atlas.jpg' }));

function species(id, minDepth, maxDepth, radius, speed, attackSpeed, damage, hearingThreshold, sensoryRange) {
  return { id, minDepth, maxDepth, radius, speed, attackSpeed, damage, hearingThreshold, sensoryRange };
}
export const CREATURE_TYPES = {
  JELLY: species('JELLY', 35, 1520, 9, 12, 23, 0, 0, 110),
  STALKER: species('STALKER', 65, 1180, 17, 34, 190, 12, 33, 500),
  EEL_SWARM: species('EEL_SWARM', 360, 1180, 12, 46, 160, 0, 42, 420),
  LEVIATHAN: species('LEVIATHAN', 765, 1610, 37, 42, 205, 32, 40, 1050),
  MIMIC: species('MIMIC', 755, 1620, 15, 24, 210, 14, 0, 95),
};

// FNV-1a permits reproducible named expeditions as well as numeric mulberry32 seeds.
export function createRng(seed = 0) {
  let state = seed >>> 0;
  if (typeof seed === 'string') {
    state = 2166136261;
    for (let i = 0; i < seed.length; i++) state = Math.imul(state ^ seed.charCodeAt(i), 16777619);
  }
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let n = Math.imul(state ^ (state >>> 15), state | 1);
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61);
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}
