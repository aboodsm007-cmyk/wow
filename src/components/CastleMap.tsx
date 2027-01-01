import React from 'react';
import { Castle, DoorOpen, Flame, Lock, Shield, Sparkles, Swords } from 'lucide-react';
import {
  CASTLE_DETAILS,
  IGRIS_ARTWORK,
  SECRET_DOORS,
  type SecretDoorSpec,
} from '../data/modData';

interface CastleMapProps {
  discoveredDoors: Record<string, boolean>;
  onEnterViaDoor: (door: SecretDoorSpec) => void;
  onEnterArenaMain: () => void;
}

export const CastleMap: React.FC<CastleMapProps> = ({
  discoveredDoors,
  onEnterViaDoor,
  onEnterArenaMain,
}) => {
  const discoveredCount = Object.values(discoveredDoors).filter(Boolean).length;

  return (
    <div className="space-y-8">
      {/* Grand Citadel Castle Showcase */}
      <section className="relative overflow-hidden rounded-2xl border-2 border-[#6b2135] bg-[#120718] shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
        <div className="relative aspect-[16/8.2] w-full overflow-hidden">
          <img
            src={IGRIS_ARTWORK.castle}
            alt="The Grand Blood-Red Citadel Castle"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0618] via-[#0e0618]/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#f87171]">
                  <Castle className="h-4 w-4" />
                  Expanded Fortress · Giant Greatsword Keep
                </div>
                <h2 className="font-display text-2xl font-extrabold tracking-wide text-white sm:text-4xl">
                  The Blood-Red Citadel
                </h2>
                <p className="mt-1 max-w-2xl text-xs text-[#e9d5ff] sm:text-sm">
                  Soul-fire lantern bridge, twin crimson knight statues, iron-bars portcullis,
                  expanded watchtowers, training courtyard, and <strong>3 hidden secret doors</strong>{' '}
                  leading into the widened 1280×620 boss arena.
                </p>
              </div>
              <button
                onClick={onEnterArenaMain}
                className="inline-flex items-center gap-2 rounded-lg border border-[#ef4444] bg-[#991b1b] px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-[#b91c1c] sm:text-sm"
              >
                <Swords className="h-4 w-4" /> Enter Main Gatehouse Arena
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Block-Tall Igris Dual-Phase Texture Showcase */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-xl font-bold text-[#f3e8ff]">
              Igris Visual Rework — 3 Blocks Tall
            </h3>
            <p className="text-xs text-[#cbbad8]">
              Updated Phase 1 and Phase 2 armor textures scaled to tower over the player (3.0 blocks vs 1.8 blocks).
            </p>
          </div>
          <span className="rounded border border-[#fbbf24]/60 bg-[#2d1a0d] px-3 py-1 font-mono text-xs font-bold text-[#fde68a]">
            Height: 3.0 Blocks · 1.67× Player
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Phase 1 Card */}
          <div className="overflow-hidden rounded-xl border border-[#991b1b] bg-[#160911]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={IGRIS_ARTWORK.phase1}
                alt="Igris, Blood-Red Commander — Phase 1"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute left-3 top-3 rounded bg-[#7f1d1d]/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#fecaca]">
                Phase 1 · 3 Blocks Tall
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-display text-base font-bold text-[#f87171]">
                Igris, Blood-Red Commander
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#e5daf0]">
                Crimson iron-plated armor, diamond waist emblem, glowing ice-blue eyes, billowing
                blood-red plume, tattered dark-crimson cape, and obsidian-crimson greatsword.
              </p>
            </div>
          </div>

          {/* Phase 2 Card */}
          <div className="overflow-hidden rounded-xl border border-[#7e22ce] bg-[#140821]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={IGRIS_ARTWORK.phase2}
                alt="Igris, Shadow Marshal — Phase 2"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute left-3 top-3 rounded bg-[#581c87]/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#e9d5ff]">
                Phase 2 · 3 Blocks Tall
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-display text-base font-bold text-[#c084fc]">
                Igris, Shadow Marshal
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#e5daf0]">
                Matte charcoal-black &amp; violet plate, swirling shadow flames off the pauldrons,
                burgundy-plum plume, glowing lavender eyes, and Shadow Knight legion backdrop.
              </p>
            </div>
          </div>

          {/* Block-Height Scale Diagram */}
          <div className="flex flex-col justify-between rounded-xl border border-[#3b214d] bg-[#12081b] p-5">
            <div>
              <h4 className="font-display text-base font-bold text-[#f8fafc]">
                Block Height Scale
              </h4>
              <p className="mt-1 text-xs text-[#cbbad8]">
                Direct comparison against standard Minecraft entity heights.
              </p>
            </div>

            <div className="relative mt-4 flex h-44 items-end justify-around border-b-2 border-[#4c1d2f] pb-2">
              {/* Grid lines for 1, 2, 3 blocks */}
              {[1, 2, 3].map((b) => (
                <div
                  key={b}
                  className="pointer-events-none absolute inset-x-0 border-t border-dashed border-white/10"
                  style={{ bottom: `${b * 31}%` }}
                >
                  <span className="font-mono text-[9px] text-[#9ca3af]">{b}b</span>
                </div>
              ))}

              {/* Player 1.8 blocks */}
              <div className="z-10 flex flex-col items-center">
                <div
                  className="w-8 rounded-t bg-gradient-to-t from-[#0369a1] to-[#38bdf8] shadow"
                  style={{ height: '78px' }}
                />
                <span className="mt-1.5 font-mono text-[10px] font-semibold text-[#bae6fd]">
                  Player
                </span>
                <span className="font-mono text-[9px] text-[#9ca3af]">1.8b</span>
              </div>

              {/* Shadow Knight 2.0 blocks */}
              <div className="z-10 flex flex-col items-center">
                <div
                  className="flex w-9 items-start justify-center rounded-t border border-[#a855f7] bg-gradient-to-t from-[#1e1033] to-[#4c1d95] pt-2"
                  style={{ height: '88px' }}
                >
                  <div className="flex gap-1.5">
                    <span className="h-1 w-1.5 bg-[#93c5fd]" />
                    <span className="h-1 w-1.5 bg-[#93c5fd]" />
                  </div>
                </div>
                <span className="mt-1.5 font-mono text-[10px] font-semibold text-[#d8b4fe]">
                  Knight
                </span>
                <span className="font-mono text-[9px] text-[#9ca3af]">2.0b</span>
              </div>

              {/* Igris 3.0 blocks */}
              <div className="z-10 flex flex-col items-center">
                <div className="relative flex flex-col items-center">
                  {/* Flowing plume */}
                  <div className="h-3.5 w-3 rounded-t-full bg-[#dc2626]" />
                  <div
                    className="flex w-12 items-start justify-center rounded-t border-2 border-[#ef4444] bg-gradient-to-t from-[#450a0a] via-[#7f1d1d] to-[#991b1b] pt-3 shadow-[0_0_24px_rgba(220,38,38,0.4)]"
                    style={{ height: '124px' }}
                  >
                    <div className="flex gap-2">
                      <span className="h-1.5 w-2 bg-[#e0f2fe] shadow-[0_0_6px_#bae6fd]" />
                      <span className="h-1.5 w-2 bg-[#e0f2fe] shadow-[0_0_6px_#bae6fd]" />
                    </div>
                  </div>
                </div>
                <span className="mt-1.5 font-mono text-[10px] font-bold text-[#fca5a5]">Igris</span>
                <span className="font-mono text-[9px] font-bold text-[#fbbf24]">3.0b</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Castle Blueprint & 3 Secret Doors */}
      <section className="rounded-2xl border border-[#4c1d2f] bg-[#120718] p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-[#f3e8ff]">
              <DoorOpen className="h-5 w-5 text-[#fbbf24]" />
              Castle Blueprint &amp; Secret Arena Doors
            </h3>
            <p className="mt-0.5 text-xs text-[#cbbad8]">
              Click any secret door below to slide open the deepslate piston passage and enter the
              widened boss arena from that flank.
            </p>
          </div>
          <span className="rounded border border-[#fbbf24]/50 bg-[#2b1a0c] px-3 py-1 font-mono text-xs text-[#fde68a]">
            Secret Doors Found: {discoveredCount} / {SECRET_DOORS.length}
          </span>
        </div>

        {/* Overhead Architectural Diagram */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="relative overflow-hidden rounded-xl border-2 border-[#4c2863] bg-[#0b0412] p-4 lg:col-span-3">
            {/* Keep & Banner Header */}
            <div className="mb-3 flex items-center justify-between text-[10px] font-mono text-[#c4b5fd]">
              <span className="inline-flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 text-[#38bdf8]" /> North Soul-Fire Gatehouse
              </span>
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-[#a855f7]" /> Giant Greatsword Spire ↑
              </span>
            </div>

            {/* Courtyard Map Grid */}
            <div className="relative mx-auto flex h-72 w-full flex-col items-center justify-between rounded-lg border-4 border-[#3f2136] bg-gradient-to-b from-[#1e0d2b] via-[#15081f] to-[#1d0b24] p-3">
              {/* North Secret Door */}
              <button
                onClick={() => onEnterViaDoor(SECRET_DOORS[2])}
                className="z-10 inline-flex items-center gap-1.5 rounded border border-[#38bdf8] bg-[#0c263b] px-3 py-1 font-mono text-[10px] font-bold text-[#bae6fd] transition hover:bg-[#133b5c]"
              >
                <DoorOpen className="h-3 w-3" />
                {discoveredDoors.north_vault ? 'North Banner Tunnel (Open)' : 'North Secret Seam'}
              </button>

              {/* Middle Row: West Door + Widened Arena + East Door */}
              <div className="flex w-full items-center justify-between gap-2">
                <button
                  onClick={() => onEnterViaDoor(SECRET_DOORS[0])}
                  className="z-10 rounded border border-[#ef4444] bg-[#360d15] px-2.5 py-6 font-mono text-[10px] font-bold text-[#fecaca] transition hover:bg-[#521320]"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  {discoveredDoors.west_crypt ? 'West Crypt Open' : 'West Secret'}
                </button>

                <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-[#a855f7]/50 bg-[#0d0514]/80 py-10 text-center">
                  <div className="mb-1 flex items-center gap-2 text-[#fca5a5]">
                    <Shield className="h-4 w-4" />
                    <span className="font-display text-sm font-bold tracking-wider">
                      WIDENED BOSS ARENA
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#c4b5fd]">
                    1280 × 620 px Courtyard · Wall Slam Ramparts
                  </span>
                  <div className="mt-2 flex gap-2 font-mono text-[9px] text-[#9ca3af]">
                    <span>Armor Stands</span>
                    <span>•</span>
                    <span>Crying Obsidian</span>
                    <span>•</span>
                    <span>Crimson Banners</span>
                  </div>
                </div>

                <button
                  onClick={() => onEnterViaDoor(SECRET_DOORS[1])}
                  className="z-10 rounded border border-[#a855f7] bg-[#2a0e42] px-2.5 py-6 font-mono text-[10px] font-bold text-[#e9d5ff] transition hover:bg-[#401663]"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  {discoveredDoors.east_armory ? 'East Vault Open' : 'East Secret'}
                </button>
              </div>

              {/* South Soul-Fire Bridge */}
              <div className="flex flex-col items-center">
                <div className="h-6 w-20 rounded-t border-x-2 border-[#475569] bg-gradient-to-b from-[#7f1d1d] to-[#991b1b] text-center font-mono text-[9px] leading-6 text-white">
                  Bridge
                </div>
                <span className="mt-1 font-mono text-[10px] text-[#38bdf8]">
                  Twin Knight Statues &amp; Soul Lanterns
                </span>
              </div>
            </div>
          </div>

          {/* Secret Door Cards */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-2">
            {SECRET_DOORS.map((door) => {
              const found = !!discoveredDoors[door.id];
              return (
                <button
                  key={door.id}
                  onClick={() => onEnterViaDoor(door)}
                  className="w-full rounded-xl border border-[#3b214d] bg-[#180a21] p-4 text-left transition hover:border-[#fbbf24]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-wider"
                        style={{ color: door.accent }}
                      >
                        {door.wall} Wall Passage
                      </span>
                      <h4 className="font-display text-sm font-bold text-white">{door.name}</h4>
                    </div>
                    {found ? (
                      <DoorOpen className="h-4 w-4 text-[#fbbf24]" />
                    ) : (
                      <Lock className="h-4 w-4 text-[#9ca3af]" />
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#cbbad8]">{door.description}</p>
                  <div className="mt-2 font-mono text-[10px] text-[#fde68a]">
                    Trigger: {door.trigger}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Extra Castle Details Grid */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CASTLE_DETAILS.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-[#3b214d] bg-[#160a1e] p-3.5"
            >
              <div className="font-display text-xs font-bold text-[#f3e8ff]">{item.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#cbbad8]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
