import React, { useState } from 'react';
import { Send, Sparkles, Terminal } from 'lucide-react';
import { COMMAND_HELP, IGRIS_ARTWORK, type IgrisModeId } from '../data/modData';

interface CommandConsoleProps {
  bossDefeated: boolean;
  onSummonArise: () => void;
}

interface LogLine {
  id: number;
  kind: 'cmd' | 'ok' | 'err' | 'arise';
  text: string;
}

const KNOWN_ENTITIES = [
  'warden',
  'wither',
  'ender_dragon',
  'zombie',
  'skeleton',
  'creeper',
  'piglin',
  'steve',
  'alex',
  'ignis',
];

export const CommandConsole: React.FC<CommandConsoleProps> = ({
  bossDefeated,
  onSummonArise,
}) => {
  const [summonedPhase, setSummonedPhase] = useState<1 | 2 | null>(null);
  const [mode, setMode] = useState<IgrisModeId>('defensive');
  const [order, setOrder] = useState<'follow' | 'stay' | 'attack'>('follow');
  const [target, setTarget] = useState<string>('');
  const [input, setInput] = useState('/igris ');
  const [logs, setLogs] = useState<LogLine[]>([
    {
      id: 1,
      kind: 'ok',
      text: 'Igris Command Console ready. Use a Spawn Egg above or run /igris commands.',
    },
  ]);

  const pushLog = (kind: LogLine['kind'], text: string) => {
    setLogs((prev) => [...prev.slice(-14), { id: Date.now() + Math.random(), kind, text }]);
  };

  const summon = (phase: 1 | 2) => {
    setSummonedPhase(phase);
    setOrder('follow');
    setTarget('');
    onSummonArise();
    pushLog(
      'arise',
      `ARISE! Igris (${phase === 2 ? 'Shadow Marshal' : 'Blood-Red'}) answers your call.`
    );
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    pushLog('cmd', trimmed);

    const parts = trimmed.split(/\s+/);
    if (parts[0].toLowerCase() !== '/igris') {
      pushLog('err', 'Commands must start with /igris (attack | follow | stay | mode).');
      return;
    }

    const sub = (parts[1] ?? '').toLowerCase();

    if (sub === 'mode') {
      const val = (parts[2] ?? '').toLowerCase();
      if (val === 'aggressive' || val === 'defensive' || val === 'passive') {
        setMode(val);
        if (val === 'passive') setTarget('');
        if (summonedPhase) {
          pushLog('ok', `Igris combat mode set to: ${val}`);
        } else {
          pushLog('ok', `No active Igris nearby. Default mode saved as: ${val}`);
        }
      } else {
        pushLog('err', 'Invalid mode! Choose: aggressive, defensive, or passive.');
      }
      return;
    }

    if (!summonedPhase) {
      pushLog('err', 'You have no active summoned Igris nearby.');
      return;
    }

    if (sub === 'follow') {
      setOrder('follow');
      setTarget('');
      pushLog('ok', 'Igris is now following you.');
    } else if (sub === 'stay') {
      setOrder('stay');
      setTarget('');
      pushLog('ok', 'Igris is holding and guarding this position.');
    } else if (sub === 'attack') {
      const rawTarget = parts.slice(2).join(' ').trim();
      if (!rawTarget) {
        pushLog('err', 'Usage: /igris attack <entity|player>');
        return;
      }
      if (rawTarget.toLowerCase() === 'me' || rawTarget.toLowerCase() === 'self') {
        pushLog('err', 'Igris refuses to strike his own master.');
        return;
      }
      if (KNOWN_ENTITIES.includes(rawTarget.toLowerCase()) || rawTarget.includes(':')) {
        setOrder('attack');
        setTarget(rawTarget);
        pushLog('ok', `Igris ordered to hunt: ${rawTarget}`);
      } else {
        pushLog('err', `Unknown player or entity type: ${rawTarget}`);
      }
    } else {
      pushLog('err', 'Unknown subcommand. Try: attack, follow, stay, or mode.');
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      {/* Left: Spawn Eggs & Tactical State */}
      <div className="space-y-4 lg:col-span-2">
        <div className="rounded-xl border border-[#4c1d2f] bg-[#140914] p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-[#f3e8ff]">Arise Summon Eggs</h3>
            <span className="font-mono text-[10px] uppercase text-[#a78bfa]">
              {bossDefeated ? 'Earned from Boss' : 'Sandbox Ready'}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#cbbad8]">
            Summon a balanced, tamed Igris bound to you to test <code>/igris</code> controls.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              onClick={() => summon(1)}
              className={`flex flex-col items-center rounded-xl border p-3.5 transition ${
                summonedPhase === 1
                  ? 'border-[#ef4444] bg-[#2a0c14]'
                  : 'border-[#4c1d2f] bg-[#1b0c1d] hover:border-[#dc2626]'
              }`}
            >
              <img
                src="/assets/item/igris_phase1_spawn_egg.png"
                alt="Phase 1 Spawn Egg"
                className="pixelated h-11 w-11"
              />
              <span className="mt-2 text-xs font-bold text-[#fca5a5]">Phase 1 Egg</span>
              <span className="text-[10px] text-[#d6c7e2]">Blood-Red</span>
            </button>

            <button
              onClick={() => summon(2)}
              className={`flex flex-col items-center rounded-xl border p-3.5 transition ${
                summonedPhase === 2
                  ? 'border-[#a855f7] bg-[#240c33]'
                  : 'border-[#4c1d2f] bg-[#1b0c1d] hover:border-[#9333ea]'
              }`}
            >
              <img
                src="/assets/item/igris_phase2_spawn_egg.png"
                alt="Phase 2 Spawn Egg"
                className="pixelated h-11 w-11"
              />
              <span className="mt-2 text-xs font-bold text-[#e9d5ff]">Phase 2 Egg</span>
              <span className="text-[10px] text-[#d6c7e2]">Shadow Marshal</span>
            </button>
          </div>
        </div>

        {/* Bound Igris Live Status */}
        <div className="rounded-xl border border-[#3b214d] bg-[#12081c] p-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#c084fc]" />
            <h4 className="font-display text-sm font-bold text-[#f8fafc]">Bound Summon Status</h4>
          </div>
          {summonedPhase && (
            <div className="mt-3 overflow-hidden rounded-lg border border-white/15">
              <img
                src={summonedPhase === 2 ? IGRIS_ARTWORK.phase2 : IGRIS_ARTWORK.phase1}
                alt={`Summoned Igris Phase ${summonedPhase}`}
                className="h-32 w-full object-cover object-top"
              />
            </div>
          )}
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between rounded bg-[#0a0410] px-3 py-2">
              <span className="text-[#9ca3af]">Active Summon</span>
              <span className="font-mono font-semibold text-[#e9d5ff]">
                {summonedPhase
                  ? `Master's Igris [${summonedPhase === 2 ? 'Shadow Marshal' : 'Blood-Red'}]`
                  : 'None'}
              </span>
            </div>
            <div className="flex justify-between rounded bg-[#0a0410] px-3 py-2">
              <span className="text-[#9ca3af]">Behavior Mode</span>
              <span className="font-mono uppercase text-[#fbbf24]">{mode}</span>
            </div>
            <div className="flex justify-between rounded bg-[#0a0410] px-3 py-2">
              <span className="text-[#9ca3af]">Current Order</span>
              <span className="font-mono uppercase text-[#38bdf8]">
                {order}
                {target ? ` → ${target}` : ''}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {[
              '/igris follow',
              '/igris stay',
              '/igris attack warden',
              '/igris attack ignis',
              '/igris mode aggressive',
              '/igris mode defensive',
              '/igris mode passive',
            ].map((cmd) => (
              <button
                key={cmd}
                onClick={() => runCommand(cmd)}
                className="rounded border border-[#4c2863] bg-[#1d0e2b] px-2 py-1 font-mono text-[10px] text-[#e9d5ff] transition hover:border-[#a855f7] hover:bg-[#2c1540]"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Interactive Terminal & Help */}
      <div className="space-y-4 lg:col-span-3">
        <div className="overflow-hidden rounded-xl border border-[#4c1d2f] bg-[#0c0512] shadow-xl">
          <div className="flex items-center gap-2 border-b border-[#3b214d] bg-[#160921] px-4 py-2.5">
            <Terminal className="h-4 w-4 text-[#a855f7]" />
            <span className="font-mono text-xs font-semibold text-[#e9d5ff]">
              /igris Command Console (IgrisCommand.java)
            </span>
          </div>

          <div className="h-72 space-y-1.5 overflow-y-auto p-4 font-mono text-xs">
            {logs.map((entry) => (
              <div
                key={entry.id}
                className={
                  entry.kind === 'cmd'
                    ? 'text-[#fbbf24]'
                    : entry.kind === 'err'
                    ? 'text-[#f87171]'
                    : entry.kind === 'arise'
                    ? 'font-bold text-[#c084fc]'
                    : 'text-[#86efac]'
                }
              >
                {entry.kind === 'cmd' ? `> ${entry.text}` : entry.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
              setInput('/igris ');
            }}
            className="flex border-t border-[#3b214d] bg-[#12071b] p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="/igris attack warden"
              className="flex-1 bg-transparent px-2 font-mono text-xs text-white outline-none placeholder:text-[#6b7280]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#7e22ce] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#9333ea]"
            >
              <Send className="h-3.5 w-3.5" /> Run
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {COMMAND_HELP.map((item) => (
            <div
              key={item.cmd}
              className="rounded-lg border border-[#3b214d] bg-[#140a1d] p-3 text-xs"
            >
              <code className="font-mono font-semibold text-[#fbbf24]">{item.cmd}</code>
              <p className="mt-1 text-[#cbbad8]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
