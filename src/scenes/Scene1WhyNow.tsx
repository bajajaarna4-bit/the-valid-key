import React from 'react';
import { motion } from 'framer-motion';
import { SCENE_1_CAPTION, SCENE_1_FORCES } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';
import { SourceChip } from '../components/SourceChip';

interface SceneProps {
  progress: number;
}

export const Scene1WhyNow: React.FC<SceneProps> = ({ progress }) => {
  const { mode, setInspectedNode } = usePlayback();

  // In Film mode, forces orbit in and converge at the center as progress approaches 0.8
  const converge = mode === 'film' ? Math.min(1, progress * 1.35) : 1;
  const activeIdx = mode === 'film' ? Math.min(3, Math.floor(progress * 4)) : -1;

  return (
    <div className="relative mx-auto flex min-h-[82vh] w-full max-w-5xl flex-col items-center justify-center px-4 py-16 sm:px-6">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-red-400">
          Chapter 01 · Convergence
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          WHY NOW
        </h2>
      </div>

      {/* Four Orbiting -> Colliding Forces */}
      <div className="relative mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        {SCENE_1_FORCES.map((force, idx) => {
          const isHighlighted = mode === 'film' && idx === activeIdx;
          const revealed = mode === 'explore' || progress >= idx * 0.18;

          return (
            <motion.div
              key={force.id}
              initial={false}
              animate={{
                opacity: revealed ? 1 : 0.2,
                scale: isHighlighted ? 1.02 : 0.98 + converge * 0.02,
              }}
              transition={{ duration: 0.4 }}
              onClick={() => {
                if (mode === 'explore') {
                  setInspectedNode({
                    title: force.headline,
                    body: force.detail,
                    sourceId: force.sourceId,
                    badge: force.label,
                  });
                }
              }}
              className={`glass-panel rounded-2xl p-5 transition ${
                mode === 'explore' ? 'cursor-pointer hover:border-red-400/50' : ''
              } ${
                isHighlighted
                  ? 'border-red-500/60 shadow-[0_0_30px_rgba(239,68,68,0.2)]'
                  : 'border-slate-800/80'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-widest text-red-400">
                  {force.label}
                </span>
                <SourceChip sourceId={force.sourceId} customLabel={force.sourceNote} />
              </div>
              <p className="mt-3 font-display text-lg font-medium leading-snug text-white">
                {force.headline}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Core collision caption */}
      <motion.div
        animate={{ opacity: mode === 'explore' || progress > 0.7 ? 1 : 0.35 }}
        className="mt-8 rounded-full border border-amber-500/40 bg-amber-950/25 px-5 py-2 text-center"
      >
        <p className="font-display text-sm font-medium text-amber-200 sm:text-base">
          “{SCENE_1_CAPTION}”
        </p>
      </motion.div>
    </div>
  );
};
