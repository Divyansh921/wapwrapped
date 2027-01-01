import { motion } from 'framer-motion';
import { FileDown, Share2, Download, RotateCcw, Sparkles, Check } from 'lucide-react';
import { LiquidBlob, RisingBubbles, FloatingChatIcon } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';
import { getInitial } from '../data/wrappedData';

interface SlideProps {
  data: WrappedData;
  onSharePdf: () => void;
  onDownloadPdf: () => void;
  onDownloadPng: () => void;
  onReplay: () => void;
  onGoHome: () => void;
  isExporting: boolean;
  pdfProgress: { current: number; total: number } | null;
  shareState: 'idle' | 'copied' | 'shared';
}

export function Slide13Ending({
  data,
  onSharePdf,
  onDownloadPdf,
  onDownloadPng,
  onReplay,
  isExporting,
  pdfProgress,
  shareState,
}: SlideProps) {
  const { names, total, scopeLabel, nextYearLabel } = data;
  const isBuildingPdf = pdfProgress !== null;

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-6 pb-[max(1.8rem,env(safe-area-inset-bottom))] pt-[max(4.8rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(100% 70% at 22% 14%, #A855F7 0%, transparent 56%), radial-gradient(95% 70% at 86% 24%, #F45CB8 0%, transparent 58%), radial-gradient(90% 65% at 50% 94%, #FF8A45 0%, transparent 60%), linear-gradient(164deg, #210B4F 0%, #5B22BA 42%, #AE3BA8 76%, #E86A7F 100%)',
      }}
    >
      <LiquidBlob
        id="s13-1"
        variant={1}
        color="#F5D85B"
        color2="#FF8A45"
        opacity={0.34}
        className="anim-blob-breathe absolute -left-24 -top-16 h-68 w-68"
      />
      <LiquidBlob
        id="s13-2"
        variant={3}
        color="#35D6D0"
        color2="#7438E8"
        opacity={0.34}
        className="anim-float-drift absolute -bottom-24 -right-24 h-72 w-72"
      />

      <RisingBubbles
        bubbles={[
          { left: '8%', bottom: '6%', size: 22, delay: '0s', duration: '6.8s', drift: '18px', color: 'rgba(255,255,255,0.4)' },
          { left: '20%', bottom: '2%', size: 14, delay: '1.2s', duration: '7.4s', drift: '-14px', color: 'rgba(245,216,91,0.5)' },
          { left: '34%', bottom: '12%', size: 12, delay: '2.6s', duration: '6.2s', drift: '16px', color: 'rgba(53,214,208,0.45)' },
          { left: '66%', bottom: '4%', size: 18, delay: '0.7s', duration: '7.8s', drift: '-18px', color: 'rgba(244,92,184,0.52)' },
          { left: '82%', bottom: '14%', size: 16, delay: '1.9s', duration: '6.6s', drift: '12px', color: 'rgba(255,138,69,0.48)' },
          { left: '92%', bottom: '6%', size: 10, delay: '3.1s', duration: '7.2s', drift: '-14px', color: 'rgba(255,255,255,0.38)' },
          { left: '50%', bottom: '18%', size: 14, delay: '2.1s', duration: '7.6s', drift: '10px', color: 'rgba(168,230,106,0.42)' },
        ]}
      />

      <div
        aria-hidden="true"
        className="anim-float-slow pointer-events-none absolute left-5 top-[23%] w-12 opacity-40"
      >
        <FloatingChatIcon fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.45)" />
      </div>
      <div
        aria-hidden="true"
        className="anim-float-drift pointer-events-none absolute right-5 top-[34%] w-11 -scale-x-100 opacity-40"
      >
        <FloatingChatIcon fill="rgba(245,216,91,0.25)" stroke="rgba(255,255,255,0.45)" />
      </div>

      <div aria-hidden="true" className="ww-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, type: 'spring' }}
        className="relative z-10 flex flex-col items-center gap-2.5"
      >
        <div className="flex items-center -space-x-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#35D6D0] to-[#A8E66A] font-display text-lg font-extrabold text-[#171323] shadow-xl">
            {getInitial(names.you)}
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#F45CB8] to-[#FF8A45] font-display text-lg font-extrabold text-white shadow-xl">
            {getInitial(names.them)}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/14 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#FFE8B6] backdrop-blur-md">
          <Sparkles className="h-3 w-3" /> WapWrapped · {scopeLabel}
        </span>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.5 }}
          className="font-heading text-[clamp(1.35rem,5vw,1.75rem)] font-semibold text-white/90"
        >
          Here&apos;s to
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, type: 'spring', stiffness: 220, damping: 18 }}
          className="font-display my-1 bg-gradient-to-b from-white via-[#FFF7FD] to-[#FFD8A8] bg-clip-text text-[clamp(2.5rem,10.5vw,3.35rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-transparent drop-shadow-[0_14px_28px_rgba(23,19,35,0.36)]"
        >
          more chats
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.5 }}
          className="mt-1 inline-flex max-w-[92%] items-center justify-center rounded-full border border-white/30 bg-[#171323]/32 px-5 py-2 backdrop-blur-md"
        >
          <span className="break-words text-center font-display text-[clamp(1.15rem,4.4vw,1.55rem)] font-bold leading-snug text-white">
            with <span className="text-[#F5D85B]">{names.them}</span>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.56, duration: 0.55 }}
          className="mt-3.5 max-w-[250px] text-xs font-medium leading-relaxed text-white/80"
        >
          {total.total.toLocaleString('en-US')} memories, endless laughs, and plenty more late nights ahead.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.68, duration: 0.5 }}
          className="mt-1.5 font-heading text-sm font-bold tracking-wide text-[#FFE9FA]"
        >
          See you in {nextYearLabel} ✨
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.78, duration: 0.5 }}
        className="no-export relative z-10 flex w-full max-w-[292px] flex-col gap-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          disabled={isBuildingPdf}
          onClick={onDownloadPdf}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-display text-sm font-extrabold tracking-tight text-[#2A115A] shadow-[0_14px_34px_rgba(23,19,35,0.34)] transition hover:scale-[1.02] hover:bg-[#FFF8FE] active:scale-[0.98] disabled:opacity-75"
        >
          {isBuildingPdf ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#7438E8]/30 border-t-[#7438E8]" />
              Creating PDF ({pdfProgress.current}/{pdfProgress.total})
            </>
          ) : shareState === 'shared' ? (
            <>
              <Check className="h-4 w-4 text-[#1FA858]" />
              PDF Shared!
            </>
          ) : (
            <>
              <FileDown className="h-4 w-4 text-[#7438E8]" />
              Download Full PDF
            </>
          )}
        </button>

        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            disabled={isBuildingPdf}
            onClick={onSharePdf}
            className="flex cursor-pointer items-center justify-center gap-1 rounded-full border border-white/25 bg-[#171323]/36 px-2 py-2.5 text-[11px] font-bold text-white backdrop-blur-md transition hover:bg-[#171323]/52 disabled:opacity-60"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share
          </button>
          <button
            type="button"
            disabled={isExporting || isBuildingPdf}
            onClick={onDownloadPng}
            className="flex cursor-pointer items-center justify-center gap-1 rounded-full border border-white/25 bg-[#171323]/36 px-2 py-2.5 text-[11px] font-bold text-white backdrop-blur-md transition hover:bg-[#171323]/52 disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
            {isExporting ? 'Saving…' : 'PNG'}
          </button>
          <button
            type="button"
            disabled={isBuildingPdf}
            onClick={onReplay}
            className="flex cursor-pointer items-center justify-center gap-1 rounded-full border border-white/25 bg-[#171323]/36 px-2 py-2.5 text-[11px] font-bold text-white backdrop-blur-md transition hover:bg-[#171323]/52 disabled:opacity-60"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay
          </button>
        </div>
      </motion.div>
    </div>
  );
}
