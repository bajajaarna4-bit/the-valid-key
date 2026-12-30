import React from 'react';
import { BookOpen } from 'lucide-react';
import { SOURCES, type SourceId } from '../data/content';
import { usePlayback } from '../context/PlaybackContext';

interface SourceChipProps {
  sourceId: SourceId;
  customLabel?: string;
  className?: string;
}

export const SourceChip: React.FC<SourceChipProps> = ({ sourceId, customLabel, className = '' }) => {
  const { openSource } = usePlayback();
  const src = SOURCES[sourceId];

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        openSource(sourceId);
      }}
      className={`inline-flex items-center gap-1.5 rounded-full border border-slate-700/70 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300 transition hover:border-teal-400/60 hover:text-teal-200 focus:outline-none focus:ring-2 focus:ring-teal-500/40 ${className}`}
      title={`Open reference: ${src.title}`}
    >
      <BookOpen className="h-3 w-3 opacity-75" />
      <span>{customLabel ?? src.shortLabel}</span>
    </button>
  );
};
