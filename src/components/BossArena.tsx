import React, { useEffect, useRef, useState } from 'react';
import { DoorOpen, FastForward, Play, RotateCcw, ShieldAlert, Swords } from 'lucide-react';
import {
  BOSS_STATS,
  IGRIS_ARTWORK,
  SECRET_DOORS,
  WEAPONS,
  type SecretDoorSpec,
  type WeaponCapability,
} from '../data/modData';

interface BossArenaProps {
  equippedWeaponId: 'blood_red_greatsword' | 'shadow_marshal_greatsword';
  onEquipWeapon: (id: 'blood_red_greatsword' | 'shadow_marshal_greatsword') => void;
  onDefeatBoss: () => void;
  onOpenCommands: () => void;
  initialDoor?: SecretDoorSpec | null;
  discoveredDoors: Record<string, boolean>;
  onDiscoverDoor: (doorId: SecretDoorSpec['id']) => void;
}

interface Minion {
  id: number;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  hitFlash: number;
}

interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  maxR: number;
  color: string;
  life: number;
}

interface SlashArc {
  x: number;
  y: number;
  angle: number;
  radius: number;
  color: string;
  life: number;
}

const ARENA_W = BOSS_STATS.arenaWidth; // 1280
const ARENA_H = BOSS_STATS.arenaHeight; // 620
const WALL_PAD = 48;

// Secret door positions inside the widened arena walls
const DOOR_ZONES = [
  { id: 'west_crypt' as const, x: WALL_PAD, y: ARENA_H / 2, w: 18, h: 94, label: 'West Crypt', color: '#ef4444' },
  { id: 'east_armory' as const, x: ARENA_W - WALL_PAD, y: ARENA_H / 2, w: 18, h: 94, label: 'East Armory', color: '#a855f7' },
  { id: 'north_vault' as const, x: ARENA_W / 2, y: WALL_PAD, w: 112, h: 18, label: 'North Vault', color: '#38bdf8' },
];

function drawIgris3Blocks(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  phase: 1 | 2,
  hitFlash: boolean,
  time: number,
  facing: number
) {
  ctx.save();
  ctx.translate(x, y);

  // Ground shadow footprint under the towering 3-block boss
  ctx.fillStyle = phase === 2 ? 'rgba(126,34,206,0.34)' : 'rgba(185,28,28,0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 12, 42, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  const sway = Math.sin(time * 4.2) * 3.5;
  const flip = facing < 0 ? -1 : 1;

  // Aura glow ring
  const grad = ctx.createRadialGradient(0, -48, 10, 0, -48, 84);
  if (phase === 2) {
    grad.addColorStop(0, 'rgba(168,85,247,0.32)');
    grad.addColorStop(1, 'rgba(168,85,247,0)');
  } else {
    grad.addColorStop(0, 'rgba(220,38,38,0.26)');
    grad.addColorStop(1, 'rgba(220,38,38,0)');
  }
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, -48, 84, 0, Math.PI * 2);
  ctx.fill();

  // Tattered flowing cape (matching both attached images)
  ctx.save();
  ctx.scale(flip, 1);
  ctx.fillStyle = hitFlash ? '#ffffff' : phase === 2 ? '#140822' : '#2d0c18';
  ctx.beginPath();
  ctx.moveTo(-18, -74);
  ctx.lineTo(-42 - sway, -8);
  ctx.lineTo(-30 - sway * 0.7, 6);
  ctx.lineTo(-18, -6);
  ctx.lineTo(-6, 8);
  ctx.lineTo(12, -8);
  ctx.lineTo(14, -74);
  ctx.closePath();
  ctx.fill();

  // Rising dark smoke / violet shadow flames in Phase 2
  for (let i = 0; i < (phase === 2 ? 7 : 3); i++) {
    const px = -24 + i * 9 + Math.sin(time * 5 + i) * 5;
    const py = -80 - ((time * 38 + i * 19) % 44);
    ctx.fillStyle =
      phase === 2 ? 'rgba(168,85,247,0.48)' : 'rgba(20,10,16,0.45)';
    ctx.fillRect(px, py, 6, 8);
  }

  // Greaves & boots (lower block)
  const armorDark = hitFlash ? '#ffffff' : phase === 2 ? '#1e1928' : '#3f0e16';
  const armorMid = hitFlash ? '#ffffff' : phase === 2 ? '#342c44' : '#7f1d1d';
  const armorEdge = hitFlash ? '#ffffff' : phase === 2 ? '#a855f7' : '#dc2626';

  ctx.fillStyle = armorDark;
  ctx.fillRect(-17, -26, 13, 34);
  ctx.fillRect(4, -26, 13, 34);
  // Knee guards
  ctx.fillStyle = armorEdge;
  ctx.fillRect(-16, -18, 11, 6);
  ctx.fillRect(5, -18, 11, 6);

  // Tassets & chestplate (middle block — imposing broad shoulders)
  ctx.fillStyle = armorDark;
  ctx.fillRect(-22, -62, 44, 38);
  ctx.fillStyle = armorMid;
  ctx.fillRect(-19, -58, 38, 22);
  ctx.strokeStyle = armorEdge;
  ctx.lineWidth = 2;
  ctx.strokeRect(-19, -58, 38, 22);

  // Diamond waist gem
  ctx.fillStyle = phase === 2 ? '#c084fc' : '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(5, -28);
  ctx.lineTo(0, -22);
  ctx.lineTo(-5, -28);
  ctx.closePath();
  ctx.fill();

  // Layered Pauldrons (massive shoulder plates)
  ctx.fillStyle = armorMid;
  ctx.fillRect(-33, -76, 16, 20);
  ctx.fillRect(17, -76, 16, 20);
  ctx.strokeStyle = armorEdge;
  ctx.strokeRect(-33, -76, 16, 20);
  ctx.strokeRect(17, -76, 16, 20);

  // Arms
  ctx.fillStyle = armorDark;
  ctx.fillRect(-31, -56, 11, 28);
  ctx.fillRect(20, -56, 11, 28);

  // Massive Greatsword held on right side (matching Phase 1 crimson & Phase 2 violet blades)
  ctx.save();
  ctx.translate(29, -46);
  ctx.rotate(0.22 + Math.sin(time * 3) * 0.04);
  // Blade
  ctx.fillStyle = phase === 2 ? '#2e1a47' : '#2b1820';
  ctx.fillRect(-6, -54, 12, 92);
  ctx.strokeStyle = phase === 2 ? '#c084fc' : '#f87171';
  ctx.lineWidth = 1.8;
  ctx.strokeRect(-6, -54, 12, 92);
  // Core glowing rune strip
  ctx.fillStyle = phase === 2 ? '#a855f7' : '#ef4444';
  ctx.fillRect(-2, -46, 4, 72);
  // Crossguard
  ctx.fillStyle = phase === 2 ? '#4c1d95' : '#572027';
  ctx.fillRect(-16, 28, 32, 7);
  ctx.fillStyle = phase === 2 ? '#e9d5ff' : '#fca5a5';
  ctx.fillRect(-3, 28, 6, 7);
  // Hilt & pommel
  ctx.fillStyle = '#1f1722';
  ctx.fillRect(-3, 35, 6, 18);
  ctx.restore();

  // Flowing 3rd-block Horned Helmet + Plume (top block!)
  // Plume waving behind helmet
  ctx.strokeStyle = phase === 2 ? '#8b1e4d' : '#b91c1c';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -100);
  ctx.quadraticCurveTo(-18, -118 + sway, -36 - sway, -96);
  ctx.quadraticCurveTo(-48 - sway, -82, -52 - sway, -64);
  ctx.stroke();
  ctx.strokeStyle = phase === 2 ? '#be185d' : '#ef4444';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -100);
  ctx.quadraticCurveTo(-18, -118 + sway, -36 - sway, -96);
  ctx.stroke();

  // Helmet crown & horns
  ctx.fillStyle = armorDark;
  ctx.fillRect(-15, -100, 30, 32);
  ctx.fillStyle = armorMid;
  ctx.fillRect(-12, -96, 24, 24);
  // Side crest horns
  ctx.fillStyle = armorEdge;
  ctx.beginPath();
  ctx.moveTo(-15, -88);
  ctx.lineTo(-22, -108);
  ctx.lineTo(-8, -98);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(15, -88);
  ctx.lineTo(22, -108);
  ctx.lineTo(8, -98);
  ctx.closePath();
  ctx.fill();

  // T-visor slit
  ctx.fillStyle = '#07030a';
  ctx.fillRect(-10, -86, 20, 6);
  ctx.fillRect(-2, -86, 4, 16);

  // Glowing ice-blue / lavender eyes (EXACT match to both pictures!)
  ctx.fillStyle = phase === 2 ? '#dbeafe' : '#e0f2fe';
  ctx.shadowColor = phase === 2 ? '#a855f7' : '#93c5fd';
  ctx.shadowBlur = 10;
  ctx.fillRect(-9, -85, 6, 4);
  ctx.fillRect(3, -85, 6, 4);
  ctx.shadowBlur = 0;

  ctx.restore();

  // Subtle 3b height badge floating cleanly above boss when hovering/fighting
  ctx.font = 'bold 10px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = phase === 2 ? 'rgba(233,213,255,0.75)' : 'rgba(254,202,202,0.75)';
  ctx.fillText('3 BLOCKS TALL', 0, -124);

  ctx.restore();
}

export const BossArena: React.FC<BossArenaProps> = ({
  equippedWeaponId,
  onEquipWeapon,
  onDefeatBoss,
  onOpenCommands,
  initialDoor,
  discoveredDoors,
  onDiscoverDoor,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const weapon: WeaponCapability =
    WEAPONS.find((w) => w.id === equippedWeaponId) ?? WEAPONS[0];

  const [hud, setHud] = useState({
    running: true,
    bossHp: BOSS_STATS.maxHealth,
    phase: 1 as 1 | 2,
    playerHp: 100,
    maxPlayerHp: 100,
    activeMinions: 3,
    respawnSeconds: 0,
    armorBreachSec: 0,
    suppressionSec: 0,
    buffActive: true,
    currentAttack: 'STANCE',
    statusMsg: 'WASD to move · Click / Space to strike · Shift to dash · E near secret walls',
    victory: false,
    defeat: false,
    wallSlams: 0,
    nearDoor: null as string | null,
  });

  const weaponRef = useRef(weapon);
  weaponRef.current = weapon;
  const onDefeatBossRef = useRef(onDefeatBoss);
  onDefeatBossRef.current = onDefeatBoss;
  const onDiscoverDoorRef = useRef(onDiscoverDoor);
  onDiscoverDoorRef.current = onDiscoverDoor;
  const discoveredRef = useRef(discoveredDoors);
  discoveredRef.current = discoveredDoors;

  const simRef = useRef({
    running: true,
    time: 0,
    keys: new Set<string>(),
    mouseX: ARENA_W * 0.65,
    mouseY: ARENA_H * 0.5,
    player: {
      x: 240,
      y: ARENA_H / 2,
      vx: 0,
      vy: 0,
      hp: 100,
      maxHp: 100,
      dashCd: 0,
      atkCd: 0,
      hitFlash: 0,
      angle: 0,
    },
    boss: {
      x: 920,
      y: ARENA_H / 2 + 20,
      vx: 0,
      vy: 0,
      hp: BOSS_STATS.maxHealth,
      phase: 1 as 1 | 2,
      atkTimer: 1.4,
      atkName: 'STANCE',
      hitFlash: 0,
      facing: -1,
    },
    minions: [] as Minion[],
    nextMinionId: 1,
    respawnTimer: 0,
    armorBreach: 0,
    suppression: 0,
    buffActive: true,
    shake: 0,
    lightningFlash: 0,
    victory: false,
    defeat: false,
    wallSlams: 0,
    nearDoor: null as string | null,
    statusMsg: 'WASD to move · Click / Space to strike · Shift to dash · E near secret walls',
    texts: [] as FloatingText[],
    waves: [] as Shockwave[],
    slashes: [] as SlashArc[],
    particles: Array.from({ length: 44 }, () => ({
      x: Math.random() * ARENA_W,
      y: Math.random() * ARENA_H,
      vy: -10 - Math.random() * 18,
      r: 1.5 + Math.random() * 2.5,
      a: 0.25 + Math.random() * 0.5,
    })),
  });

  const spawnSquad = () => {
    const s = simRef.current;
    s.minions = [
      { id: s.nextMinionId++, x: 820, y: 170, hp: 120, maxHp: 120, hitFlash: 0 },
      { id: s.nextMinionId++, x: 1040, y: ARENA_H / 2, hp: 120, maxHp: 120, hitFlash: 0 },
      { id: s.nextMinionId++, x: 820, y: ARENA_H - 150, hp: 120, maxHp: 120, hitFlash: 0 },
    ];
    s.respawnTimer = 0;
  };

  const resetArena = (startPhase: 1 | 2 = 1, entryDoor?: SecretDoorSpec | null) => {
    const s = simRef.current;
    s.running = true;
    s.victory = false;
    s.defeat = false;
    s.wallSlams = 0;
    const spawn = entryDoor ? entryDoor.arenaSpawn : { x: 240, y: ARENA_H / 2 };
    s.player = {
      x: spawn.x,
      y: spawn.y,
      vx: 0,
      vy: 0,
      hp: 100,
      maxHp: 100,
      dashCd: 0,
      atkCd: 0,
      hitFlash: 0,
      angle: 0,
    };
    s.boss = {
      x: 920,
      y: ARENA_H / 2 + 20,
      vx: 0,
      vy: 0,
      hp: startPhase === 2 ? BOSS_STATS.phase2ThresholdHp : BOSS_STATS.maxHealth,
      phase: startPhase,
      atkTimer: 1.25,
      atkName: startPhase === 2 ? 'COMBO_BLITZ' : 'STANCE',
      hitFlash: 0,
      facing: -1,
    };
    s.armorBreach = 0;
    s.suppression = 0;
    s.buffActive = true;
    s.texts = [];
    s.waves = [];
    s.slashes = [];
    s.lightningFlash = startPhase === 2 ? 0.9 : 0;
    if (entryDoor) {
      s.waves.push({ x: spawn.x, y: spawn.y, r: 10, maxR: 120, color: entryDoor.accent, life: 0.6 });
      s.statusMsg = `Entered widened arena via secret door: ${entryDoor.name}!`;
    } else {
      s.statusMsg =
        startPhase === 2
          ? 'Phase 2 Awakened: Igris, Shadow Marshal (3 Blocks Tall)! Armor Breach & Suppression active.'
          : 'WASD to move · Click / Space to strike · Shift to dash · E near secret walls';
    }
    spawnSquad();
  };

  useEffect(() => {
    if (initialDoor) {
      resetArena(1, initialDoor);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialDoor?.id]);

  const applyPlayerDamageToBoss = (dmg: number, sx: number, sy: number, labelColor: string) => {
    const s = simRef.current;
    if (s.victory || s.boss.hp <= 0) return;
    s.boss.hp = Math.max(0, s.boss.hp - dmg);
    s.boss.hitFlash = 0.14;
    s.texts.push({ x: sx, y: sy - 92, vy: -42, text: `-${Math.round(dmg)}`, color: labelColor, life: 0.75 });

    if (s.boss.phase === 1 && s.boss.hp > 0 && s.boss.hp <= BOSS_STATS.phase2ThresholdHp) {
      s.boss.phase = 2;
      s.boss.atkName = 'PHASE_TRANSITION';
      s.lightningFlash = 1.0;
      s.shake = 16;
      s.statusMsg = 'AWAKENING! Igris transforms into the 3-block-tall Shadow Marshal (40% HP)!';
      s.waves.push({ x: s.boss.x, y: s.boss.y - 24, r: 14, maxR: 340, color: '#a855f7', life: 0.8 });
      const dx = s.player.x - s.boss.x;
      const dy = s.player.y - s.boss.y;
      const len = Math.hypot(dx, dy) || 1;
      s.player.vx += (dx / len) * 560;
      s.player.vy += (dy / len) * 560;
      s.texts.push({
        x: s.boss.x,
        y: s.boss.y - 135,
        vy: -20,
        text: 'SHADOW MARSHAL!',
        color: '#c084fc',
        life: 1.4,
      });
    }

    if (s.boss.hp <= 0 && !s.victory) {
      s.victory = true;
      s.running = false;
      s.statusMsg = 'VICTORY! Dropped Phase 1 & Phase 2 Igris Spawn Eggs.';
      s.waves.push({ x: s.boss.x, y: s.boss.y - 24, r: 12, maxR: 300, color: '#fbbf24', life: 0.8 });
      onDefeatBossRef.current();
    }
  };

  const playerStrike = () => {
    const s = simRef.current;
    if (!s.running || s.victory || s.defeat || s.player.atkCd > 0) return;
    const w = weaponRef.current;
    s.player.atkCd = Math.max(0.22, 0.36 - w.speedBonus * 0.45);
    const angle = Math.atan2(s.mouseY - s.player.y, s.mouseX - s.player.x);
    s.player.angle = angle;
    const reach = 128;
    s.slashes.push({ x: s.player.x, y: s.player.y, angle, radius: reach, color: w.accent, life: 0.2 });

    const armorFactor = 1 - (BOSS_STATS.baseArmor / 25) * (1 - w.armorNegation / 100);
    const baseDmg = (50 + w.damageBonus * 9) * (0.9 + Math.random() * 0.2);
    const effectiveBossDmg = baseDmg * armorFactor;

    let hits = 0;
    if (Math.hypot(s.boss.x - s.player.x, s.boss.y - 28 - s.player.y) <= reach + 42 && hits < w.maxStrikes) {
      hits++;
      applyPlayerDamageToBoss(effectiveBossDmg, s.boss.x, s.boss.y, w.phase === 2 ? '#c084fc' : '#fca5a5');
    }

    for (const m of s.minions) {
      if (hits >= w.maxStrikes) break;
      if (Math.hypot(m.x - s.player.x, m.y - s.player.y) <= reach + 18) {
        hits++;
        m.hp -= 65 + w.damageBonus * 6;
        m.hitFlash = 0.14;
        s.texts.push({ x: m.x, y: m.y - 34, vy: -35, text: `-${Math.round(65 + w.damageBonus * 6)}`, color: '#e9d5ff', life: 0.5 });
      }
    }

    const before = s.minions.length;
    s.minions = s.minions.filter((m) => m.hp > 0);
    if (before > 0 && s.minions.length === 0 && s.respawnTimer === 0) {
      s.respawnTimer = BOSS_STATS.soldierRespawnSeconds;
      s.statusMsg = 'Shadow Knight Squad wiped! Respawn timer started (2:00 / 2400 ticks).';
    }
  };

  const activateDoor = (door: SecretDoorSpec) => {
    const s = simRef.current;
    onDiscoverDoorRef.current(door.id);
    s.player.x = door.arenaSpawn.x;
    s.player.y = door.arenaSpawn.y;
    s.waves.push({ x: door.arenaSpawn.x, y: door.arenaSpawn.y, r: 8, maxR: 110, color: door.accent, life: 0.55 });
    s.texts.push({
      x: door.arenaSpawn.x,
      y: door.arenaSpawn.y - 36,
      vy: -24,
      text: `SECRET DOOR: ${door.name.toUpperCase()}`,
      color: door.accent,
      life: 1.2,
    });
    s.statusMsg = `Opened ${door.name}! (${door.trigger})`;
  };

  const triggerEnderPearl = () => {
    const s = simRef.current;
    s.statusMsg = BOSS_STATS.pearlSealMessage;
    s.shake = 5;
    s.texts.push({
      x: s.player.x,
      y: s.player.y - 40,
      vy: -20,
      text: 'PEARL SEALED',
      color: '#a855f7',
      life: 1.0,
    });
  };

  const fastForwardSquadTimer = () => {
    const s = simRef.current;
    if (s.minions.length === 0) {
      spawnSquad();
      s.statusMsg = 'ARISE! Shadow Knight Squad reinforcements have respawned.';
      s.waves.push({ x: s.boss.x, y: s.boss.y, r: 10, maxR: 190, color: '#7e22ce', life: 0.5 });
    }
  };

  const damagePlayer = (rawDmg: number, kbMag: number, fromX: number, fromY: number, isPhase2Hit: boolean) => {
    const s = simRef.current;
    if (s.victory || s.defeat) return;
    const breachMult = s.armorBreach > 0 ? 1.35 : 1.0;
    const dmg = Math.max(1, Math.round(rawDmg * breachMult));
    s.player.hp = Math.max(0, s.player.hp - dmg);
    s.player.hitFlash = 0.2;
    s.shake = Math.max(s.shake, isPhase2Hit ? 10 : 6);

    const dx = s.player.x - fromX;
    const dy = s.player.y - fromY;
    const len = Math.hypot(dx, dy) || 1;
    s.player.vx += (dx / len) * kbMag;
    s.player.vy += (dy / len) * kbMag;

    s.texts.push({ x: s.player.x, y: s.player.y - 34, vy: -36, text: `-${dmg}`, color: '#ef4444', life: 0.75 });

    if (isPhase2Hit) {
      s.armorBreach = 8.0;
      s.suppression = 8.0;
      s.buffActive = false;
    }

    if (s.player.hp <= 0) {
      s.defeat = true;
      s.running = false;
      s.statusMsg = 'You fell before the Blood-Red Throne. Retry to challenge Igris again.';
    }
  };

  const executeBossAttack = () => {
    const s = simRef.current;
    if (s.victory || s.defeat) return;
    const p2 = s.boss.phase === 2;
    const pool = p2
      ? ['COMBO_BLITZ', 'TELEPORT_STRIKE', 'OVERHEAD_SLAM', 'DASH_SLASH']
      : ['SWEEP_SLASH', 'OVERHEAD_SLAM', 'DASH_SLASH', 'TELEPORT_STRIKE'];
    const atk = pool[Math.floor(Math.random() * pool.length)];
    s.boss.atkName = atk;

    const dx = s.player.x - s.boss.x;
    const dy = s.player.y - s.boss.y;
    const dist = Math.hypot(dx, dy) || 1;
    const angle = Math.atan2(dy, dx);

    if (atk === 'SWEEP_SLASH') {
      s.slashes.push({ x: s.boss.x, y: s.boss.y - 26, angle, radius: 145, color: p2 ? '#a855f7' : '#ef4444', life: 0.32 });
      if (dist < 155) damagePlayer(p2 ? 14 : 15, p2 ? 460 : 360, s.boss.x, s.boss.y, p2);
    } else if (atk === 'OVERHEAD_SLAM') {
      s.waves.push({ x: s.boss.x, y: s.boss.y, r: 14, maxR: 195, color: p2 ? '#9333ea' : '#dc2626', life: 0.58 });
      s.shake = 10;
      if (dist < 195) damagePlayer(21, 560, s.boss.x, s.boss.y, p2);
    } else if (atk === 'DASH_SLASH') {
      s.boss.vx += (dx / dist) * 620;
      s.boss.vy += (dy / dist) * 620;
      s.slashes.push({ x: s.boss.x, y: s.boss.y - 26, angle, radius: 120, color: p2 ? '#c084fc' : '#f87171', life: 0.35 });
      if (dist < 195) damagePlayer(18, 490, s.boss.x, s.boss.y, p2);
    } else if (atk === 'TELEPORT_STRIKE') {
      const behindX = Math.max(WALL_PAD + 40, Math.min(ARENA_W - WALL_PAD - 40, s.player.x - Math.cos(s.player.angle) * 76));
      const behindY = Math.max(WALL_PAD + 85, Math.min(ARENA_H - WALL_PAD - 30, s.player.y - Math.sin(s.player.angle) * 76));
      s.waves.push({ x: s.boss.x, y: s.boss.y, r: 8, maxR: 60, color: '#6b21a8', life: 0.3 });
      s.boss.x = behindX;
      s.boss.y = behindY;
      s.slashes.push({
        x: behindX,
        y: behindY - 26,
        angle: Math.atan2(s.player.y - behindY, s.player.x - behindX),
        radius: 125,
        color: p2 ? '#a855f7' : '#dc2626',
        life: 0.32,
      });
      damagePlayer(p2 ? 14 : 16, 420, behindX, behindY, p2);
    } else if (atk === 'COMBO_BLITZ') {
      s.lightningFlash = 0.42;
      s.slashes.push({ x: s.boss.x, y: s.boss.y - 26, angle, radius: 162, color: '#c084fc', life: 0.38 });
      s.waves.push({ x: s.boss.x, y: s.boss.y, r: 10, maxR: 160, color: '#7e22ce', life: 0.45 });
      if (dist < 170) damagePlayer(19, 620, s.boss.x, s.boss.y, true);
    }
  };

  useEffect(() => {
    if (!initialDoor) spawnSquad();
    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        if (document.activeElement?.tagName !== 'INPUT') e.preventDefault();
      }
      const k = e.key.toLowerCase();
      simRef.current.keys.add(k);
      if (k === ' ') playerStrike();
      if (k === 'p') triggerEnderPearl();
      if (k === 'e' && simRef.current.nearDoor) {
        const door = SECRET_DOORS.find((d) => d.id === simRef.current.nearDoor);
        if (door) activateDoor(door);
      }
      if (k === 'shift' && simRef.current.player.dashCd <= 0 && simRef.current.running) {
        const s = simRef.current;
        const dx = (s.keys.has('d') || s.keys.has('arrowright') ? 1 : 0) - (s.keys.has('a') || s.keys.has('arrowleft') ? 1 : 0);
        const dy = (s.keys.has('s') || s.keys.has('arrowdown') ? 1 : 0) - (s.keys.has('w') || s.keys.has('arrowup') ? 1 : 0);
        const len = Math.hypot(dx, dy) || 1;
        s.player.vx += (dx === 0 && dy === 0 ? Math.cos(s.player.angle) : dx / len) * 560;
        s.player.vy += (dx === 0 && dy === 0 ? Math.sin(s.player.angle) : dy / len) * 560;
        s.player.dashCd = 0.8;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => simRef.current.keys.delete(e.key.toLowerCase());
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let rafId = 0;
    let last = performance.now();
    let hudTimer = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = simRef.current;
      s.time += dt;

      if (s.running && !s.victory && !s.defeat) {
        const ax = (s.keys.has('d') || s.keys.has('arrowright') ? 1 : 0) - (s.keys.has('a') || s.keys.has('arrowleft') ? 1 : 0);
        const ay = (s.keys.has('s') || s.keys.has('arrowdown') ? 1 : 0) - (s.keys.has('w') || s.keys.has('arrowup') ? 1 : 0);
        const moveSpeed = 260;
        if (ax !== 0 || ay !== 0) {
          const len = Math.hypot(ax, ay);
          s.player.x += (ax / len) * moveSpeed * dt;
          s.player.y += (ay / len) * moveSpeed * dt;
        }
        s.player.x += s.player.vx * dt;
        s.player.y += s.player.vy * dt;
        s.player.vx *= Math.pow(0.015, dt);
        s.player.vy *= Math.pow(0.015, dt);
        s.player.dashCd = Math.max(0, s.player.dashCd - dt);
        s.player.atkCd = Math.max(0, s.player.atkCd - dt);
        s.player.hitFlash = Math.max(0, s.player.hitFlash - dt);

        // Wall Slam physics against widened castle walls
        const impactSpeed = Math.hypot(s.player.vx, s.player.vy);
        let slammed = false;
        if (s.player.x < WALL_PAD + 18) { s.player.x = WALL_PAD + 18; if (s.player.vx < -240) slammed = true; s.player.vx = 0; }
        if (s.player.x > ARENA_W - WALL_PAD - 18) { s.player.x = ARENA_W - WALL_PAD - 18; if (s.player.vx > 240) slammed = true; s.player.vx = 0; }
        if (s.player.y < WALL_PAD + 34) { s.player.y = WALL_PAD + 34; if (s.player.vy < -240) slammed = true; s.player.vy = 0; }
        if (s.player.y > ARENA_H - WALL_PAD - 18) { s.player.y = ARENA_H - WALL_PAD - 18; if (s.player.vy > 240) slammed = true; s.player.vy = 0; }
        if (slammed && impactSpeed > 240) {
          const bonus = s.boss.phase === 2 ? 12 : 8;
          s.player.hp = Math.max(0, s.player.hp - bonus);
          s.wallSlams++;
          s.shake = 12;
          s.texts.push({ x: s.player.x, y: s.player.y - 44, vy: -30, text: `WALL SLAM -${bonus}`, color: '#fbbf24', life: 1.0 });
          if (s.player.hp <= 0) {
            s.defeat = true;
            s.running = false;
            s.statusMsg = 'Crushed by a lethal Citadel Wall Slam!';
          }
        }

        // Check proximity to the 3 secret doors
        s.nearDoor = null;
        for (const dz of DOOR_ZONES) {
          if (Math.hypot(s.player.x - dz.x, s.player.y - dz.y) < 76) {
            s.nearDoor = dz.id;
            break;
          }
        }

        // Boss AI
        const bdx = s.player.x - s.boss.x;
        const bdy = s.player.y - s.boss.y;
        const bdist = Math.hypot(bdx, bdy) || 1;
        s.boss.facing = bdx >= 0 ? 1 : -1;
        const bossSpeed = s.boss.phase === 2 ? 142 : 108;
        if (bdist > 96) {
          s.boss.x += (bdx / bdist) * bossSpeed * dt;
          s.boss.y += (bdy / bdist) * bossSpeed * dt;
        }
        s.boss.x += s.boss.vx * dt;
        s.boss.y += s.boss.vy * dt;
        s.boss.vx *= Math.pow(0.02, dt);
        s.boss.vy *= Math.pow(0.02, dt);
        s.boss.x = Math.max(WALL_PAD + 44, Math.min(ARENA_W - WALL_PAD - 44, s.boss.x));
        s.boss.y = Math.max(WALL_PAD + 110, Math.min(ARENA_H - WALL_PAD - 34, s.boss.y));
        s.boss.hitFlash = Math.max(0, s.boss.hitFlash - dt);

        s.boss.atkTimer -= dt;
        if (s.boss.atkTimer <= 0) {
          executeBossAttack();
          s.boss.atkTimer = s.boss.phase === 2 ? 1.55 : 2.1;
        }

        // Shadow Knight Minion AI
        for (const m of s.minions) {
          const mdx = s.player.x - m.x;
          const mdy = s.player.y - m.y;
          const md = Math.hypot(mdx, mdy) || 1;
          if (md > 38) {
            m.x += (mdx / md) * 74 * dt;
            m.y += (mdy / md) * 74 * dt;
          } else if (Math.random() < dt * 0.8) {
            damagePlayer(4, 150, m.x, m.y, false);
          }
          m.hitFlash = Math.max(0, m.hitFlash - dt);
        }

        if (s.minions.length === 0 && s.respawnTimer > 0) {
          s.respawnTimer = Math.max(0, s.respawnTimer - dt);
          if (s.respawnTimer === 0) {
            spawnSquad();
            s.statusMsg = '2 minutes elapsed — Shadow Knight Squad respawned!';
          }
        }

        s.armorBreach = Math.max(0, s.armorBreach - dt);
        s.suppression = Math.max(0, s.suppression - dt);
        if (s.suppression === 0) s.buffActive = true;
      }

      // FX decay
      s.shake = Math.max(0, s.shake - dt * 28);
      s.lightningFlash = Math.max(0, s.lightningFlash - dt * 2.1);
      s.texts.forEach((t) => { t.y += t.vy * dt; t.life -= dt; });
      s.texts = s.texts.filter((t) => t.life > 0);
      s.waves.forEach((w) => { w.r += (w.maxR - w.r) * dt * 8; w.life -= dt; });
      s.waves = s.waves.filter((w) => w.life > 0);
      s.slashes.forEach((sl) => { sl.life -= dt; });
      s.slashes = s.slashes.filter((sl) => sl.life > 0);
      for (const p of s.particles) {
        p.y += p.vy * dt;
        if (p.y < 0) { p.y = ARENA_H; p.x = Math.random() * ARENA_W; }
      }

      // Draw Widened Detailed Castle Courtyard Arena
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          if (s.shake > 0.2) {
            ctx.translate((Math.random() - 0.5) * s.shake, (Math.random() - 0.5) * s.shake);
          }

          const p2 = s.boss.phase === 2;

          // Floor base (stone brick courtyard matching castle reference)
          ctx.fillStyle = p2 ? '#140821' : '#1e1026';
          ctx.fillRect(0, 0, ARENA_W, ARENA_H);

          // Courtyard stone brick grid
          ctx.strokeStyle = p2 ? 'rgba(168,85,247,0.14)' : 'rgba(203,213,225,0.08)';
          ctx.lineWidth = 1;
          for (let x = WALL_PAD; x <= ARENA_W - WALL_PAD; x += 64) {
            ctx.beginPath(); ctx.moveTo(x, WALL_PAD); ctx.lineTo(x, ARENA_H - WALL_PAD); ctx.stroke();
          }
          for (let y = WALL_PAD; y <= ARENA_H - WALL_PAD; y += 56) {
            ctx.beginPath(); ctx.moveTo(WALL_PAD, y); ctx.lineTo(ARENA_W - WALL_PAD, y); ctx.stroke();
          }

          // Crying Obsidian floor inlays (matching both attached images!)
          const inlays = [
            [180, 150], [360, 440], [520, 200], [760, 460], [1060, 150], [1100, 430], [280, 310], [980, 310],
          ];
          for (const [ix, iy] of inlays) {
            ctx.fillStyle = '#0d0618';
            ctx.fillRect(ix, iy, 52, 44);
            ctx.fillStyle = p2 ? 'rgba(168,85,247,0.55)' : 'rgba(126,34,206,0.45)';
            ctx.fillRect(ix + 10, iy + 8, 8, 6);
            ctx.fillRect(ix + 30, iy + 26, 10, 6);
          }

          // Royal Crimson Carpet path from North Portcullis Gate down center
          ctx.fillStyle = '#5c1122';
          ctx.fillRect(ARENA_W / 2 - 42, WALL_PAD, 84, ARENA_H - WALL_PAD * 2);
          ctx.fillStyle = '#991b1b';
          ctx.fillRect(ARENA_W / 2 - 30, WALL_PAD, 60, ARENA_H - WALL_PAD * 2);
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(ARENA_W / 2 - 34, WALL_PAD, 3, ARENA_H - WALL_PAD * 2);
          ctx.fillRect(ARENA_W / 2 + 31, WALL_PAD, 3, ARENA_H - WALL_PAD * 2);

          // Decorative Training Details: Armor stands & Weapon racks along East/West walls
          const props = [
            { x: WALL_PAD + 34, y: 120 }, { x: WALL_PAD + 34, y: 490 },
            { x: ARENA_W - WALL_PAD - 34, y: 120 }, { x: ARENA_W - WALL_PAD - 34, y: 490 },
          ];
          for (const pr of props) {
            // Wooden rack / stand base
            ctx.fillStyle = '#3f2718';
            ctx.fillRect(pr.x - 14, pr.y - 10, 28, 20);
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(pr.x - 8, pr.y - 18, 16, 14);
          }

          // Enlarged Gothic Fortress Ramparts (Wall Slam collision boundary)
          ctx.strokeStyle = p2 ? '#3b155e' : '#2d1c2e';
          ctx.lineWidth = WALL_PAD;
          ctx.strokeRect(WALL_PAD / 2, WALL_PAD / 2, ARENA_W - WALL_PAD, ARENA_H - WALL_PAD);

          // Battlement stone trim & crenellations
          ctx.strokeStyle = p2 ? '#9333ea' : '#7f1d1d';
          ctx.lineWidth = 3;
          ctx.strokeRect(WALL_PAD, WALL_PAD, ARENA_W - WALL_PAD * 2, ARENA_H - WALL_PAD * 2);

          // North Iron-Bars Portcullis Gatehouse + Twin Crimson Knight Statues
          ctx.fillStyle = '#09040e';
          ctx.fillRect(ARENA_W / 2 - 58, 4, 116, WALL_PAD - 2);
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2;
          for (let gx = ARENA_W / 2 - 48; gx <= ARENA_W / 2 + 48; gx += 12) {
            ctx.beginPath(); ctx.moveTo(gx, 6); ctx.lineTo(gx, WALL_PAD - 2); ctx.stroke();
          }
          // Twin Crimson Knight Statues flanking gate
          for (const sx of [ARENA_W / 2 - 90, ARENA_W / 2 + 90]) {
            ctx.fillStyle = '#374151';
            ctx.fillRect(sx - 18, 6, 36, WALL_PAD - 4);
            ctx.fillStyle = '#991b1b';
            ctx.fillRect(sx - 10, 14, 20, 22);
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(sx - 4, 10, 8, 6);
          }

          // Hanging Crimson & Violet Banners along North & South walls
          for (const bx of [220, 380, 900, 1060]) {
            ctx.fillStyle = bx % 3 === 0 ? '#6b21a8' : '#991b1b';
            ctx.fillRect(bx - 12, 8, 24, 34);
            ctx.fillStyle = '#fbbf24';
            ctx.fillRect(bx - 2, 16, 4, 14);
          }

          // 4 Corner Watchtowers with flickering violet / soul-fire flames
          const corners = [
            [WALL_PAD / 2, WALL_PAD / 2, '#a855f7'],
            [ARENA_W - WALL_PAD / 2, WALL_PAD / 2, '#a855f7'],
            [WALL_PAD / 2, ARENA_H - WALL_PAD / 2, '#38bdf8'],
            [ARENA_W - WALL_PAD / 2, ARENA_H - WALL_PAD / 2, '#38bdf8'],
          ] as const;
          const flicker = 0.75 + Math.sin(s.time * 10) * 0.25;
          for (const [cx, cy, fc] of corners) {
            ctx.fillStyle = '#1f2937';
            ctx.fillRect(cx - 22, cy - 22, 44, 44);
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 2;
            ctx.strokeRect(cx - 22, cy - 22, 44, 44);
            ctx.fillStyle = fc;
            ctx.globalAlpha = flicker;
            ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = 1;
          }

          // 3 Interactive Secret Doors glowing softly inside the walls
          for (const dz of DOOR_ZONES) {
            const isFound = !!discoveredRef.current[dz.id];
            const isNear = s.nearDoor === dz.id;
            ctx.fillStyle = isFound || isNear ? dz.color : 'rgba(148,163,184,0.38)';
            ctx.globalAlpha = isNear ? 0.95 : isFound ? 0.65 : 0.45;
            ctx.fillRect(dz.x - dz.w / 2, dz.y - dz.h / 2, dz.w, dz.h);
            ctx.globalAlpha = 1;
            if (isNear) {
              ctx.font = 'bold 11px "JetBrains Mono", monospace';
              ctx.textAlign = 'center';
              ctx.fillStyle = '#fde68a';
              ctx.fillText(`Press E: ${dz.label}`, dz.x + (dz.x < 100 ? 68 : dz.x > ARENA_W - 100 ? -68 : 0), dz.y + (dz.y < 100 ? 28 : -54));
            }
          }

          // Ambient reverse_portal embers
          for (const p of s.particles) {
            ctx.fillStyle = p2 ? `rgba(192,132,252,${p.a})` : `rgba(248,113,113,${p.a * 0.7})`;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
          }

          // Shockwaves & Slash arcs
          for (const w of s.waves) {
            ctx.strokeStyle = w.color;
            ctx.globalAlpha = Math.max(0, w.life * 1.4);
            ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 1;
          }
          for (const sl of s.slashes) {
            ctx.strokeStyle = sl.color;
            ctx.globalAlpha = Math.min(1, sl.life * 4);
            ctx.lineWidth = 9;
            ctx.beginPath();
            ctx.arc(sl.x, sl.y, sl.radius, sl.angle - 0.85, sl.angle + 0.85);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }

          // Depth-sort entities by Y so the 3-block boss overlaps cleanly!
          const drawQueue: { y: number; fn: () => void }[] = [];

          // Shadow Knights (2 blocks tall)
          for (const m of s.minions) {
            drawQueue.push({
              y: m.y,
              fn: () => {
                ctx.fillStyle = 'rgba(0,0,0,0.4)';
                ctx.beginPath(); ctx.ellipse(m.x, m.y + 8, 16, 6, 0, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = m.hitFlash > 0 ? '#ffffff' : '#1b112c';
                ctx.strokeStyle = '#9333ea';
                ctx.lineWidth = 2;
                ctx.fillRect(m.x - 11, m.y - 44, 22, 50);
                ctx.strokeRect(m.x - 11, m.y - 44, 22, 50);
                // Glowing blue eyes
                ctx.fillStyle = '#93c5fd';
                ctx.fillRect(m.x - 6, m.y - 36, 4, 3);
                ctx.fillRect(m.x + 2, m.y - 36, 4, 3);
                // Mini HP bar
                ctx.fillStyle = '#09040e';
                ctx.fillRect(m.x - 16, m.y - 54, 32, 4);
                ctx.fillStyle = '#a855f7';
                ctx.fillRect(m.x - 16, m.y - 54, 32 * (m.hp / m.maxHp), 4);
              },
            });
          }

          // Player (1.8 blocks tall)
          drawQueue.push({
            y: s.player.y,
            fn: () => {
              ctx.fillStyle = 'rgba(0,0,0,0.38)';
              ctx.beginPath(); ctx.ellipse(s.player.x, s.player.y + 8, 14, 5, 0, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = s.player.hitFlash > 0 ? '#fca5a5' : '#0284c7';
              ctx.strokeStyle = s.armorBreach > 0 ? '#ef4444' : '#e0f2fe';
              ctx.lineWidth = 2;
              ctx.fillRect(s.player.x - 10, s.player.y - 40, 20, 46);
              ctx.strokeRect(s.player.x - 10, s.player.y - 40, 20, 46);
              // Head
              ctx.fillStyle = '#38bdf8';
              ctx.fillRect(s.player.x - 8, s.player.y - 44, 16, 14);
            },
          });

          // Igris (3.0 blocks tall — towering over Player & Shadow Knights!)
          drawQueue.push({
            y: s.boss.y,
            fn: () =>
              drawIgris3Blocks(ctx, s.boss.x, s.boss.y, s.boss.phase, s.boss.hitFlash > 0, s.time, s.boss.facing),
          });

          drawQueue.sort((a, b) => a.y - b.y);
          for (const item of drawQueue) item.fn();

          // Floating damage & event labels
          ctx.font = 'bold 13px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          for (const t of s.texts) {
            ctx.globalAlpha = Math.max(0, t.life);
            ctx.fillStyle = t.color;
            ctx.fillText(t.text, t.x, t.y);
          }
          ctx.globalAlpha = 1;

          // Phase 2 lightning flash
          if (s.lightningFlash > 0.02) {
            ctx.fillStyle = `rgba(216,180,254,${s.lightningFlash * 0.48})`;
            ctx.fillRect(0, 0, ARENA_W, ARENA_H);
          }

          ctx.restore();
        }
      }

      hudTimer += dt;
      if (hudTimer >= 0.08) {
        hudTimer = 0;
        setHud({
          running: s.running,
          bossHp: Math.ceil(s.boss.hp),
          phase: s.boss.phase,
          playerHp: Math.ceil(s.player.hp),
          maxPlayerHp: s.player.maxHp,
          activeMinions: s.minions.length,
          respawnSeconds: Math.ceil(s.respawnTimer),
          armorBreachSec: Math.ceil(s.armorBreach),
          suppressionSec: Math.ceil(s.suppression),
          buffActive: s.buffActive,
          currentAttack: s.boss.atkName,
          statusMsg: s.statusMsg,
          victory: s.victory,
          defeat: s.defeat,
          wallSlams: s.wallSlams,
          nearDoor: s.nearDoor,
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const bossPct = Math.max(0, Math.min(100, (hud.bossHp / BOSS_STATS.maxHealth) * 100));
  const playerPct = Math.max(0, Math.min(100, (hud.playerHp / hud.maxPlayerHp) * 100));

  return (
    <div className="space-y-4">
      {/* Boss Health Bar with live Phase 1 / Phase 2 portrait */}
      <div className="rounded-xl border border-[#4c1d2f] bg-[#140914] p-4">
        <div className="flex flex-wrap items-center gap-4">
          <img
            src={hud.phase === 2 ? IGRIS_ARTWORK.phase2 : IGRIS_ARTWORK.phase1}
            alt={hud.phase === 2 ? 'Igris Shadow Marshal' : 'Igris Blood-Red Commander'}
            className="h-14 w-24 shrink-0 rounded-lg border border-white/20 object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`font-display text-lg font-bold tracking-wide ${
                    hud.phase === 2 ? 'text-[#c084fc]' : 'text-[#ef4444]'
                  }`}
                >
                  {hud.phase === 2 ? 'Igris, Shadow Marshal' : 'Igris, Blood-Red Commander'}
                </span>
                <span className="rounded border border-white/10 bg-[#221029] px-2 py-0.5 font-mono text-[10px] text-[#e9d5ff]">
                  3.0 Blocks · {hud.currentAttack}
                </span>
              </div>
              <span className="font-mono text-xs font-semibold text-[#f3e8ff]">
                {hud.bossHp} / {BOSS_STATS.maxHealth} HP
              </span>
            </div>

            <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-[#09040e]">
              <div
                className="absolute inset-y-0 z-10 w-0.5 bg-[#fbbf24]/90"
                style={{ left: '40%' }}
                title="Phase 2 Awakening (40% / 800 HP)"
              />
              <div
                className={`h-full transition-all duration-100 ${
                  hud.phase === 2
                    ? 'bg-gradient-to-r from-[#581c87] via-[#9333ea] to-[#c084fc]'
                    : 'bg-gradient-to-r from-[#7f1d1d] via-[#dc2626] to-[#f87171]'
                }`}
                style={{ width: `${bossPct}%` }}
              />
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[#9ca3af]">HP:</span>
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-[#09040e]">
                    <div className="h-full bg-[#0ea5e9] transition-all" style={{ width: `${playerPct}%` }} />
                  </div>
                  <span className="font-mono text-[#bae6fd]">{hud.playerHp}%</span>
                </div>
                {hud.armorBreachSec > 0 && (
                  <span className="inline-flex items-center gap-1 rounded border border-[#ef4444]/60 bg-[#3b0b12] px-2 py-0.5 font-mono text-[10px] text-[#fca5a5]">
                    <img src="/assets/mob_effect/armor_breach.png" alt="" className="pixelated h-3.5 w-3.5" />
                    Breach {hud.armorBreachSec}s
                  </span>
                )}
                {hud.suppressionSec > 0 ? (
                  <span className="inline-flex items-center gap-1 rounded border border-[#a855f7]/60 bg-[#2b0b3f] px-2 py-0.5 font-mono text-[10px] text-[#e9d5ff]">
                    <img src="/assets/mob_effect/suppression.png" alt="" className="pixelated h-3.5 w-3.5" />
                    Suppressed {hud.suppressionSec}s
                  </span>
                ) : (
                  <span className="rounded border border-emerald-500/40 bg-emerald-950/50 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                    Buffs Active
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 font-mono text-[11px] text-[#d6c7e2]">
                <span>Arena: 1280×620</span>
                <span>Squad: {hud.activeMinions}/3</span>
                {hud.activeMinions === 0 && (
                  <span className="text-[#fbbf24]">Respawn: {hud.respawnSeconds}s</span>
                )}
                <span>Slams: {hud.wallSlams}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Widened Courtyard Canvas */}
      <div className="relative overflow-hidden rounded-xl border-2 border-[#4c1d2f] bg-[#0e0618] shadow-2xl">
        <canvas
          ref={canvasRef}
          width={ARENA_W}
          height={ARENA_H}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            simRef.current.mouseX = ((e.clientX - rect.left) / rect.width) * ARENA_W;
            simRef.current.mouseY = ((e.clientY - rect.top) / rect.height) * ARENA_H;
          }}
          onClick={playerStrike}
          className="block h-auto w-full cursor-crosshair select-none"
        />

        {(hud.victory || hud.defeat) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0411]/82 p-6 text-center backdrop-blur-sm">
            <h3
              className={`font-display text-3xl font-extrabold ${
                hud.victory ? 'text-[#fbbf24]' : 'text-[#ef4444]'
              }`}
            >
              {hud.victory ? 'Blood-Red Conqueror!' : 'Defeated by Igris'}
            </h3>
            {hud.victory ? (
              <div className="mt-4 space-y-4">
                <p className="text-sm text-[#e9d5ff]">
                  Both Igris Spawn Eggs have been dropped to your inventory.
                </p>
                <div className="flex justify-center gap-4">
                  <img src="/assets/item/igris_phase1_spawn_egg.png" alt="Phase 1 Egg" className="pixelated h-12 w-12" />
                  <img src="/assets/item/igris_phase2_spawn_egg.png" alt="Phase 2 Egg" className="pixelated h-12 w-12" />
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={onOpenCommands}
                    className="rounded-lg bg-[#7e22ce] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9333ea]"
                  >
                    Arise &amp; Command Igris →
                  </button>
                  <button
                    onClick={() => resetArena(1)}
                    className="rounded-lg border border-white/20 bg-[#1f102b] px-4 py-2 text-xs font-semibold text-white hover:bg-[#311842]"
                  >
                    Fight Again
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => resetArena(1)}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#dc2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#ef4444]"
              >
                <RotateCcw className="h-4 w-4" /> Retry Arena
              </button>
            )}
          </div>
        )}
      </div>

      {/* Weapon, Secret Door Shortcuts & Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#3b214d] bg-[#140914] p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          {WEAPONS.map((w) => (
            <button
              key={w.id}
              onClick={() => onEquipWeapon(w.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                equippedWeaponId === w.id
                  ? 'border-[#fbbf24] bg-[#2a1220] text-[#fde68a]'
                  : 'border-[#3b214d] bg-[#1a0d24] text-[#d6c7e2] hover:bg-[#271236]'
              }`}
            >
              <img src={w.icon} alt="" className="pixelated h-5 w-5" />
              {w.phase === 1 ? 'Blood-Red' : 'Shadow Marshal'}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SECRET_DOORS.map((door) => (
            <button
              key={door.id}
              onClick={() => activateDoor(door)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#1b0e26] px-2.5 py-1.5 font-mono text-[10px] text-[#e9d5ff] hover:border-[#fbbf24]"
            >
              <DoorOpen className="h-3 w-3" style={{ color: door.accent }} />
              {door.wall} Door
            </button>
          ))}
          <button
            onClick={triggerEnderPearl}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#6b21a8] bg-[#240b38] px-3 py-1.5 text-xs font-medium text-[#e9d5ff] hover:bg-[#361154]"
          >
            <ShieldAlert className="h-3.5 w-3.5" /> Pearl (P)
          </button>
          <button
            onClick={() => resetArena(2)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#9333ea]/70 bg-[#2d1045] px-3 py-1.5 text-xs font-medium text-[#e9d5ff] hover:bg-[#3f1661]"
          >
            <Play className="h-3.5 w-3.5" /> Phase 2
          </button>
          {hud.activeMinions === 0 && (
            <button
              onClick={fastForwardSquadTimer}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#fbbf24]/60 bg-[#33220a] px-3 py-1.5 text-xs font-medium text-[#fde68a]"
            >
              <FastForward className="h-3.5 w-3.5" /> Respawn Squad
            </button>
          )}
          <button
            onClick={() => resetArena(1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7f1d1d] bg-[#290b14] px-3 py-1.5 text-xs font-medium text-[#fecaca]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      <p className="flex items-center justify-center gap-2 text-center font-mono text-xs text-[#cbbad8]">
        <Swords className="h-3.5 w-3.5 text-[#ef4444]" />
        {hud.statusMsg}
      </p>
    </div>
  );
};
