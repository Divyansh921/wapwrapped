import { Play, Pause, SlidersHorizontal, LayoutGrid, X } from 'lucide-react';
import { SLIDES_META } from '../data/wrappedData';

interface SlideChromeProps {
  currentIndex: number;
  total: number;
  progress: number;
  isPlaying: boolean;
  isLightSurface: boolean;
  scopeBadgeLabel?: string;
  onJump: (index: number) => void;
  onTogglePlay: () => void;
  onOpenCustomize: () => void;
  onOpenOverview: () => void;
  onGoHome: () => void;
}

export function SlideChrome({
  currentIndex,
  total,
  progress,
  isPlaying,
  isLightSurface,
  scopeBadgeLabel,
  onJump,
  onTogglePlay,
  onOpenCustomize,
  onOpenOverview,
  onGoHome,
}: SlideChromeProps) {
  const trackBg = isLightSurface ? 'bg-[#171323]/20' : 'bg-white/25';
  const fillBg = isLightSurface ? 'bg-[#171323]' : 'bg-white';
  const btnClass = isLightSurface
    ? 'bg-[#171323]/12 text-[#171323] hover:bg-[#171323]/20 border-[#171323]/15'
    : 'bg-white/14 text-white hover:bg-white/24 border-white/20';
  const labelColor = isLightSurface ? 'text-[#171323]/80' : 'text-white/85';

  return (
    <header
      className="no-export absolute inset-x-0 top-0 z-30 flex flex-col gap-2 px-3.5 pb-2 pt-[max(0.85rem,env(safe-area-inset-top))]"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Segmented story progress bars */}
      <div className="flex items-center gap-[3px] sm:gap-1" role="tablist" aria-label="Wrapped slides">
        {Array.from({ length: total }).map((_, i) => {
          const isPast = i < currentIndex;
          const isActive = i === currentIndex;
          const widthPct = isPast ? 100 : isActive ? progress * 100 : 0;
          return (
            <button
              key={SLIDES_META[i].slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Slide ${i + 1}: ${SLIDES_META[i].label}`}
              onClick={() => onJump(i)}
              className="group relative flex h-4 flex-1 cursor-pointer items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <span
                className={`h-[3.5px] w-full overflow-hidden rounded-full transition-all group-hover:h-[5px] ${trackBg}`}
              >
                <span
                  className={`block h-full rounded-full ${fillBg}`}
                  style={{
                    width: `${widthPct}%`,
                    transition: isActive && isPlaying ? 'width 80ms linear' : 'width 260ms ease',
                  }}
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* Minimal brand & utility controls */}
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div className={`flex items-center gap-1.5 text-[11px] font-semibold tracking-wide ${labelColor}`}>
          <span className="inline-block h-2 w-2 rounded-full bg-gradient-to-tr from-[#7438E8] via-[#F45CB8] to-[#FF8A45] shadow-[0_0_8px_rgba(244,92,184,0.8)]" />
          <span className="font-heading tracking-tight">WapWrapped</span>
          {scopeBadgeLabel && (
            <span className="hidden items-center gap-1.5 min-[360px]:inline-flex">
              <span className="opacity-45">·</span>
              <span className="max-w-[70px] truncate font-bold opacity-90">{scopeBadgeLabel}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause auto-advance' : 'Auto-play story'}
            title={isPlaying ? 'Pause' : 'Auto-play'}
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition ${btnClass}`}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />}
          </button>
          <button
            type="button"
            onClick={onOpenCustomize}
            aria-label="Edit display names"
            title="Edit display names"
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition ${btnClass}`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onOpenOverview}
            aria-label="Jump to any slide"
            title="All slides"
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition ${btnClass}`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Close wrapped and return home"
            title="Back to Home"
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition hover:scale-105 ${btnClass}`}
          >
            <X className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
