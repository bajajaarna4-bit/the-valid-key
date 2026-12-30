import React, { useMemo, useState } from 'react';
import { Activity, ArrowRight, Cpu, UserCheck } from 'lucide-react';
import { SCENE_6_FINSHIELD } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';

interface SceneProps {
  progress: number;
}

export const Scene6WhatWeBuild: React.FC<SceneProps> = ({ progress: _progress }) => {
  const { mode, setInspectedNode } = usePlayback();

  // Synthetic simulator state
  const [rpm, setRpm] = useState(18);
  const [newBenes, setNewBenes] = useState(2);
  const [payoutLakh, setPayoutLakh] = useState(4);

  const sim = useMemo(() => {
    const raw =
      Math.min(40, rpm * 0.65) +
      Math.min(35, newBenes * 4.5) +
      Math.min(35, payoutLakh * 1.4);
    const score = Math.min(99, Math.max(5, Math.round(raw)));
    const decision =
      score >= 70 ? 'Hold' : score >= 40 ? 'Verify' : 'Allow';
    return { score, decision };
  }, [rpm, newBenes, payoutLakh]);

  return (
    <div className="relative mx-auto flex min-h-[82vh] w-full max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
      <div className="text-center">
        <span className="inline-block rounded-full border border-teal-500/40 bg-teal-950/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-teal-300">
          {SCENE_6_FINSHIELD.badge}
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          WHAT WE BUILD: FinShield AI
        </h2>
      </div>

      {/* Pipeline Flow */}
      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-4">
        {/* 1. Inputs */}
        <div
          onClick={() =>
            mode === 'explore' &&
            setInspectedNode({
              title: 'Telemetry Inputs',
              body: 'Streams API logs, payment instructions, vendor access events, and account-link telemetry into one correlated view.',
              sourceId: 'our-analysis',
            })
          }
          className={`glass-panel rounded-2xl p-4 ${mode === 'explore' ? 'cursor-pointer hover:border-teal-400/50' : ''}`}
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-teal-400">
            01 · Data Streams
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SCENE_6_FINSHIELD.inputs.map((inp) => (
              <span
                key={inp}
                className="rounded-lg border border-slate-700 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-200"
              >
                {inp}
              </span>
            ))}
          </div>
        </div>

        {/* 2. Engines */}
        <div
          onClick={() =>
            mode === 'explore' &&
            setInspectedNode({
              title: 'Hybrid Detection Stack',
              body: 'Deterministic rules enforce hard ceilings; Isolation Forest flags unusual behaviour; XGBoost scores known patterns; Graph analysis uncovers mule networks.',
              sourceId: 'our-analysis',
            })
          }
          className={`glass-panel rounded-2xl p-4 lg:col-span-2 ${mode === 'explore' ? 'cursor-pointer hover:border-teal-400/50' : ''}`}
        >
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] uppercase tracking-wider text-teal-400">
              02 · Detection Engines
            </p>
            <Cpu className="h-4 w-4 text-teal-400" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {SCENE_6_FINSHIELD.engines.map((eng) => (
              <div
                key={eng.id}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5"
              >
                <p className="font-display text-xs font-semibold text-white">{eng.name}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{eng.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Outcome & Investigator Loop */}
        <div className="glass-panel rounded-2xl p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-teal-400">
            03 · Action & Feedback
          </p>
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-1.5 font-mono text-xs">
              <span className="rounded bg-teal-500/20 px-2 py-0.5 text-teal-300">Allow</span>
              <span className="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300">Verify</span>
              <span className="rounded bg-red-500/20 px-2 py-0.5 text-red-300">Hold</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-xs text-slate-200">
              <UserCheck className="h-4 w-4 shrink-0 text-teal-400" />
              <span>Human investigator</span>
              <ArrowRight className="h-3 w-3 text-slate-500" />
              <span className="text-teal-300">Feedback</span>
            </div>
          </div>
        </div>
      </div>

      {/* Synthetic Mini Demo */}
      <div className="mt-5 rounded-2xl border border-teal-500/30 bg-slate-950/80 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-teal-400" />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Simulated Risk Score Demo (Synthetic Data)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-slate-400">Simulated Score:</span>
            <span
              className={`rounded-lg px-3 py-1 font-mono text-sm font-bold ${
                sim.decision === 'Hold'
                  ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                  : sim.decision === 'Verify'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
              }`}
            >
              {sim.score} / 100 · {sim.decision}
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block">
            <div className="flex justify-between font-mono text-xs text-slate-300">
              <span>Requests / min</span>
              <span className="text-teal-300">{rpm}</span>
            </div>
            <input
              type="range"
              min={1}
              max={80}
              value={rpm}
              onChange={(e) => setRpm(Number(e.target.value))}
              className="mt-1.5 w-full accent-teal-400"
            />
          </label>

          <label className="block">
            <div className="flex justify-between font-mono text-xs text-slate-300">
              <span>New beneficiaries</span>
              <span className="text-teal-300">{newBenes}</span>
            </div>
            <input
              type="range"
              min={0}
              max={12}
              value={newBenes}
              onChange={(e) => setNewBenes(Number(e.target.value))}
              className="mt-1.5 w-full accent-teal-400"
            />
          </label>

          <label className="block">
            <div className="flex justify-between font-mono text-xs text-slate-300">
              <span>Payout amount (index)</span>
              <span className="text-teal-300">{payoutLakh}x</span>
            </div>
            <input
              type="range"
              min={1}
              max={25}
              value={payoutLakh}
              onChange={(e) => setPayoutLakh(Number(e.target.value))}
              className="mt-1.5 w-full accent-teal-400"
            />
          </label>
        </div>
      </div>

      <p className="mt-6 text-center font-display text-lg font-medium text-teal-200">
        “{SCENE_6_FINSHIELD.caption}”
      </p>
    </div>
  );
};
