import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTERS } from './data/content';
import { PlaybackProvider, usePlayback } from './context/PlaybackContext';
import { TopBar } from './components/TopBar';
import { AttackPathRail } from './components/AttackPathRail';
import { FilmControls } from './components/FilmControls';
import { ReferencePanel } from './components/ReferencePanel';
import { ExploreInspector } from './components/ExploreInspector';
import { Scene0Opening } from './scenes/Scene0Opening';
import { Scene1WhyNow } from './scenes/Scene1WhyNow';
import { Scene2HowTheyGetIn } from './scenes/Scene2HowTheyGetIn';
import { Scene3HowMoneyMoves } from './scenes/Scene3HowMoneyMoves';
import { Scene4WhyDefencesFail } from './scenes/Scene4WhyDefencesFail';
import { Scene5HowWeStopIt } from './scenes/Scene5HowWeStopIt';
import { Scene6WhatWeBuild } from './scenes/Scene6WhatWeBuild';
import { Scene7Decision } from './scenes/Scene7Decision';

gsap.registerPlugin(ScrollTrigger);

const SCENE_COMPONENTS = [
  Scene0Opening,
  Scene1WhyNow,
  Scene2HowTheyGetIn,
  Scene3HowMoneyMoves,
  Scene4WhyDefencesFail,
  Scene5HowWeStopIt,
  Scene6WhatWeBuild,
  Scene7Decision,
];

const ExperienceShell: React.FC = () => {
  const { mode, currentChapter, chapterProgress, setCurrentChapterFromScroll, reducedMotion } =
    usePlayback();
  const exploreRef = useRef<HTMLDivElement>(null);

  // Lenis + GSAP ScrollTrigger in Explore Mode
  useEffect(() => {
    if (mode !== 'explore') return;

    const lenis = reducedMotion
      ? null
      : new Lenis({
          duration: 1.1,
          smoothWheel: true,
        });

    let rafId = 0;
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const triggers: ScrollTrigger[] = [];
    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(`chapter-${ch.id}`);
      if (!el) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top center',
        end: 'bottom center',
        onUpdate: (self) => {
          if (self.isActive) {
            setCurrentChapterFromScroll(ch.index, self.progress);
          }
        },
        onEnter: () => setCurrentChapterFromScroll(ch.index, 0.1),
        onEnterBack: () => setCurrentChapterFromScroll(ch.index, 0.8),
      });
      triggers.push(st);
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      triggers.forEach((t) => t.kill());
    };
  }, [mode, reducedMotion, setCurrentChapterFromScroll]);

  const ActiveScene = SCENE_COMPONENTS[currentChapter] ?? Scene0Opening;

  return (
    <div className="relative min-h-screen w-full bg-[#05070e] text-slate-100">
      {/* Ambient background glow */}
      <div
        className={`pointer-events-none fixed inset-0 z-0 transition-colors duration-1000 ${
          currentChapter >= 5
            ? 'bg-[radial-gradient(ellipse_at_50%_20%,rgba(20,184,166,0.12),transparent_65%)]'
            : 'bg-[radial-gradient(ellipse_at_50%_20%,rgba(239,68,68,0.11),transparent_65%)]'
        }`}
      />
      <div className="vignette fixed inset-0 z-20" />
      <div className="film-grain fixed inset-0 z-20" />

      <TopBar />
      <AttackPathRail />

      {mode === 'film' ? (
        <main className="relative z-10 flex min-h-screen w-full items-center justify-center pb-28 pt-14">
          <AnimatePresence mode="wait">
            <motion.section
              key={CHAPTERS[currentChapter].id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: reducedMotion ? 0.05 : 0.45 }}
              className="w-full"
            >
              <ActiveScene progress={chapterProgress} />
            </motion.section>
          </AnimatePresence>
        </main>
      ) : (
        <main ref={exploreRef} className="relative z-10 pt-14 pb-20">
          {CHAPTERS.map((ch) => {
            const SceneComp = SCENE_COMPONENTS[ch.index];
            return (
              <section
                key={ch.id}
                id={`chapter-${ch.id}`}
                className="min-h-screen border-b border-slate-900/80 py-8"
              >
                <SceneComp progress={1} />
              </section>
            );
          })}
        </main>
      )}

      <FilmControls />
      <ExploreInspector />
      <ReferencePanel />
    </div>
  );
};

export function App() {
  return (
    <PlaybackProvider>
      <ExperienceShell />
    </PlaybackProvider>
  );
}

export default App;
