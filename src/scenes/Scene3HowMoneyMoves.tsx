import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, KeyRound } from 'lucide-react';
import { CORE_LINE, SCENE_3_PIPELINE } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';
import { SourceChip } from '../components/SourceChip';

interface SceneProps {
  progress: number;
}

export const Scene3HowMoneyMoves: React.FC<SceneProps> = ({ progress }) => {
  const { mode, setInspectedNode } = usePlayback();
  const steps = SCENE_3_PIPELINE.attackSteps;
  const activeStepIdx =
    mode === 'film' ? Math.min(steps.length - 1, Math.floor(progress * steps.length)) : steps.length - 1;

  return (
    <div className="relative mx-auto flex min-h-[82vh] w-full max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-red-400">
          Chapter 03 · The Bypass
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          HOW MONEY MOVES
        </h2>
      </div>

      {/* Normal Road: 5 Checkpoint Gates */}
      <div className="mt-8 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-teal-400">
            Normal Lending Road (5 Checkpoint Gates)
          </span>
          <span className="font-mono text-[11px] text-slate-400">Bypassed by red packet</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {SCENE_3_PIPELINE.normalGates.map((gate, i) => (
            <div
              key={gate.id}
              className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2.5 opacity-60"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-500/60" />
              <div className="min-w-0">
                <span className="block font-mono text-[10px] text-slate-500">GATE 0{i + 1}</span>
                <span className="block truncate text-xs font-medium text-slate-300">
                  {gate.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Continuous Animated Bypass Pipeline */}
      <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-950/10 p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-red-400" />
            <span className="font-mono text-xs uppercase tracking-wider text-red-300">
              Attack Pipeline (Conceptual)
            </span>
          </div>
          <SourceChip sourceId="delhi-police-ifso" />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-3">
          {steps.map((step, idx) => {
            const reached = mode === 'explore' || idx <= activeStepIdx;
            const isCurrent = mode === 'film' && idx === activeStepIdx;
            const isKeyMoment = step.id === 's-server';

            return (
              <motion.button
                key={step.id}
                type="button"
                animate={{
                  opacity: reached ? 1 : 0.22,
                  scale: isCurrent ? 1.02 : 1,
                }}
                onClick={() => {
                  if (mode === 'explore') {
                    setInspectedNode({
                      title: step.label,
                      body: step.detail,
                      sourceId: step.sourceId,
                      badge: `STEP 0${idx + 1}`,
                    });
                  }
                }}
                className={`flex items-start gap-3 rounded-xl border p-3 text-left transition ${
                  isCurrent
                    ? 'border-red-400 bg-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.25)]'
                    : isKeyMoment && reached
                      ? 'border-amber-500/60 bg-amber-950/25'
                      : reached
                        ? 'border-red-500/30 bg-slate-900/70 hover:border-red-400/50'
                        : 'border-slate-800/60 bg-slate-950/40'
                }`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/20 font-mono text-[10px] font-bold text-red-300">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium leading-snug text-slate-100">{step.label}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Recurring Core Line */}
      <div className="mt-6 flex items-center justify-center gap-2 text-center">
        <KeyRound className="h-4 w-4 text-red-400" />
        <p className="font-display text-base font-semibold text-white sm:text-lg">
          “{CORE_LINE}”
        </p>
      </div>
    </div>
  );
};
