import React, { lazy, useState } from 'react';
import { DoorOpen } from 'lucide-react';
import { SCENE_2_DOORS } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';
import { SourceChip } from '../components/SourceChip';
import { SceneCanvas } from '../components/three/SceneCanvas';

const Scene2City3D = lazy(() =>
  import('../components/three/Scene2City3D').then((m) => ({ default: m.Scene2City3D }))
);

interface SceneProps {
  progress: number;
}

const City2DFallback: React.FC<{ activeIndex: number }> = ({ activeIndex }) => (
  <div className="flex h-full w-full items-end justify-center gap-3 pb-10 opacity-40">
    {SCENE_2_DOORS.map((d, i) => (
      <div
        key={d.id}
        className={`w-10 rounded-t-md border transition-all duration-300 ${
          i <= activeIndex
            ? d.isExtra
              ? 'h-44 border-amber-400 bg-amber-500/20'
              : 'h-36 border-red-500 bg-red-500/20'
            : 'h-24 border-slate-700 bg-slate-900'
        }`}
      />
    ))}
  </div>
);

export const Scene2HowTheyGetIn: React.FC<SceneProps> = ({ progress }) => {
  const { mode, setInspectedNode } = usePlayback();
  const [selectedDoor, setSelectedDoor] = useState(0);

  const activeIndex =
    mode === 'film'
      ? Math.min(SCENE_2_DOORS.length - 1, Math.floor(progress * SCENE_2_DOORS.length))
      : selectedDoor;

  const activeDoor = SCENE_2_DOORS[activeIndex];

  return (
    <div className="relative mx-auto flex min-h-[82vh] w-full max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
      {/* 3D Server City Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-65">
        <SceneCanvas
          cameraPos={[0, 1.2, 6.2]}
          fallback={<City2DFallback activeIndex={activeIndex} />}
        >
          <Scene2City3D activeDoorIndex={activeIndex} />
        </SceneCanvas>
      </div>

      <div className="relative z-10">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-red-400">
            Chapter 02 · Initial Access
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            HOW THEY GET IN
          </h2>
        </div>

        {/* Focused Active Door Spotlight (under 25 words on screen) */}
        <div className="mx-auto mt-8 max-w-2xl">
          <div
            className={`glass-panel rounded-2xl p-6 transition-all duration-300 ${
              activeDoor.isExtra ? 'border-amber-500/60 glow-amber' : 'border-red-500/50 glow-red'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <DoorOpen
                  className={`h-5 w-5 ${activeDoor.isExtra ? 'text-amber-400' : 'text-red-400'}`}
                />
                <span
                  className={`font-mono text-xs font-semibold ${
                    activeDoor.isExtra ? 'text-amber-300' : 'text-red-300'
                  }`}
                >
                  DOOR {activeDoor.number}
                </span>
                {activeDoor.badge && (
                  <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-amber-300">
                    {activeDoor.badge}
                  </span>
                )}
              </div>
              <SourceChip sourceId={activeDoor.sourceId} />
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
              {activeDoor.title}
            </h3>
          </div>
        </div>

        {/* Door selector strip */}
        <div className="mx-auto mt-6 grid max-w-3xl grid-cols-4 gap-2 sm:grid-cols-7">
          {SCENE_2_DOORS.map((door, idx) => {
            const isCurrent = idx === activeIndex;
            const isOpened = mode === 'explore' || idx <= activeIndex;
            return (
              <button
                key={door.id}
                type="button"
                onClick={() => {
                  setSelectedDoor(idx);
                  if (mode === 'explore') {
                    setInspectedNode({
                      title: `Door ${door.number}: ${door.title}`,
                      body: door.detail,
                      sourceId: door.sourceId,
                      badge: door.badge,
                    });
                  }
                }}
                className={`rounded-xl border px-2 py-2.5 text-center font-mono text-xs transition ${
                  isCurrent
                    ? door.isExtra
                      ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                      : 'border-red-400 bg-red-500/20 text-red-200'
                    : isOpened
                      ? 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                      : 'border-slate-800/60 bg-slate-950/50 text-slate-600'
                }`}
              >
                <div>{door.number}</div>
                {door.isExtra && (
                  <div className="mt-0.5 text-[9px] uppercase text-amber-400">Falcon</div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
