import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, type SourceId, TOTAL_FILM_DURATION } from '../data/content';
import { soundEngine } from '../utils/audio';
import { usePrefersReducedMotion } from '../utils/webgl';

export type ExperienceMode = 'film' | 'explore';
export type PlaybackSpeed = 0.75 | 1 | 1.5;

export interface InspectedNode {
  title: string;
  body: string;
  sourceId?: SourceId;
  badge?: string;
}

interface PlaybackContextValue {
  mode: ExperienceMode;
  setMode: (mode: ExperienceMode) => void;
  presenterMode: boolean;
  setPresenterMode: (on: boolean) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  togglePlay: () => void;
  speed: PlaybackSpeed;
  setSpeed: (speed: PlaybackSpeed) => void;
  captionsOn: boolean;
  setCaptionsOn: (on: boolean) => void;
  soundOn: boolean;
  setSoundOn: (on: boolean) => void;
  currentChapter: number;
  chapterProgress: number;
  globalTime: number;
  seekToChapter: (chapterIndex: number) => void;
  seekToTime: (seconds: number) => void;
  nextChapter: () => void;
  prevChapter: () => void;
  activeSourceId: SourceId | null;
  openSource: (id: SourceId | null) => void;
  sourcesDrawerOpen: boolean;
  setSourcesDrawerOpen: (open: boolean) => void;
  inspectedNode: InspectedNode | null;
  setInspectedNode: (node: InspectedNode | null) => void;
  reducedMotion: boolean;
  setCurrentChapterFromScroll: (chapterIndex: number, progress: number) => void;
}

const PlaybackContext = createContext<PlaybackContextValue | null>(null);

const CHAPTER_STARTS = CHAPTERS.reduce<number[]>((acc, _ch, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + CHAPTERS[i - 1].durationSec);
  return acc;
}, []);

export const PlaybackProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [mode, setModeState] = useState<ExperienceMode>('film');
  const [presenterMode, setPresenterMode] = useState(false);
  const [isPlaying, setIsPlaying] = useState(() => !reducedMotion);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [soundOn, setSoundOnState] = useState(false);
  const [globalTime, setGlobalTime] = useState(0);
  const [scrollChapter, setScrollChapter] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSourceId, setActiveSourceId] = useState<SourceId | null>(null);
  const [sourcesDrawerOpen, setSourcesDrawerOpen] = useState(false);
  const [inspectedNode, setInspectedNode] = useState<InspectedNode | null>(null);

  const lastTickRef = useRef<number | null>(null);
  const prevChapterRef = useRef(0);

  // Derive chapter & progress in film mode from globalTime
  const filmDerived = useMemo(() => {
    let idx = 0;
    for (let i = CHAPTERS.length - 1; i >= 0; i--) {
      if (globalTime >= CHAPTER_STARTS[i]) {
        idx = i;
        break;
      }
    }
    const start = CHAPTER_STARTS[idx];
    const dur = CHAPTERS[idx].durationSec;
    const progress = Math.min(1, Math.max(0, (globalTime - start) / dur));
    return { idx, progress };
  }, [globalTime]);

  const currentChapter = mode === 'film' ? filmDerived.idx : scrollChapter;
  const chapterProgress = mode === 'film' ? filmDerived.progress : scrollProgress;

  // Film playback loop
  useEffect(() => {
    if (mode !== 'film' || !isPlaying) {
      lastTickRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastTickRef.current !== null) {
        const dt = (now - lastTickRef.current) / 1000;
        setGlobalTime((prev) => {
          const next = prev + dt * speed;
          if (next >= TOTAL_FILM_DURATION) {
            setIsPlaying(false);
            return TOTAL_FILM_DURATION;
          }
          return next;
        });
      }
      lastTickRef.current = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [mode, isPlaying, speed]);

  // Audio phase & chapter cue sync
  useEffect(() => {
    const ch = CHAPTERS[currentChapter];
    if (ch) {
      soundEngine.setPhase(ch.phase);
      if (prevChapterRef.current !== currentChapter) {
        soundEngine.playCue(ch.phase === 'defence' ? 'shield' : 'chapter');
        prevChapterRef.current = currentChapter;
      }
    }
  }, [currentChapter]);

  const setSoundOn = useCallback(
    (on: boolean) => {
      setSoundOnState(on);
      const ch = CHAPTERS[currentChapter] ?? CHAPTERS[0];
      soundEngine.setEnabled(on, ch.phase);
    },
    [currentChapter]
  );

  const seekToTime = useCallback((seconds: number) => {
    const clamped = Math.min(TOTAL_FILM_DURATION, Math.max(0, seconds));
    setGlobalTime(clamped);
  }, []);

  const seekToChapter = useCallback(
    (chapterIndex: number) => {
      const idx = Math.min(CHAPTERS.length - 1, Math.max(0, chapterIndex));
      if (mode === 'film') {
        setGlobalTime(CHAPTER_STARTS[idx]);
      } else {
        setScrollChapter(idx);
        const el = document.getElementById(`chapter-${CHAPTERS[idx].id}`);
        if (el) {
          el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
      }
    },
    [mode, reducedMotion]
  );

  const setMode = useCallback(
    (nextMode: ExperienceMode) => {
      if (nextMode === mode) return;
      const preservedChapter = currentChapter;
      setModeState(nextMode);
      setInspectedNode(null);
      if (nextMode === 'film') {
        setGlobalTime(CHAPTER_STARTS[preservedChapter] ?? 0);
      } else {
        setIsPlaying(false);
        setScrollChapter(preservedChapter);
        setTimeout(() => {
          const el = document.getElementById(`chapter-${CHAPTERS[preservedChapter].id}`);
          if (el) {
            el.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        }, 60);
      }
    },
    [mode, currentChapter]
  );

  const togglePlay = useCallback(() => {
    if (mode === 'explore') return;
    if (globalTime >= TOTAL_FILM_DURATION) {
      setGlobalTime(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  }, [mode, globalTime]);

  const nextChapter = useCallback(() => {
    seekToChapter(Math.min(CHAPTERS.length - 1, currentChapter + 1));
  }, [currentChapter, seekToChapter]);

  const prevChapter = useCallback(() => {
    seekToChapter(Math.max(0, currentChapter - 1));
  }, [currentChapter, seekToChapter]);

  const openSource = useCallback((id: SourceId | null) => {
    setActiveSourceId(id);
    if (id) setSourcesDrawerOpen(true);
  }, []);

  const setCurrentChapterFromScroll = useCallback((chapterIndex: number, progress: number) => {
    setScrollChapter(chapterIndex);
    setScrollProgress(progress);
  }, []);

  // Keyboard shortcuts: Space, ArrowLeft, ArrowRight, F, Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        if (presenterMode) {
          nextChapter();
        } else if (mode === 'film') {
          togglePlay();
        }
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        nextChapter();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        prevChapter();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
      } else if (e.code === 'Escape') {
        setSourcesDrawerOpen(false);
        setInspectedNode(null);
        if (presenterMode) setPresenterMode(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, presenterMode, togglePlay, nextChapter, prevChapter]);

  const value: PlaybackContextValue = {
    mode,
    setMode,
    presenterMode,
    setPresenterMode,
    isPlaying,
    setIsPlaying,
    togglePlay,
    speed,
    setSpeed,
    captionsOn,
    setCaptionsOn,
    soundOn,
    setSoundOn,
    currentChapter,
    chapterProgress,
    globalTime,
    seekToChapter,
    seekToTime,
    nextChapter,
    prevChapter,
    activeSourceId,
    openSource,
    sourcesDrawerOpen,
    setSourcesDrawerOpen,
    inspectedNode,
    setInspectedNode,
    reducedMotion,
    setCurrentChapterFromScroll,
  };

  return <PlaybackContext.Provider value={value}>{children}</PlaybackContext.Provider>;
};

export function usePlayback(): PlaybackContextValue {
  const ctx = useContext(PlaybackContext);
  if (!ctx) throw new Error('usePlayback must be used inside PlaybackProvider');
  return ctx;
}
