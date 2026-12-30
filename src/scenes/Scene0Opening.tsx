import React, { lazy } from 'react';
import { motion } from 'framer-motion';
import { KeyRound, ArrowRight } from 'lucide-react';
import { SCENE_0, SITE_META } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';
import { SceneCanvas } from '../components/three/SceneCanvas';

const Scene0Key3D = lazy(() =>
  import('../components/three/Scene0Key3D').then((m) => ({ default: m.Scene0Key3D }))
);

interface SceneProps {
  progress: number;
}

const Key2DFallback: React.FC<{ progress: number }> = ({ progress }) => (
  <div className="flex h-full w-full items-center justify-center">
    <div className="relative flex items-center justify-center">
      <div
        className="absolute h-64 w-64 rounded-full border border-teal-500/30 transition-transform duration-500"
        style={{ transform: `scale(${1 + progress * 0.6})` }}
      />
      <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-red-500/40 bg-red-950/30 shadow-[0_0_40px_rgba(239,68,68,0.3)]">
        <KeyRound className="h-10 w-10 text-red-400" />
      </div>
    </div>
  </div>
);

export const Scene0Opening: React.FC<SceneProps> = ({ progress }) => {
  const { mode, nextChapter, setInspectedNode } = usePlayback();

  return (
    <div className="relative flex min-h-[82vh] w-full flex-col items-center justify-center overflow-hidden px-6 py-16">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-85">
        <SceneCanvas
          cameraPos={[0, 0, 5.4]}
          fallback={<Key2DFallback progress={progress} />}
        >
          <Scene0Key3D progress={progress} />
        </SceneCanvas>
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-xs uppercase tracking-[0.28em] text-red-400"
        >
          {SITE_META.audience}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-4 font-display text-5xl font-bold tracking-tight text-white sm:text-7xl"
        >
          {SITE_META.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-3 text-base text-slate-300 sm:text-lg"
        >
          {SCENE_0.subtitle}
        </motion.p>

        <motion.button
          type="button"
          onClick={() => {
            if (mode === 'explore') {
              setInspectedNode({
                title: 'The Core Premise',
                body: 'When an attacker uses genuine credentials from a trusted server, perimeter checks treat the instruction as legitimate.',
                sourceId: 'delhi-police-ifso',
              });
            } else {
              nextChapter();
            }
          }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-panel glow-red mx-auto mt-10 block max-w-xl rounded-2xl px-6 py-5 text-left transition hover:border-red-400/50"
        >
          <p className="font-display text-lg font-medium leading-snug text-slate-100 sm:text-2xl">
            “{SCENE_0.hook}”
          </p>
          <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span>{mode === 'explore' ? 'Click to inspect premise' : '01 · Why Now'}</span>
            <ArrowRight className="h-3.5 w-3.5 text-red-400" />
          </div>
        </motion.button>
      </div>
    </div>
  );
};
