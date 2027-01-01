import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Flame, ShieldAlert, Sparkles, Terminal } from 'lucide-react';
import { BOSS_STATS, IGRIS_ARTWORK, RECIPES, STATUS_EFFECTS } from '../data/modData';

interface ChronicleBookProps {
  portalIgnited: boolean;
  onIgnitePortal: () => void;
  onOpenArena: () => void;
  onOpenCommands: () => void;
}

const TOTAL_PAGES = 6;

export const ChronicleBook: React.FC<ChronicleBookProps> = ({
  portalIgnited,
  onIgnitePortal,
  onOpenArena,
  onOpenCommands,
}) => {
  const [page, setPage] = useState(1);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Leather & Crimson Tome Frame matching ChronicleBookScreen */}
      <div className="relative overflow-hidden rounded-xl border-2 border-[#7c1d2e] bg-[#1b0e19] shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
        {/* Decorative corner trims */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#581c87] via-[#b91c1c] to-[#581c87]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#581c87] via-[#b91c1c] to-[#581c87]" />

        {/* Book Header */}
        <div className="flex items-center justify-between border-b border-[#4c1d2f] bg-[#130812] px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/item/chronicle_book.png"
              alt="Chronicle Book"
              className="pixelated h-8 w-8"
            />
            <div>
              <h2 className="font-display text-lg font-bold tracking-wide text-[#f3e8ff]">
                Chronicle of the Shadow Commander
              </h2>
              <p className="text-xs text-[#c084fc]">
                The Blood-Red Citadel Guide · In-Game Item Documentation
              </p>
            </div>
          </div>
          <span className="rounded border border-[#581c87]/70 bg-[#2a1033] px-3 py-1 font-mono text-xs font-semibold text-[#e9d5ff]">
            Page {page} / {TOTAL_PAGES}
          </span>
        </div>

        {/* Book Content Area */}
        <div className="min-h-[430px] p-6 sm:p-8">
          {page === 1 && (
            <div className="flex flex-col items-center text-center">
              <p className="text-xs uppercase tracking-[0.28em] text-[#a78bfa]">
                Chronicle of the
              </p>
              <h3 className="mt-1 font-display text-3xl font-extrabold tracking-wide text-[#dc2626] sm:text-4xl">
                Shadow Commander
              </h3>
              <p className="mt-1 text-sm font-medium text-[#d8b4fe]">
                The Blood-Red Citadel Guide
              </p>

              <div className="my-4 w-full max-w-xl overflow-hidden rounded-xl border-2 border-[#7c1d2e] shadow-[0_0_28px_rgba(168,85,247,0.28)]">
                <img
                  src={IGRIS_ARTWORK.castle}
                  alt="The Blood-Red Citadel"
                  className="h-44 w-full object-cover object-center"
                />
              </div>

              <p className="max-w-xl text-sm leading-relaxed text-[#e5daf0]">
                Deep within the void lies a single gothic fortress eternally cloaked in violet
                storm clouds. Within its walls awaits Igris, Knight of the Blood-Red Throne, and
                his Shadow Knight legion.
              </p>

              <div className="mt-6 grid w-full max-w-lg grid-cols-1 gap-2 rounded-lg border border-[#4c1d2f] bg-[#140914] p-4 text-left text-xs text-[#d6c7e2] sm:grid-cols-2">
                <button
                  onClick={() => setPage(2)}
                  className="rounded px-2.5 py-2 text-left transition hover:bg-[#2a1226]"
                >
                  <span className="font-semibold text-[#fbbf24]">Page 2:</span> Abyssal Igniter Recipe
                </button>
                <button
                  onClick={() => setPage(3)}
                  className="rounded px-2.5 py-2 text-left transition hover:bg-[#2a1226]"
                >
                  <span className="font-semibold text-[#c084fc]">Page 3:</span> Ancient City Portal
                </button>
                <button
                  onClick={() => setPage(4)}
                  className="rounded px-2.5 py-2 text-left transition hover:bg-[#2a1226]"
                >
                  <span className="font-semibold text-[#ef4444]">Page 4–5:</span> Boss Phases &amp; Mechanics
                </button>
                <button
                  onClick={() => setPage(6)}
                  className="rounded px-2.5 py-2 text-left transition hover:bg-[#2a1226]"
                >
                  <span className="font-semibold text-[#38bdf8]">Page 6:</span> Summon Eggs &amp; /igris
                </button>
              </div>
            </div>
          )}

          {page === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#fbbf24]">
                  1. The Abyssal Igniter
                </h3>
                <p className="mt-1 text-sm text-[#e5daf0]">
                  Craft the Shadow Monarch&apos;s Lighter (Abyssal Igniter) to tear open a rift to{' '}
                  <code className="rounded bg-[#2b1035] px-1.5 py-0.5 font-mono text-xs text-[#e9d5ff]">
                    igris_citadel:igris_citadel
                  </code>
                  .
                </p>
              </div>

              {RECIPES.map((recipe) => (
                <div
                  key={recipe.id}
                  className="rounded-lg border border-[#4c1d2f] bg-[#140914] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#a78bfa]">
                        {recipe.category}
                      </p>
                      <h4 className="font-display text-lg font-bold text-[#f8fafc]">
                        {recipe.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-3">
                      {recipe.ingredients.map((ing, idx) => (
                        <React.Fragment key={ing.source}>
                          {idx > 0 && <span className="font-bold text-[#a78bfa]">+</span>}
                          <div className="rounded border border-[#4c1d2f] bg-[#210f24] px-3 py-2 text-center">
                            <div
                              className="mx-auto mb-1 h-4 w-4 rounded-sm"
                              style={{ backgroundColor: ing.color }}
                            />
                            <div className="text-xs font-medium text-[#f3e8ff]">{ing.label}</div>
                            <div className="font-mono text-[10px] text-[#a78bfa]">{ing.source}</div>
                          </div>
                        </React.Fragment>
                      ))}
                      <span className="font-bold text-[#fbbf24]">=&gt;</span>
                      <div className="flex flex-col items-center rounded border border-[#7c1d2e] bg-[#2a0e1d] px-4 py-2">
                        <img
                          src={recipe.resultIcon}
                          alt={recipe.name}
                          className="pixelated h-9 w-9"
                        />
                        <span className="mt-1 font-mono text-[11px] text-[#fde68a]">
                          ×{recipe.resultCount}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#cbbad8]">{recipe.note}</p>
                </div>
              ))}
            </div>
          )}

          {page === 3 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
              <div className="space-y-4 md:col-span-3">
                <h3 className="font-display text-2xl font-bold text-[#c084fc]">
                  2. Ancient City Portal
                </h3>
                <ul className="space-y-3 text-sm leading-relaxed text-[#e5daf0]">
                  <li>
                    Locate the massive <span className="font-semibold text-[#cbd5e1]">Reinforced Deepslate</span>{' '}
                    frame at the center of an Ancient City in the Deep Dark.
                  </li>
                  <li>
                    Right-click any Reinforced Deepslate block in an intact closed frame with the{' '}
                    <span className="font-semibold text-[#fbbf24]">Abyssal Igniter</span> to awaken
                    the portal.
                  </li>
                  <li>
                    Every player entering the portal arrives on the exact same soul-lit bridge in
                    front of the Citadel gatehouse.
                  </li>
                </ul>
                <div className="rounded-lg border border-[#6b21a8]/50 bg-[#1e0b2b] p-3.5 text-xs text-[#e9d5ff]">
                  Note: Only <strong>ONE</strong> wild Igris boss can exist in the dimension at a
                  time. A return portal stands behind your spawn bridge.
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    onClick={onIgnitePortal}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#a855f7] bg-[#581c87] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#6b21a8]"
                  >
                    <Flame className="h-4 w-4 text-[#fbbf24]" />
                    {portalIgnited ? 'Portal Awakened!' : 'Use Abyssal Igniter on Frame'}
                  </button>
                  {portalIgnited && (
                    <button
                      onClick={onOpenArena}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#dc2626] bg-[#7f1d1d] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#991b1b]"
                    >
                      Enter Blood-Red Citadel →
                    </button>
                  )}
                </div>
              </div>

              {/* Interactive Reinforced Deepslate Portal Frame Preview */}
              <div className="flex flex-col items-center justify-center rounded-lg border border-[#4c1d2f] bg-[#0f0614] p-5 md:col-span-2">
                <div className="relative grid w-44 grid-cols-5 gap-0.5 rounded bg-[#07030a] p-2">
                  {Array.from({ length: 20 }).map((_, idx) => {
                    const row = Math.floor(idx / 5);
                    const col = idx % 5;
                    const isFrame = row === 0 || row === 3 || col === 0 || col === 4;
                    if (isFrame) {
                      return (
                        <div
                          key={idx}
                          className="h-8 w-full rounded-[2px] border border-[#334155] bg-gradient-to-br from-[#1e293b] to-[#0f172a]"
                          title="Reinforced Deepslate"
                        />
                      );
                    }
                    return portalIgnited ? (
                      <div key={idx} className="portal-sprite h-8 w-full" title="Citadel Portal" />
                    ) : (
                      <div key={idx} className="h-8 w-full bg-[#09040e]" />
                    );
                  })}
                </div>
                <p className="mt-3 text-center text-xs text-[#c084fc]">
                  {portalIgnited
                    ? 'A rift to the Blood-Red Citadel tears open!'
                    : 'Dormant Reinforced Deepslate Frame'}
                </p>
              </div>
            </div>
          )}

          {page === 4 && (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#ef4444]">
                    3. Phase 1: Blood-Red Commander
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#fca5a5]">
                    HP: {BOSS_STATS.maxHealth} (Halved-v2 from {BOSS_STATS.originalMaxHealth}) ·
                    Hard Damage: {BOSS_STATS.phase1HardDamage}.0 ({BOSS_STATS.phase1HalvedDamage}.0 halved) ·
                    Armor: {BOSS_STATS.baseArmor} / Toughness: {BOSS_STATS.baseToughness}
                  </p>
                </div>
                <img
                  src="/assets/item/blood_red_greatsword.png"
                  alt="Blood-Red Greatsword"
                  className="pixelated h-10 w-10"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-[#7f1d1d] bg-[#1a0a12] p-4">
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#f87171]">
                    Special Mechanics
                  </h4>
                  <ul className="space-y-2 text-xs leading-relaxed text-[#f3e8ff]">
                    <li>
                      <strong className="text-[#fca5a5]">Teleport Ambush:</strong> Blinks behind
                      targets to strike.
                    </li>
                    <li>
                      <strong className="text-[#fca5a5]">Heavy Knockback:</strong> Launches players
                      violently across the courtyard.
                    </li>
                    <li>
                      <strong className="text-[#fca5a5]">Wall Slam Damage:</strong> Slamming into
                      solid walls deals massive bonus impact damage!
                    </li>
                    <li>
                      <strong className="text-[#fca5a5]">Attacks:</strong> Sweep Arc, Overhead Slam
                      shockwave, Dash Slash.
                    </li>
                  </ul>
                </div>

                <div className="rounded-lg border border-[#4c1d2f] bg-[#140914] p-4">
                  <img
                    src={IGRIS_ARTWORK.phase1}
                    alt="Igris Phase 1 Blood-Red Commander"
                    className="mb-3 h-36 w-full rounded-lg border border-[#991b1b]/60 object-cover object-top"
                  />
                  <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-[#d8b4fe]">
                    3 Blocks Tall · Shadow Knight Squad
                  </h4>
                  <p className="text-xs leading-relaxed text-[#e5daf0]">
                    Igris towers 3.0 blocks tall and commands a squad of Shadow Knights guarding the
                    widened courtyard. Defeating all minions starts a{' '}
                    <strong className="text-[#fbbf24]">2-minute (2400 ticks)</strong> respawn timer.
                  </p>
                </div>
              </div>
            </div>
          )}

          {page === 5 && (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#a855f7]">
                    4. Phase 2: Shadow Marshal
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#d8b4fe]">
                    Triggers at 40% HP ({BOSS_STATS.phase2ThresholdHp} HP) · Hard Damage:{' '}
                    {BOSS_STATS.phase2HardDamage}.0 · Ender Pearls Sealed
                  </p>
                </div>
                <img
                  src="/assets/item/shadow_marshal_greatsword.png"
                  alt="Shadow Marshal's Greatsword"
                  className="pixelated h-10 w-10"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 rounded-lg border border-[#6b21a8] bg-[#160a24] p-4 sm:grid-cols-5">
                <img
                  src={IGRIS_ARTWORK.phase2}
                  alt="Igris Phase 2 Shadow Marshal"
                  className="h-32 w-full rounded-lg border border-[#a855f7]/60 object-cover object-top sm:col-span-2"
                />
                <div className="text-sm leading-relaxed text-[#e9d5ff] sm:col-span-3">
                  <strong className="text-[#c084fc]">Awakening (3 Blocks Tall):</strong> Armor turns
                  matte black &amp; violet. Lightning shatters the widened arena as Igris gains
                  blistering <strong>3-hit combos</strong>, higher knockback, lethal Wall Slam
                  impact damage, and <strong>10-Player Multi-Target AI</strong>.
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {STATUS_EFFECTS.map((eff) => (
                  <div
                    key={eff.id}
                    className="flex items-start gap-3 rounded-lg border border-[#4c1d2f] bg-[#140914] p-4"
                  >
                    <img
                      src={eff.icon}
                      alt={eff.name}
                      className="pixelated h-9 w-9 shrink-0 rounded border border-white/10 bg-[#0d0612] p-1"
                    />
                    <div>
                      <h4 className="text-sm font-bold" style={{ color: eff.color }}>
                        {eff.name}
                      </h4>
                      <p className="mt-0.5 font-mono text-[10px] text-[#cbbad8]">{eff.modifier}</p>
                      <p className="mt-1.5 text-xs text-[#e5daf0]">{eff.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 rounded-lg border border-[#7f1d1d] bg-[#210b15] px-4 py-2.5 text-xs text-[#fca5a5]">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>
                  Dimension Seal: <em>&ldquo;{BOSS_STATS.pearlSealMessage}&rdquo;</em>
                </span>
              </div>
            </div>
          )}

          {page === 6 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#38bdf8]">
                    5. Spawn Eggs &amp; /igris Commands
                  </h3>
                  <p className="mt-1 text-xs text-[#bae6fd]">
                    Defeating wild Igris drops BOTH spawn eggs — using either summons a balanced,
                    tamed Igris bound to you.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <img
                    src="/assets/item/igris_phase1_spawn_egg.png"
                    alt="Phase 1 Spawn Egg"
                    className="pixelated h-9 w-9"
                  />
                  <img
                    src="/assets/item/igris_phase2_spawn_egg.png"
                    alt="Phase 2 Spawn Egg"
                    className="pixelated h-9 w-9"
                  />
                </div>
              </div>

              <div className="space-y-2.5 rounded-lg border border-[#3b214d] bg-[#12081c] p-4 font-mono text-xs">
                <div className="text-[#fca5a5]">
                  <span className="font-semibold text-[#fbbf24]">/igris attack &lt;entity|player&gt;</span>
                  <div className="ml-4 font-sans text-[#d6c7e2]">
                    Orders Igris to hunt mobs or players.
                  </div>
                </div>
                <div className="text-[#fca5a5]">
                  <span className="font-semibold text-[#fbbf24]">/igris follow</span>
                  <div className="ml-4 font-sans text-[#d6c7e2]">
                    Follows &amp; teleports to you.
                  </div>
                </div>
                <div className="text-[#fca5a5]">
                  <span className="font-semibold text-[#fbbf24]">/igris stay</span>
                  <div className="ml-4 font-sans text-[#d6c7e2]">
                    Holds &amp; guards the current spot.
                  </div>
                </div>
                <div className="text-[#fca5a5]">
                  <span className="font-semibold text-[#fbbf24]">
                    /igris mode &lt;aggressive|defensive|passive&gt;
                  </span>
                  <div className="ml-4 font-sans text-[#d6c7e2]">
                    Sets active combat stance (or saves default if none active nearby).
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={onOpenCommands}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#a855f7] bg-[#581c87] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#6b21a8]"
                >
                  <Terminal className="h-4 w-4" />
                  Open /igris Command Console
                </button>
                <button
                  onClick={onOpenArena}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#dc2626] bg-[#7f1d1d] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#991b1b]"
                >
                  <Sparkles className="h-4 w-4" />
                  Challenge Igris in Arena
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Book Footer Navigation matching ChronicleBookScreen buttons */}
        <div className="flex items-center justify-between border-t border-[#4c1d2f] bg-[#130812] px-6 py-3.5">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#4c1d2f] bg-[#210f24] px-3.5 py-2 text-xs font-semibold text-[#e9d5ff] transition hover:bg-[#311636] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" /> Prev
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                aria-label={`Go to page ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  page === i + 1 ? 'w-6 bg-[#dc2626]' : 'w-2 bg-[#4c1d2f] hover:bg-[#7c1d2e]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setPage((p) => Math.min(TOTAL_PAGES, p + 1))}
            disabled={page === TOTAL_PAGES}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#4c1d2f] bg-[#210f24] px-3.5 py-2 text-xs font-semibold text-[#e9d5ff] transition hover:bg-[#311636] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
