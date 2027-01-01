export type IgrisModeId = 'aggressive' | 'defensive' | 'passive';

export interface WeaponCapability {
  id: 'blood_red_greatsword' | 'shadow_marshal_greatsword';
  name: string;
  phase: 1 | 2;
  icon: string;
  tooltip: string;
  type: string;
  armorNegation: number;
  impact: number;
  maxStrikes: number;
  speedBonus: number;
  damageBonus: number;
  accent: string;
}

export interface AttackSpec {
  id:
    | 'SWEEP_SLASH'
    | 'OVERHEAD_SLAM'
    | 'DASH_SLASH'
    | 'COMBO_BLITZ'
    | 'TELEPORT_STRIKE'
    | 'PHASE_TRANSITION'
    | 'ARISE_SUMMON';
  name: string;
  phase: 'Both' | 'Phase 1' | 'Phase 2';
  damage: string;
  knockback: number;
  wallSlamBonus: number;
  range: number;
  description: string;
}

export interface AdvancementSpec {
  id: 'root' | 'into_the_shadows' | 'blood_red_conqueror' | 'arise';
  parent?: string;
  title: string;
  description: string;
  frame: 'task' | 'challenge' | 'goal';
  icon: string;
  trigger: string;
}

export interface RecipeSpec {
  id: string;
  name: string;
  resultIcon: string;
  resultCount: number;
  category: string;
  ingredients: { label: string; source: string; color: string }[];
  note: string;
}

export const MOD_META = {
  modId: 'igris_citadel',
  displayName: 'Igris: The Blood-Red Citadel',
  version: '1.0.0-halved-v2',
  authors: 'ShadowMonarch',
  license: 'MIT',
  minecraft: '1.21.1',
  neoforge: '21.1.268+',
  dependencies: [
    { name: 'NeoForge', range: '[21.1.268,)', required: true },
    { name: 'Minecraft', range: '[1.21.1,1.22)', required: true },
    { name: "L_Ender's Cataclysm", range: '[2.0,)', required: true },
    { name: 'Epic Fight', range: '[21.0,)', required: false },
  ],
  dimension: {
    id: 'igris_citadel:igris_citadel',
    biome: 'igris_citadel:blood_red_citadel',
    skyColor: '#1e0934',
    fogColor: '#1c0b30',
    waterColor: '#2c0b4a',
    waterFogColor: '#140523',
    ambientLight: 0.12,
    fixedTime: 18000,
    minY: -64,
    height: 384,
    particle: 'minecraft:reverse_portal (0.012)',
    moodSound: 'minecraft:ambient.soul_sand_valley.mood',
  },
};

export const WEAPONS: WeaponCapability[] = [
  {
    id: 'blood_red_greatsword',
    name: 'Blood-Red Greatsword',
    phase: 1,
    icon: '/assets/item/blood_red_greatsword.png',
    tooltip: 'Forged in crimson blood at the Blood-Red Citadel.',
    type: 'epicfight:greatsword',
    armorNegation: 25.0,
    impact: 4.2,
    maxStrikes: 5,
    speedBonus: -0.15,
    damageBonus: 4.0,
    accent: '#dc2626',
  },
  {
    id: 'shadow_marshal_greatsword',
    name: "Shadow Marshal's Greatsword",
    phase: 2,
    icon: '/assets/item/shadow_marshal_greatsword.png',
    tooltip: 'Infused with the cold shadow lightning of the Marshal.',
    type: 'epicfight:greatsword',
    armorNegation: 35.0,
    impact: 4.8,
    maxStrikes: 7,
    speedBonus: 0.15,
    damageBonus: 5.0,
    accent: '#a855f7',
  },
];

export const IGRIS_ARTWORK = {
  phase1: '/assets/aistudio/Gemini_Generated_Image_339104ea4c567660_66a6d1c4.jpeg',
  phase2: '/assets/aistudio/Gemini_Generated_Image_fefd7116cd43b2c7_04dd28fd.jpeg',
  castle: '/assets/aistudio/Gemini_Generated_Image_1e93af574c9bf046_7fbf4064.jpeg',
};

export interface SecretDoorSpec {
  id: 'west_crypt' | 'east_armory' | 'north_vault';
  name: string;
  wall: 'West' | 'East' | 'North';
  trigger: string;
  arenaSpawn: { x: number; y: number };
  description: string;
  accent: string;
}

export const SECRET_DOORS: SecretDoorSpec[] = [
  {
    id: 'west_crypt',
    name: 'West Crypt Passage',
    wall: 'West',
    trigger: 'Loose Deepslate Switch behind the Left Knight Statue',
    arenaSpawn: { x: 108, y: 310 },
    description: 'Slides open a damp deepslate archway straight onto the west flank of the widened courtyard.',
    accent: '#ef4444',
  },
  {
    id: 'east_armory',
    name: 'East Gargoyle Vault',
    wall: 'East',
    trigger: 'Flickering Violet Torch Lever in the Armory Alcove',
    arenaSpawn: { x: 1172, y: 310 },
    description: 'Hidden behind weapon racks and armor stands, granting stealth access behind Igris.',
    accent: '#a855f7',
  },
  {
    id: 'north_vault',
    name: 'North Banner Tunnel',
    wall: 'North',
    trigger: 'Cracked Redstone Seam under the Soul-Fire Portcullis',
    arenaSpawn: { x: 640, y: 112 },
    description: 'Drops beneath the main iron-bars gatehouse directly onto the royal crimson carpet.',
    accent: '#38bdf8',
  },
];

export const CASTLE_DETAILS = [
  {
    title: 'Giant Greatsword Keep',
    detail: 'Central gothic spire crowned by a colossal crimson-and-violet glowing greatsword beacon piercing the storm.',
  },
  {
    title: 'Soul-Fire Gatehouse Bridge',
    detail: 'Long stone approach lined with soul lanterns, crimson carpets, crying obsidian mist, and twin knight statues.',
  },
  {
    title: 'Expanded Training Courtyard',
    detail: 'Armor stands, weapon racks, campfires, violet wall sconces, and dark deepslate crenellations along the ramparts.',
  },
  {
    title: 'Twin Flank Watchtowers',
    detail: 'Multi-tiered stone towers flying split crimson/violet pennants and vertical knight-helm heraldry banners.',
  },
  {
    title: 'Gargoyle & Buttress Spires',
    detail: 'Carved stone gargoyles, iron-bars portcullis arches, nether-brick trims, and crying obsidian floor inlays.',
  },
  {
    title: '3 Hidden Secret Passages',
    detail: 'Concealed deepslate piston doors built into the West Crypt, East Armory, and North Portcullis walls.',
  },
];

export const BOSS_STATS = {
  heightBlocks: 3.0, // Upgraded from default height to towering 3 blocks tall
  arenaWidth: 1280,
  arenaHeight: 620,
  maxHealth: 2000, // Halved-v2 balanced from 4000
  originalMaxHealth: 4000,
  phase2Threshold: 0.4, // 40% HP = 800
  phase2ThresholdHp: 800,
  baseArmor: 7.0, // Halved by IgrisHalf
  baseToughness: 4.0,
  phase1HardDamage: 30.0,
  phase1HalvedDamage: 15.0,
  phase2HardDamage: 14.0,
  soldierRespawnTicks: 2400, // 2 minutes
  soldierRespawnSeconds: 120,
  maxPlayersScaled: 10,
  armorBreachModifier: -0.5, // -50% armor & toughness
  pearlSealMessage: "The Citadel's shadows seal your Ender Pearl.",
};

export const ATTACKS: AttackSpec[] = [
  {
    id: 'SWEEP_SLASH',
    name: 'Sweep Arc',
    phase: 'Both',
    damage: '15.0 / 14.0',
    knockback: 1.4,
    wallSlamBonus: 8,
    range: 115,
    description: 'Wide horizontal greatsword cleave hitting multiple targets in front.',
  },
  {
    id: 'OVERHEAD_SLAM',
    name: 'Overhead Slam',
    phase: 'Both',
    damage: '21.0',
    knockback: 2.0,
    wallSlamBonus: 14,
    range: 145,
    description: 'Shatters the courtyard stone with a shockwave ring and heavy launch.',
  },
  {
    id: 'DASH_SLASH',
    name: 'Dash Slash',
    phase: 'Both',
    damage: '18.0',
    knockback: 1.8,
    wallSlamBonus: 12,
    range: 200,
    description: 'Explosive lunge across the arena slashing everything in the corridor.',
  },
  {
    id: 'TELEPORT_STRIKE',
    name: 'Teleport Ambush',
    phase: 'Both',
    damage: '19.5',
    knockback: 1.6,
    wallSlamBonus: 10,
    range: 260,
    description: 'Blinks directly behind the target and delivers an instant backstab arc.',
  },
  {
    id: 'COMBO_BLITZ',
    name: '3-Hit Combo Blitz',
    phase: 'Phase 2',
    damage: '14.0 × 3',
    knockback: 2.3,
    wallSlamBonus: 18,
    range: 130,
    description: 'Shadow Marshal signature flurry inflicting Armor Breach & Suppression.',
  },
  {
    id: 'ARISE_SUMMON',
    name: 'Arise: Shadow Squad',
    phase: 'Both',
    damage: 'Summon',
    knockback: 0.9,
    wallSlamBonus: 0,
    range: 220,
    description: 'Raises Shadow Knight minions; killing all starts a 2-minute respawn timer.',
  },
  {
    id: 'PHASE_TRANSITION',
    name: 'Marshal Awakening',
    phase: 'Phase 2',
    damage: 'Shockwave',
    knockback: 2.6,
    wallSlamBonus: 16,
    range: 300,
    description: 'At 40% HP (800), armor turns matte black & violet as lightning strikes.',
  },
];

export const ADVANCEMENTS: AdvancementSpec[] = [
  {
    id: 'root',
    title: 'The Blood-Red Citadel',
    description: 'A shadow throne awaits beyond the Ancient City.',
    frame: 'task',
    icon: '/assets/item/abyssal_igniter.png',
    trigger: 'Tick',
  },
  {
    id: 'into_the_shadows',
    parent: 'root',
    title: 'Into the Shadows',
    description: 'Enter the Blood-Red Citadel dimension.',
    frame: 'task',
    icon: '/assets/block/citadel_portal.png',
    trigger: 'Ignite & Enter Portal',
  },
  {
    id: 'blood_red_conqueror',
    parent: 'into_the_shadows',
    title: 'Blood-Red Conqueror',
    description: 'Defeat Igris, Commander of the Blood-Red Throne.',
    frame: 'challenge',
    icon: '/assets/item/blood_red_greatsword.png',
    trigger: 'Defeat Wild Igris',
  },
  {
    id: 'arise',
    parent: 'blood_red_conqueror',
    title: 'Arise',
    description: 'Use a Phase 1 or Phase 2 Igris Spawn Egg to summon your shadow knight.',
    frame: 'goal',
    icon: '/assets/item/igris_phase2_spawn_egg.png',
    trigger: 'Use Spawn Egg',
  },
];

export const RECIPES: RecipeSpec[] = [
  {
    id: 'abyssal_igniter',
    name: 'Abyssal Igniter',
    resultIcon: '/assets/item/abyssal_igniter.png',
    resultCount: 1,
    category: 'Equipment · Shapeless',
    ingredients: [
      { label: '1× Netherite Block', source: 'minecraft:netherite_block', color: '#4b4453' },
      { label: '1× Ignitium Ingot', source: 'cataclysm:ignitium_ingot', color: '#f97316' },
    ],
    note: 'Defeat Ignis in the Burning Arena to obtain Ignitium Ingots. Use on an intact Ancient City Reinforced Deepslate frame to awaken the Citadel portal.',
  },
  {
    id: 'chronicle_book',
    name: 'Chronicle of the Shadow Commander',
    resultIcon: '/assets/item/chronicle_book.png',
    resultCount: 1,
    category: 'Misc · Shapeless',
    ingredients: [
      { label: '1× Book', source: 'minecraft:book', color: '#92400e' },
      { label: '1× Redstone Dust', source: 'minecraft:redstone', color: '#dc2626' },
      { label: '1× Obsidian', source: 'minecraft:obsidian', color: '#581c87' },
    ],
    note: 'Right-click to read the Blood-Red Citadel guide & /igris commands.',
  },
];

export const STATUS_EFFECTS = [
  {
    id: 'armor_breach',
    name: 'Armor Breach',
    icon: '/assets/mob_effect/armor_breach.png',
    color: '#ef4444',
    modifier: '-50% Armor & Armor Toughness (ADD_MULTIPLIED_TOTAL)',
    description: 'Applied on Phase 2 hits, shredding defensive gear.',
  },
  {
    id: 'suppression',
    name: "Commander's Suppression",
    icon: '/assets/mob_effect/suppression.png',
    color: '#a855f7',
    modifier: 'Strips & Blocks Beneficial Buffs (DO_NOT_APPLY)',
    description: 'Removes active positive effects and prevents new buffs while active.',
  },
];

export const COMMAND_HELP = [
  {
    cmd: '/igris attack <entity|player>',
    desc: 'Orders Igris to hunt mobs or players.',
    examples: ['/igris attack warden', '/igris attack wither', '/igris attack Steve'],
  },
  {
    cmd: '/igris follow',
    desc: 'Follows & teleports to you.',
    examples: ['/igris follow'],
  },
  {
    cmd: '/igris stay',
    desc: 'Holds & guards the current spot.',
    examples: ['/igris stay'],
  },
  {
    cmd: '/igris mode <aggressive|defensive|passive>',
    desc: 'Changes combat behavior mode (saved as default if no summon nearby).',
    examples: ['/igris mode aggressive', '/igris mode defensive', '/igris mode passive'],
  },
];
