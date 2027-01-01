import React, { useEffect, useState } from 'react';
import { BookOpen, Castle, Compass, Swords, Terminal } from 'lucide-react';
import { CastleMap } from './components/CastleMap';
import { ChronicleBook } from './components/ChronicleBook';
import { BossArena } from './components/BossArena';
import { CommandConsole } from './components/CommandConsole';
import { CodexPanels } from './components/CodexPanels';
import { ADVANCEMENTS, MOD_META, type SecretDoorSpec } from './data/modData';

type TabId = 'citadel' | 'arena' | 'chronicle' | 'commands' | 'codex';

const STORAGE_KEY = 'igris_citadel_progress_v2';

interface SavedProgress {
  portalIgnited: boolean;
  bossDefeated: boolean;
  unlockedAdvancements: Record<string, boolean>;
  discoveredDoors: Record<string, boolean>;
  equippedWeaponId: 'blood_red_greatsword' | 'shadow_marshal_greatsword';
}

const DEFAULT_PROGRESS: SavedProgress = {
  portalIgnited: false,
  bossDefeated: false,
  unlockedAdvancements: { root: true },
  discoveredDoors: {},
  equippedWeaponId: 'blood_red_greatsword',
};

export function App() {
  const [tab, setTab] = useState<TabId>('citadel');
  const [entryDoor, setEntryDoor] = useState<SecretDoorSpec | null>(null);
  const [toast, setToast] = useState<{ title: string; subtitle: string; icon: string } | null>(null);
  const [progress, setProgress] = useState<SavedProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const showToast = (title: string, subtitle: string, icon: string) => {
    setToast({ title, subtitle, icon });
    setTimeout(() => setToast(null), 4000);
  };

  const unlockAdvancement = (id: 'into_the_shadows' | 'blood_red_conqueror' | 'arise') => {
    setProgress((prev) => {
      if (prev.unlockedAdvancements[id]) return prev;
      const spec = ADVANCEMENTS.find((a) => a.id === id);
      if (spec) {
        showToast(spec.title, 'Advancement Made!', spec.icon);
      }
      return {
        ...prev,
        portalIgnited: id === 'into_the_shadows' ? true : prev.portalIgnited,
        bossDefeated: id === 'blood_red_conqueror' ? true : prev.bossDefeated,
        unlockedAdvancements: { ...prev.unlockedAdvancements, [id]: true },
      };
    });
  };

  const discoverDoor = (doorId: SecretDoorSpec['id']) => {
    setProgress((prev) => {
      if (prev.discoveredDoors[doorId]) return prev;
      showToast(
        doorId === 'west_crypt'
          ? 'West Crypt Passage'
          : doorId === 'east_armory'
          ? 'East Gargoyle Vault'
          : 'North Banner Tunnel',
        'Secret Door Discovered!',
        '/assets/item/abyssal_igniter.png'
      );
      return {
        ...prev,
        discoveredDoors: { ...prev.discoveredDoors, [doorId]: true },
      };
    });
  };

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'citadel', label: 'Grand Citadel', icon: <Castle className="h-4 w-4" /> },
    { id: 'arena', label: 'Boss Arena', icon: <Swords className="h-4 w-4" /> },
    { id: 'chronicle', label: 'Chronicle Book', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'commands', label: 'Arise & Commands', icon: <Terminal className="h-4 w-4" /> },
    { id: 'codex', label: 'Codex & Stats', icon: <Compass className="h-4 w-4" /> },
  ];

  const unlockedCount = Object.values(progress.unlockedAdvancements).filter(Boolean).length;
  const doorsCount = Object.values(progress.discoveredDoors).filter(Boolean).length;

  return (
    <div className="min-h-screen text-[#f3ecf8]">
      {/* Advancement / Secret Door Toast */}
      {toast && (
        <div className="fixed right-5 top-5 z-50 flex items-center gap-3 rounded-lg border-2 border-[#fbbf24] bg-[#1c0c19] px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.7)]">
          {toast.title === 'Into the Shadows' ? (
            <div className="portal-sprite h-8 w-8 rounded-sm" />
          ) : (
            <img src={toast.icon} alt="" className="pixelated h-8 w-8" />
          )}
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#fbbf24]">
              {toast.subtitle}
            </div>
            <div className="font-display text-sm font-bold text-white">{toast.title}</div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-[#3b1c35] bg-[#110716]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3.5">
            <div className="portal-sprite h-11 w-11 rounded-lg border border-[#7c1d2e] shadow-[0_0_20px_rgba(168,85,247,0.28)]" />
            <div>
              <h1 className="font-display text-xl font-extrabold tracking-wide text-[#f8fafc] sm:text-2xl">
                {MOD_META.displayName}
              </h1>
              <p className="font-mono text-[11px] text-[#c084fc]">
                v{MOD_META.version} · 3-Block-Tall Igris · Enlarged Citadel &amp; Secret Doors
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <div className="rounded-lg border border-[#4c1d2f] bg-[#1a0b1d] px-3 py-1.5 text-[#c4b5fd]">
              Secret Doors: <strong className="text-white">{doorsCount}/3</strong>
            </div>
            <div className="rounded-lg border border-[#4c1d2f] bg-[#1a0b1d] px-3 py-1.5 text-[#fde68a]">
              Advancements: <strong>{unlockedCount}/{ADVANCEMENTS.length}</strong>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav className="flex gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'border-[#dc2626] text-white'
                      : 'border-transparent text-[#cbbad8] hover:border-[#6b21a8] hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6">
        {tab === 'citadel' && (
          <CastleMap
            discoveredDoors={progress.discoveredDoors}
            onEnterViaDoor={(door) => {
              discoverDoor(door.id);
              setEntryDoor(door);
              unlockAdvancement('into_the_shadows');
              setTab('arena');
            }}
            onEnterArenaMain={() => {
              setEntryDoor(null);
              unlockAdvancement('into_the_shadows');
              setTab('arena');
            }}
          />
        )}

        {tab === 'arena' && (
          <BossArena
            equippedWeaponId={progress.equippedWeaponId}
            onEquipWeapon={(id) => setProgress((prev) => ({ ...prev, equippedWeaponId: id }))}
            onDefeatBoss={() => unlockAdvancement('blood_red_conqueror')}
            onOpenCommands={() => setTab('commands')}
            initialDoor={entryDoor}
            discoveredDoors={progress.discoveredDoors}
            onDiscoverDoor={discoverDoor}
          />
        )}

        {tab === 'chronicle' && (
          <ChronicleBook
            portalIgnited={progress.portalIgnited}
            onIgnitePortal={() => unlockAdvancement('into_the_shadows')}
            onOpenArena={() => {
              unlockAdvancement('into_the_shadows');
              setTab('arena');
            }}
            onOpenCommands={() => setTab('commands')}
          />
        )}

        {tab === 'commands' && (
          <CommandConsole
            bossDefeated={progress.bossDefeated}
            onSummonArise={() => unlockAdvancement('arise')}
          />
        )}

        {tab === 'codex' && (
          <CodexPanels
            unlockedAdvancements={progress.unlockedAdvancements}
            equippedWeaponId={progress.equippedWeaponId}
            onEquipWeapon={(id) => setProgress((prev) => ({ ...prev, equippedWeaponId: id }))}
          />
        )}
      </main>
    </div>
  );
}

export default App;
