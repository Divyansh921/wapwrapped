import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { CountUp } from '../components/CountUp';
import { LiquidBlob, RisingBubbles } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';
import { getInitial } from '../data/wrappedData';

interface SlideProps {
  data: WrappedData;
}

export function Slide02TotalMessages({ data }: SlideProps) {
  const { names, total } = data;
  const safeTotal = Math.max(1, total.total);
  const youPct = (total.you / safeTotal) * 100;
  const themPct = (total.them / safeTotal) * 100;
  const youDiff = total.you - total.them;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(5rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(100% 70% at 80% 18%, #F45CB8 0%, transparent 56%), radial-gradient(90% 65% at 15% 82%, #FF8A45 0%, transparent 58%), linear-gradient(165deg, #2D0E69 0%, #5B23C4 42%, #9B36B8 78%, #DF4BA3 100%)',
      }}
    >
      <LiquidBlob
        id="s2-top"
        variant={2}
        color="#FF8A45"
        color2="#F5D85B"
        opacity={0.35}
        className="anim-blob-breathe absolute -right-24 -top-16 h-64 w-64"
      />
      <LiquidBlob
        id="s2-bottom"
        variant={4}
        color="#35D6D0"
        color2="#7438E8"
        opacity={0.38}
        className="anim-float-drift absolute -bottom-24 -left-24 h-72 w-72"
      />

      <svg
        viewBox="0 0 400 130"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full opacity-25"
      >
        <path
          d="M0,70 C80,20 170,120 260,60 C320,20 365,45 400,30 L400,130 L0,130 Z"
          fill="#FFFFFF"
        />
        <path
          d="M0,95 C100,45 200,125 300,78 C345,58 375,68 400,62 L400,130 L0,130 Z"
          fill="#35D6D0"
        />
      </svg>

      <RisingBubbles
        bubbles={[
          { left: '14%', bottom: '28%', size: 14, delay: '0.3s', duration: '6.8s', drift: '14px', color: 'rgba(245,216,91,0.4)' },
          { left: '84%', bottom: '42%', size: 12, delay: '1.5s', duration: '7.4s', drift: '-14px', color: 'rgba(53,214,208,0.42)' },
          { left: '62%', bottom: '16%', size: 18, delay: '2.2s', duration: '8s', drift: '-12px', color: 'rgba(255,255,255,0.34)' },
        ]}
      />

      <div aria-hidden="true" className="ww-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5D85B] backdrop-blur-md">
          <Sparkles className="h-3 w-3" /> Message Volume
        </span>
        <h2 className="font-display mx-auto mt-3.5 max-w-[320px] text-[clamp(1.65rem,6.2vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
          Well, That&apos;s A Lot of Talking.
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.14, type: 'spring', stiffness: 220, damping: 20 }}
        className="relative z-10 my-2 flex flex-col items-center text-center"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 scale-125 rounded-full bg-gradient-to-tr from-[#F5D85B]/35 via-[#F45CB8]/35 to-[#35D6D0]/30 blur-3xl"
        />
        <CountUp
          value={total.total}
          duration={1500}
          delay={200}
          className="font-display bg-gradient-to-b from-white via-[#FFF7FE] to-[#FFE0A8] bg-clip-text text-[clamp(3.6rem,16vw,5.2rem)] font-extrabold leading-none tracking-[-0.05em] text-transparent drop-shadow-[0_14px_30px_rgba(23,19,35,0.45)]"
        />
        <p className="mt-2.5 inline-flex items-center gap-2 rounded-full bg-white/14 px-4 py-1 text-sm font-medium text-white/95 backdrop-blur-md">
          messages sent in {total.yearHeading}
        </p>
        <p className="mt-2 text-[11px] font-medium text-white/75">
          That&apos;s roughly{' '}
          <span className="font-bold text-[#F5D85B] tabular-nums">
            {total.dailyAvg.toLocaleString('en-US')}
          </span>{' '}
          texts every single day.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.55 }}
        className="relative z-10 space-y-3"
      >
        <div className="rounded-3xl border border-white/20 bg-[#171323]/28 p-3.5 shadow-2xl backdrop-blur-md">
          <div className="mb-2.5 flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-white/80">
            <span className="truncate">{youPct.toFixed(0)}% {names.you}</span>
            <span className="truncate">{themPct.toFixed(0)}% {names.them}</span>
          </div>
          <div className="flex h-5 w-full overflow-hidden rounded-full bg-white/15 p-0.5">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${youPct}%` }}
              transition={{ delay: 0.52, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-l-full bg-gradient-to-r from-[#35D6D0] via-[#5CE4A7] to-[#A8E66A] shadow-[0_0_16px_rgba(53,214,208,0.65)]"
            />
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${themPct}%` }}
              transition={{ delay: 0.58, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="ml-1 h-full rounded-r-full bg-gradient-to-r from-[#F45CB8] via-[#FF7396] to-[#FF8A45] shadow-[0_0_16px_rgba(244,92,184,0.65)]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <motion.div
            initial={{ opacity: 0, x: -18, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 250, damping: 22 }}
            className="relative overflow-hidden rounded-[26px] border border-white/30 bg-gradient-to-br from-[#35D6D0] via-[#2ABCB8] to-[#5BD68E] p-3.5 text-[#171323] shadow-[0_14px_30px_rgba(53,214,208,0.28)]"
          >
            <div className="pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full bg-white/30 blur-lg" />
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#171323] text-xs font-extrabold text-[#A8E66A]">
                {getInitial(names.you)}
              </span>
              <span className="truncate font-heading text-sm font-bold">{names.you}</span>
            </div>
            <div className="mt-2.5">
              <CountUp
                value={total.you}
                duration={1350}
                delay={480}
                className="font-display text-[1.7rem] font-extrabold leading-none tracking-[-0.04em]"
              />
            </div>
            <p className="mt-1 text-[11px] font-bold opacity-75">
              {youDiff > 0
                ? `+${youDiff.toLocaleString('en-US')} ahead`
                : `${youPct.toFixed(1)}% of all texts`}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.58, type: 'spring', stiffness: 250, damping: 22 }}
            className="relative overflow-hidden rounded-[26px] border border-white/30 bg-gradient-to-br from-[#F45CB8] via-[#F2668B] to-[#FF8A45] p-3.5 text-white shadow-[0_14px_30px_rgba(244,92,184,0.34)]"
          >
            <div className="pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full bg-white/25 blur-lg" />
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-extrabold text-[#C92F8C]">
                {getInitial(names.them)}
              </span>
              <span className="truncate font-heading text-sm font-bold">{names.them}</span>
            </div>
            <div className="mt-2.5">
              <CountUp
                value={total.them}
                duration={1350}
                delay={540}
                className="font-display text-[1.7rem] font-extrabold leading-none tracking-[-0.04em]"
              />
            </div>
            <p className="mt-1 text-[11px] font-semibold text-white/85">
              {youDiff < 0
                ? `+${Math.abs(youDiff).toLocaleString('en-US')} ahead`
                : `${themPct.toFixed(1)}% of all texts`}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
