import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ShieldOff } from 'lucide-react';
import { SCENE_5_CONTROLS } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';
import { SourceChip } from '../components/SourceChip';

interface SceneProps {
  progress: number;
}

export const Scene5HowWeStopIt: React.FC<SceneProps> = ({ progress }) => {
  const { mode, setInspectedNode } = usePlayback();
  const [controlsOn, setControlsOn] = useState(true);

  const closedCount =
    mode === 'film'
      ? Math.min(SCENE_5_CONTROLS.length, Math.ceil(progress * SCENE_5_CONTROLS.length))
      : SCENE_5_CONTROLS.length;

  return (
    <div className="relative mx-auto flex min-h-[82vh] w-full max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-teal-400">
          Chapter 05 · Defence in Depth
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          HOW WE STOP IT
        </h2>
      </div>

      {/* Interactive Controls OFF / ON Simulation */}
      <div className="mx-auto mt-6 w-full max-w-3xl rounded-2xl border border-slate-800 bg-slate-950/75 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
              Illustrative simulation
            </span>
            <p className="mt-1 text-xs text-slate-400">
              Toggle controls to see how an unauthorized payout request behaves.
            </p>
          </div>

          <div className="flex rounded-lg border border-slate-700 bg-slate-900 p-1">
            <button
              type="button"
              onClick={() => setControlsOn(false)}
              className={`rounded-md px-3 py-1 font-mono text-xs transition ${
                !controlsOn
                  ? 'bg-red-500/25 text-red-200 border border-red-500/50'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Controls OFF
            </button>
            <button
              type="button"
              onClick={() => setControlsOn(true)}
              className={`rounded-md px-3 py-1 font-mono text-xs transition ${
                controlsOn
                  ? 'bg-teal-500/25 text-teal-200 border border-teal-500/50'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Controls ON
            </button>
          </div>
        </div>

        {/* Animated Packet Track */}
        <div className="relative mt-4 flex h-12 items-center overflow-hidden rounded-xl border border-slate-800 bg-slate-900/80 px-4">
          <div className="h-[2px] w-full bg-slate-700" />
          {/* Shield barrier at center */}
          <div
            className={`absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition ${
              controlsOn
                ? 'border-teal-400 bg-teal-950/90 text-teal-300 shadow-[0_0_20px_rgba(20,184,166,0.5)]'
                : 'border-slate-700 bg-slate-900 text-slate-500'
            }`}
          >
            {controlsOn ? (
              <>
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>BLOCKED</span>
              </>
            ) : (
              <>
                <ShieldOff className="h-3.5 w-3.5 text-red-400" />
                <span className="text-red-300">UNCHECKED</span>
              </>
            )}
          </div>

          {/* Red packet */}
          <motion.div
            key={controlsOn ? 'on' : 'off'}
            initial={{ left: '4%' }}
            animate={{ left: controlsOn ? '43%' : '92%' }}
            transition={{ duration: controlsOn ? 0.9 : 1.8, repeat: Infinity, repeatDelay: 0.6 }}
            className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-red-500 shadow-[0_0_14px_#ef4444]"
          />
        </div>
      </div>

      {/* Six Shield Stages */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SCENE_5_CONTROLS.map((ctrl, idx) => {
          const active = controlsOn && idx < closedCount;
          return (
            <motion.div
              key={ctrl.id}
              animate={{ opacity: active ? 1 : 0.45 }}
              onClick={() => {
                if (mode === 'explore') {
                  setInspectedNode({
                    title: `${ctrl.stage} Controls`,
                    body: ctrl.controls,
                    sourceId: ctrl.sourceId,
                    badge: 'SHIELD',
                  });
                }
              }}
              className={`glass-panel rounded-2xl p-4 transition ${
                mode === 'explore' ? 'cursor-pointer hover:border-teal-400/60' : ''
              } ${
                active ? 'border-teal-500/45 glow-teal' : 'border-slate-800/80'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    className={`h-4 w-4 ${active ? 'text-teal-400' : 'text-slate-600'}`}
                  />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-300">
                    {ctrl.stage}
                  </span>
                </div>
                <SourceChip sourceId={ctrl.sourceId} customLabel="CERT-In 0046" />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{ctrl.controls}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
