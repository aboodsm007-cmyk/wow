import React from 'react';
import { CheckCircle2, Globe2, Lock, Swords } from 'lucide-react';
import { ADVANCEMENTS, ATTACKS, MOD_META, WEAPONS } from '../data/modData';

interface CodexPanelsProps {
  unlockedAdvancements: Record<string, boolean>;
  equippedWeaponId: string;
  onEquipWeapon: (id: 'blood_red_greatsword' | 'shadow_marshal_greatsword') => void;
}

export const CodexPanels: React.FC<CodexPanelsProps> = ({
  unlockedAdvancements,
  equippedWeaponId,
  onEquipWeapon,
}) => {
  return (
    <div className="space-y-8">
      {/* Advancements Row */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold tracking-wide text-[#f3e8ff]">
            Advancement Tree
          </h3>
          <span className="font-mono text-xs text-[#a78bfa]">
            {Object.values(unlockedAdvancements).filter(Boolean).length} / {ADVANCEMENTS.length}{' '}
            Unlocked
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANCEMENTS.map((adv) => {
            const done = !!unlockedAdvancements[adv.id];
            const isPortal = adv.id === 'into_the_shadows';
            return (
              <div
                key={adv.id}
                className={`rounded-xl border p-4 transition ${
                  done
                    ? 'border-[#fbbf24]/70 bg-[#23121b] shadow-[0_0_20px_rgba(251,191,36,0.12)]'
                    : 'border-[#3b214d] bg-[#140a1d]/80 opacity-80'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg border ${
                      done
                        ? 'border-[#fbbf24] bg-[#361c12]'
                        : 'border-[#4c2863] bg-[#1f102b]'
                    }`}
                  >
                    {isPortal ? (
                      <div className="portal-sprite h-7 w-7 rounded-sm" />
                    ) : (
                      <img src={adv.icon} alt={adv.title} className="pixelated h-7 w-7" />
                    )}
                  </div>
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 text-[#fbbf24]" />
                  ) : (
                    <Lock className="h-4 w-4 text-[#6b7280]" />
                  )}
                </div>
                <div className="mt-3">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-sm font-bold text-[#f8fafc]">
                      {adv.title}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#cbbad8]">{adv.description}</p>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-wider text-[#a78bfa]">
                    {adv.frame} · {adv.trigger}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Weapon Capabilities (Exact JSON from capabilities/weapons/) */}
      <section>
        <div className="mb-3 flex items-center gap-2">
          <Swords className="h-4 w-4 text-[#ef4444]" />
          <h3 className="font-display text-lg font-bold tracking-wide text-[#f3e8ff]">
            Epic Fight Greatsword Capabilities
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {WEAPONS.map((w) => {
            const active = equippedWeaponId === w.id;
            return (
              <div
                key={w.id}
                className={`rounded-xl border p-5 transition ${
                  active
                    ? 'border-[#fbbf24] bg-[#210f20]'
                    : 'border-[#3b214d] bg-[#140a1d] hover:border-[#6b21a8]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-lg border"
                      style={{ borderColor: w.accent, backgroundColor: '#120718' }}
                    >
                      <img src={w.icon} alt={w.name} className="pixelated h-8 w-8" />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-[#f8fafc]">{w.name}</h4>
                      <p className="text-xs italic text-[#c4b5fd]">{w.tooltip}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onEquipWeapon(w.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#fbbf24] text-[#1a0a10]'
                        : 'border border-[#581c87] bg-[#2e1065] text-[#f3e8ff] hover:bg-[#4c1d95]'
                    }`}
                  >
                    {active ? 'Equipped' : 'Equip'}
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {[
                    ['Armor Neg.', `${w.armorNegation}%`],
                    ['Impact', `${w.impact}`],
                    ['Max Strikes', `${w.maxStrikes}`],
                    ['Speed Bonus', `${w.speedBonus > 0 ? '+' : ''}${w.speedBonus}`],
                    ['Damage Bonus', `+${w.damageBonus}`],
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      className="rounded border border-[#3b214d] bg-[#0e0616] px-2.5 py-2 text-center"
                    >
                      <div className="text-[10px] uppercase tracking-wider text-[#9ca3af]">
                        {label}
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-bold text-[#f8fafc]">{val}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Attack Catalog */}
      <section>
        <h3 className="mb-3 font-display text-lg font-bold tracking-wide text-[#f3e8ff]">
          Igris Moveset (IgrisAttackType)
        </h3>
        <div className="overflow-x-auto rounded-xl border border-[#3b214d] bg-[#140a1d]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#3b214d] bg-[#1b0d29] font-mono text-[11px] uppercase text-[#c084fc]">
              <tr>
                <th className="px-4 py-3">Attack</th>
                <th className="px-4 py-3">Phase</th>
                <th className="px-4 py-3">Damage</th>
                <th className="px-4 py-3">Knockback</th>
                <th className="px-4 py-3">Wall Slam</th>
                <th className="px-4 py-3">Behavior</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a153a] text-[#e5daf0]">
              {ATTACKS.map((atk) => (
                <tr key={atk.id} className="hover:bg-[#1d0f2b]">
                  <td className="px-4 py-3 font-semibold text-[#f8fafc]">
                    {atk.name}
                    <div className="font-mono text-[10px] font-normal text-[#a78bfa]">{atk.id}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        atk.phase === 'Phase 2'
                          ? 'bg-[#581c87]/60 text-[#e9d5ff]'
                          : 'bg-[#7f1d1d]/50 text-[#fecaca]'
                      }`}
                    >
                      {atk.phase}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono">{atk.damage}</td>
                  <td className="px-4 py-3 font-mono">{atk.knockback.toFixed(1)}×</td>
                  <td className="px-4 py-3 font-mono text-[#fca5a5]">
                    {atk.wallSlamBonus > 0 ? `+${atk.wallSlamBonus}` : '—'}
                  </td>
                  <td className="px-4 py-3 text-[#cbbad8]">{atk.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Dimension & Dependencies */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#3b214d] bg-[#140a1d] p-5">
          <div className="mb-3 flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-[#c084fc]" />
            <h3 className="font-display text-base font-bold text-[#f3e8ff]">
              Blood-Red Citadel Dimension
            </h3>
          </div>
          <dl className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded bg-[#0e0616] p-2.5">
              <dt className="text-[#9ca3af]">Dimension ID</dt>
              <dd className="mt-0.5 font-mono text-[#e9d5ff]">{MOD_META.dimension.id}</dd>
            </div>
            <div className="rounded bg-[#0e0616] p-2.5">
              <dt className="text-[#9ca3af]">Biome</dt>
              <dd className="mt-0.5 font-mono text-[#e9d5ff]">blood_red_citadel</dd>
            </div>
            <div className="rounded bg-[#0e0616] p-2.5">
              <dt className="text-[#9ca3af]">Fixed Time / Light</dt>
              <dd className="mt-0.5 font-mono text-[#e9d5ff]">
                {MOD_META.dimension.fixedTime} · {MOD_META.dimension.ambientLight}
              </dd>
            </div>
            <div className="rounded bg-[#0e0616] p-2.5">
              <dt className="text-[#9ca3af]">Height Range</dt>
              <dd className="mt-0.5 font-mono text-[#e9d5ff]">
                Y {MOD_META.dimension.minY} → {MOD_META.dimension.height + MOD_META.dimension.minY}
              </dd>
            </div>
            <div className="col-span-2 rounded bg-[#0e0616] p-2.5">
              <dt className="mb-1.5 text-[#9ca3af]">Palette (Biome Effects)</dt>
              <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                {[
                  ['Sky', MOD_META.dimension.skyColor],
                  ['Fog', MOD_META.dimension.fogColor],
                  ['Water', MOD_META.dimension.waterColor],
                  ['Water Fog', MOD_META.dimension.waterFogColor],
                ].map(([label, hex]) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded border border-white/10 px-2 py-1"
                  >
                    <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: hex }} />
                    {label}: {hex}
                  </span>
                ))}
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-[#3b214d] bg-[#140a1d] p-5">
          <h3 className="mb-3 font-display text-base font-bold text-[#f3e8ff]">
            Mod Manifest &amp; Dependencies
          </h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between rounded bg-[#0e0616] px-3 py-2">
              <span className="text-[#9ca3af]">Archive</span>
              <span className="font-mono text-[#e9d5ff]">igris_citadel-1.0.0-halved-v2.jar</span>
            </div>
            <div className="flex justify-between rounded bg-[#0e0616] px-3 py-2">
              <span className="text-[#9ca3af]">Author / License</span>
              <span className="font-mono text-[#e9d5ff]">
                {MOD_META.authors} · {MOD_META.license}
              </span>
            </div>
            <div className="pt-1">
              {MOD_META.dependencies.map((dep) => (
                <div
                  key={dep.name}
                  className="mb-1.5 flex items-center justify-between rounded border border-[#2a153a] bg-[#0e0616] px-3 py-2"
                >
                  <span className="font-medium text-[#f8fafc]">{dep.name}</span>
                  <div className="flex items-center gap-2 font-mono text-[10px]">
                    <span className="text-[#c4b5fd]">{dep.range}</span>
                    <span
                      className={
                        dep.required ? 'text-[#f87171]' : 'text-[#38bdf8]'
                      }
                    >
                      {dep.required ? 'required' : 'optional'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
