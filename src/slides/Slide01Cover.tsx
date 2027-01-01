import { motion } from 'framer-motion';
import { ChevronUp, MessageCircleHeart, Pencil, ShieldCheck } from 'lucide-react';
import { LiquidBlob, FloatingChatIcon, RisingBubbles } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';
import { getInitial } from '../data/wrappedData';

interface SlideProps {
  data: WrappedData;
  onNext?: () => void;
  onOpenCustomize?: () => void;
}

export function Slide01Cover({ data, onNext, onOpenCustomize }: SlideProps) {
  const { names, scopeLabel, yearSpanLabel, scope } = data;
  const isAllTime = scope === 'all';
  const heroTitle = isAllTime ? yearSpanLabel : scopeLabel;

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-[max(4.5rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(120% 80% at 15% 10%, #A955F7 0%, transparent 55%), radial-gradient(95% 75% at 88% 85%, #F45CB8 0%, transparent 58%), radial-gradient(75% 60% at 85% 15%, #35D6D0 0%, transparent 55%), linear-gradient(160deg, #210B4F 0%, #4E1FA8 42%, #7438E8 72%, #B944AD 100%)',
      }}
    >
      {/* Organic layered liquid blobs */}
      <LiquidBlob
        id="cover-1"
        variant={1}
        color="#F45CB8"
        color2="#FF8A45"
        opacity={0.42}
        className="anim-blob-breathe absolute -left-24 -top-16 h-72 w-72"
      />
      <LiquidBlob
        id="cover-2"
        variant={3}
        color="#35D6D0"
        color2="#7438E8"
        opacity={0.34}
        className="anim-float-drift absolute -bottom-24 -right-24 h-80 w-80"
      />
      <LiquidBlob
        id="cover-3"
        variant={2}
        color="#F5D85B"
        color2="#F45CB8"
        opacity={0.22}
        className="anim-float-slow absolute -right-20 top-[26%] h-48 w-48"
      />

      {/* Ambient floating rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15"
      />

      <RisingBubbles
        bubbles={[
          { left: '10%', bottom: '18%', size: 16, delay: '0s', duration: '7s', drift: '14px', color: 'rgba(255,255,255,0.36)' },
          { left: '84%', bottom: '22%', size: 20, delay: '1.1s', duration: '8s', drift: '-16px', color: 'rgba(53,214,208,0.4)' },
          { left: '24%', bottom: '10%', size: 12, delay: '2.3s', duration: '6.6s', drift: '18px', color: 'rgba(245,216,91,0.44)' },
          { left: '72%', bottom: '10%', size: 14, delay: '0.6s', duration: '7.4s', drift: '-10px', color: 'rgba(244,92,184,0.48)' },
          { left: '50%', bottom: '4%', size: 10, delay: '3.2s', duration: '7.8s', drift: '12px', color: 'rgba(255,138,69,0.42)' },
        ]}
      />

      {/* Subtle floating chat bubbles */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: -24, rotate: -14 }}
        animate={{ opacity: 1, x: 0, rotate: -10 }}
        transition={{ delay: 0.45, duration: 0.7, type: 'spring' }}
        className="anim-float-slow pointer-events-none absolute left-5 top-[20%] w-16 drop-shadow-[0_12px_24px_rgba(23,19,35,0.35)]"
      >
        <FloatingChatIcon fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.45)" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: 24, rotate: 16 }}
        animate={{ opacity: 1, x: 0, rotate: 11 }}
        transition={{ delay: 0.6, duration: 0.7, type: 'spring' }}
        className="anim-float-drift pointer-events-none absolute bottom-[27%] right-5 w-14 -scale-x-100 drop-shadow-[0_12px_24px_rgba(23,19,35,0.35)]"
      >
        <FloatingChatIcon fill="rgba(53,214,208,0.26)" stroke="rgba(255,255,255,0.45)" />
      </motion.div>

      <div aria-hidden="true" className="ww-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      {/* Top dynamic badges */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center gap-1.5"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/14 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-lg backdrop-blur-md">
          <MessageCircleHeart className="h-3.5 w-3.5 text-[#F5D85B]" />
          <span>{isAllTime ? 'All-Time Chat Story' : 'Your Year in Chat'}</span>
        </div>
        <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#D8FFB0]/90">
          <ShieldCheck className="h-3 w-3" />
          <span>100% On-Device · Private</span>
        </div>
      </motion.div>

      {/* Main expressive hero lockup */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.12, duration: 0.55 }}
          className="font-heading text-[clamp(1.75rem,6vw,2.35rem)] font-bold tracking-[-0.02em] text-white drop-shadow-[0_6px_22px_rgba(23,19,35,0.32)]"
        >
          WhatsApp
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.72, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: -2 }}
          transition={{ delay: 0.24, type: 'spring', stiffness: 260, damping: 18 }}
          className="relative my-1.5"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 scale-110 rounded-full bg-gradient-to-r from-[#F45CB8] via-[#FF8A45] to-[#F5D85B] opacity-55 blur-2xl"
          />
          <h1
            className={`font-display select-none bg-gradient-to-b from-white via-[#FFF7FD] to-[#FFD2EE] bg-clip-text font-extrabold leading-[0.9] tracking-[-0.05em] text-transparent drop-shadow-[0_14px_30px_rgba(23,19,35,0.42)] ${
              isAllTime
                ? 'text-[clamp(2.85rem,11.5vw,3.9rem)]'
                : 'text-[clamp(4.4rem,19vw,6.2rem)]'
            }`}
          >
            {heroTitle}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: -1 }}
          transition={{ delay: 0.36, type: 'spring', stiffness: 240, damping: 20 }}
          className="relative -mt-1 inline-flex items-center rounded-full border border-white/30 bg-gradient-to-r from-[#F45CB8] via-[#E852C9] to-[#FF8A45] px-6 py-1.5 shadow-[0_12px_28px_rgba(244,92,184,0.42)]"
        >
          <span className="font-display text-[clamp(1.65rem,5.5vw,2.15rem)] font-extrabold tracking-[-0.02em] text-white">
            Wrapped
          </span>
        </motion.div>

        {/* Dynamic personalized participant pill */}
        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenCustomize?.();
          }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52, duration: 0.5 }}
          className="group mt-7 inline-flex max-w-full cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#171323]/32 px-3.5 py-2 text-sm font-semibold text-white shadow-xl backdrop-blur-md transition hover:scale-[1.03] hover:bg-[#171323]/48"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#35D6D0] to-[#A8E66A] text-[11px] font-extrabold text-[#171323]">
            {getInitial(names.you)}
          </span>
          <span className="max-w-[96px] truncate font-heading tracking-tight">{names.you}</span>
          <span className="text-[#F5D85B]">×</span>
          <span className="max-w-[96px] truncate font-heading tracking-tight">{names.them}</span>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F45CB8] to-[#FF8A45] text-[11px] font-extrabold text-white">
            {getInitial(names.them)}
          </span>
          <Pencil className="no-export h-3 w-3 shrink-0 text-white/55 transition group-hover:text-white" />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.68, duration: 0.5 }}
          className="mt-3 max-w-[240px] text-xs font-medium leading-relaxed text-white/75"
        >
          Every late-night text, inside joke &amp; unforgettable moment — unwrapped.
        </motion.p>
      </div>

      {/* Bottom subtle swipe-up cue */}
      <motion.button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext?.();
        }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.5 }}
        className="no-export relative z-10 flex cursor-pointer flex-col items-center gap-1 rounded-full px-5 py-1.5 text-white/90 transition hover:text-white"
      >
        <motion.span
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/15 backdrop-blur-md"
        >
          <ChevronUp className="h-4 w-4" />
        </motion.span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/85">
          Swipe up to unwrap
        </span>
      </motion.button>
    </div>
  );
}
