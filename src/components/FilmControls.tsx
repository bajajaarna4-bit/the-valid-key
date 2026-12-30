import React from 'react';
import {
  Captions,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHAPTERS, TOTAL_FILM_DURATION } from '../data/content';
import { type PlaybackSpeed, usePlayback } from '../context/PlaybackContext';

function formatTime(sec: number): string {
  const s = Math.floor(sec);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const FilmControls: React.FC = () => {
  const {
    mode,
    presenterMode,
    isPlaying,
    togglePlay,
    speed,
    setSpeed,
    captionsOn,
    setCaptionsOn,
    soundOn,
    setSoundOn,
    globalTime,
    seekToTime,
    currentChapter,
    seekToChapter,
    prevChapter,
    nextChapter,
  } = usePlayback();

  if (mode !== 'film') return null;

  const ch = CHAPTERS[currentChapter] ?? CHAPTERS[0];
  const pct = (globalTime / TOTAL_FILM_DURATION) * 100;

  if (presenterMode) {
    return (
      <div className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-slate-700/70 bg-slate-950/80 px-4 py-2 backdrop-blur-md">
        <button
          type="button"
          onClick={prevChapter}
          disabled={currentChapter === 0}
          className="text-slate-300 disabled:opacity-30 hover:text-white"
          aria-label="Previous scene"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="font-mono text-xs text-slate-200">
          {ch.index + 1} / {CHAPTERS.length} · {ch.shortTitle}
        </span>
        <button
          type="button"
          onClick={nextChapter}
          disabled={currentChapter === CHAPTERS.length - 1}
          className="text-slate-300 disabled:opacity-30 hover:text-white"
          aria-label="Next scene"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
      {/* Captions */}
      {captionsOn && (
        <div className="mx-auto mb-2 max-w-2xl px-4 text-center">
          <span className="inline-block rounded-lg border border-slate-800/80 bg-black/75 px-3.5 py-1.5 text-xs text-slate-100 shadow-lg backdrop-blur-md sm:text-sm">
            {ch.caption}
          </span>
        </div>
      )}

      {/* Control bar */}
      <div className="pointer-events-auto border-t border-slate-800/70 bg-[#05070e]/90 px-3 py-2.5 backdrop-blur-xl sm:px-6">
        <div className="mx-auto max-w-6xl space-y-2">
          {/* Chapter Scrubber */}
          <div className="flex items-center gap-2">
            <span className="w-11 font-mono text-[11px] text-slate-400">
              {formatTime(globalTime)}
            </span>
            <div className="relative flex-1">
              <input
                type="range"
                min={0}
                max={TOTAL_FILM_DURATION}
                step={0.1}
                value={globalTime}
                onChange={(e) => seekToTime(parseFloat(e.target.value))}
                aria-label="Film timeline scrubber"
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-800 accent-teal-400"
              />
              <div
                className={`pointer-events-none absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full ${
                  ch.phase === 'defence' ? 'bg-teal-400' : 'bg-red-500'
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="w-11 text-right font-mono text-[11px] text-slate-400">
              {formatTime(TOTAL_FILM_DURATION)}
            </span>
          </div>

          {/* Chapter pills + transport */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevChapter}
                disabled={currentChapter === 0}
                className="rounded-md border border-slate-800 p-1.5 text-slate-300 transition hover:border-slate-600 hover:text-white disabled:opacity-30"
                aria-label="Previous chapter"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                className="flex items-center gap-1.5 rounded-md bg-slate-100 px-3 py-1.5 font-mono text-xs font-semibold text-slate-950 transition hover:bg-white"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={nextChapter}
                disabled={currentChapter === CHAPTERS.length - 1}
                className="rounded-md border border-slate-800 p-1.5 text-slate-300 transition hover:border-slate-600 hover:text-white disabled:opacity-30"
                aria-label="Next chapter"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Chapter quick-jump */}
            <div className="hidden items-center gap-1 lg:flex">
              {CHAPTERS.map((item) => {
                const active = item.index === currentChapter;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => seekToChapter(item.index)}
                    className={`rounded px-2 py-1 font-mono text-[10px] transition ${
                      active
                        ? item.phase === 'defence'
                          ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                          : 'bg-red-500/20 text-red-300 border border-red-500/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {item.shortTitle}
                  </button>
                );
              })}
            </div>

            {/* Speed, Captions, Sound, Fullscreen */}
            <div className="flex items-center gap-1.5">
              <div className="flex rounded-md border border-slate-800 bg-slate-900 p-0.5">
                {([0.75, 1, 1.5] as PlaybackSpeed[]).map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setSpeed(sp)}
                    className={`rounded px-1.5 py-0.5 font-mono text-[11px] transition ${
                      speed === sp ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setCaptionsOn(!captionsOn)}
                className={`rounded-md border p-1.5 transition ${
                  captionsOn
                    ? 'border-teal-500/50 bg-teal-500/15 text-teal-300'
                    : 'border-slate-800 text-slate-400 hover:text-white'
                }`}
                aria-label="Toggle captions"
                title="Captions"
              >
                <Captions className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setSoundOn(!soundOn)}
                className={`rounded-md border p-1.5 transition ${
                  soundOn
                    ? 'border-teal-500/50 bg-teal-500/15 text-teal-300'
                    : 'border-slate-800 text-slate-400 hover:text-white'
                }`}
                aria-label="Toggle sound"
                title="Ambient sound (off by default)"
              >
                {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!document.fullscreenElement) {
                    document.documentElement.requestFullscreen?.().catch(() => {});
                  } else {
                    document.exitFullscreen?.().catch(() => {});
                  }
                }}
                className="rounded-md border border-slate-800 p-1.5 text-slate-400 transition hover:border-slate-600 hover:text-white"
                aria-label="Toggle fullscreen"
                title="Fullscreen (F)"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
