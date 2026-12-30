import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ShieldAlert } from 'lucide-react';
import { SCENE_4_FINDINGS, SCENE_4_WHY_CHAIN } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';
import { SourceChip } from '../components/SourceChip';

interface SceneProps {
  progress: number;
}

export const Scene4WhyDefencesFail: React.FC<SceneProps> = ({ progress }) => {
  const { mode, setInspectedNode } = usePlayback();
  const [drillIndex, setDrillIndex] = useState(0);

  const visibleCount =
    mode === 'film'
      ? Math.min(SCENE_4_WHY_CHAIN.length, Math.max(1, Math.ceil(progress * 6)))
      : Math.max(drillIndex + 1, SCENE_4_WHY_CHAIN.length);

  const showFindings = mode === 'explore' || progress > 0.65;

  return (
    <div className="relative mx-auto flex min-h-[82vh] w-full max-w-5xl flex-col justify-center px-4 py-16 sm:px-6">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-red-400">
          Chapter 04 · Root Cause Drill-Down
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
          WHY DEFENCES FAIL
        </h2>
      </div>

      {/* Why? Drill-down Chain */}
      <div className="mx-auto mt-8 w-full max-w-2xl space-y-2.5">
        {SCENE_4_WHY_CHAIN.map((item, idx) => {
          const visible = idx < visibleCount;
          return (
            <motion.div
              key={item.id}
              initial={false}
              animate={{ opacity: visible ? 1 : 0.18, y: visible ? 0 : 8 }}
              onClick={() => {
                setDrillIndex(idx);
                if (mode === 'explore') {
                  setInspectedNode({
                    title: item.question,
                    body: item.answer,
                    sourceId: item.sourceId,
                    badge: item.badge ?? `WHY #${idx + 1}`,
                  });
                }
              }}
              style={{ marginLeft: `${Math.min(idx * 10, 32)}px` }}
              className={`glass-panel rounded-xl p-3.5 transition ${
                mode === 'explore' ? 'cursor-pointer hover:border-red-400/50' : ''
              } ${
                item.badge ? 'border-amber-500/50 bg-amber-950/15' : 'border-slate-800/80'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-red-300">
                  {item.question}
                </span>
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                      {item.badge}
                    </span>
                  )}
                  <SourceChip sourceId={item.sourceId} />
                </div>
              </div>
              <p className="mt-1.5 text-sm text-slate-200">{item.answer}</p>
              {idx < SCENE_4_WHY_CHAIN.length - 1 && (
                <ChevronDown className="mt-1 h-3.5 w-3.5 text-slate-600" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Three Delhi Police findings */}
      <motion.div
        animate={{ opacity: showFindings ? 1 : 0.15 }}
        className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {SCENE_4_FINDINGS.map((f) => (
          <div
            key={f.id}
            onClick={() => {
              if (mode === 'explore') {
                setInspectedNode({
                  title: f.label,
                  body: f.text,
                  sourceId: f.sourceId,
                  badge: 'IFSO DEC 2026',
                });
              }
            }}
            className={`rounded-xl border border-red-500/35 bg-red-950/20 p-4 ${
              mode === 'explore' ? 'cursor-pointer hover:border-red-400' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-red-300">
                <ShieldAlert className="h-3.5 w-3.5" />
                {f.label}
              </span>
              <SourceChip sourceId={f.sourceId} customLabel="IFSO" />
            </div>
            <p className="mt-2 text-sm font-medium text-white">{f.text}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
