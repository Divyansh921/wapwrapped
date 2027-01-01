import { motion } from 'framer-motion';
import { CountUp } from '../components/CountUp';
import { LiquidBlob } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';
import { getInitial } from '../data/wrappedData';

interface SlideProps {
  data: WrappedData;
}

export function Slide11DoubleTexts({ data }: SlideProps) {
  const { names, doubleTexts } = data;
  const maxBar = Math.max(10, doubleTexts.you, doubleTexts.them) * 1.08;
  const youPct = Math.max(4, (doubleTexts.you / maxBar) * 100);
  const themPct = Math.max(4, (doubleTexts.them / maxBar) * 100);
  const leaderName = doubleTexts.leader === 'you' ? names.you : names.them;
  const leaderCount = doubleTexts.leader === 'you' ? doubleTexts.you : doubleTexts.them;
  const otherName = doubleTexts.leader === 'you' ? names.them : names.you;
  const otherCount = doubleTexts.leader === 'you' ? doubleTexts.them : doubleTexts.you;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(4.9rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(95% 65% at 18% 20%, #35D6D0 0%, transparent 55%), radial-gradient(90% 60% at 88% 82%, #FF8A45 0%, transparent 58%), linear-gradient(164deg, #1A1240 0%, #3F218C 48%, #6D2FA6 84%, #8E379B 100%)',
      }}
    >
      <LiquidBlob
        id="s11-1"
        variant={1}
        color="#35D6D0"
        color2="#7438E8"
        opacity={0.32}
        className="anim-float-slow absolute -right-24 -top-16 h-60 w-60"
      />
      <LiquidBlob
        id="s11-2"
        variant={3}
        color="#F5D85B"
        color2="#FF8A45"
        opacity={0.28}
        className="anim-blob-breathe absolute -bottom-24 -left-24 h-64 w-64"
      />
      <div aria-hidden="true" className="ww-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ scale: 0.65, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 250, damping: 18 }}
          className="mb-3 flex flex-col items-end gap-1"
        >
          <div className="flex items-center gap-1 rounded-2xl rounded-tr-[4px] bg-gradient-to-r from-[#35D6D0] to-[#A8E66A] px-3 py-1 text-[11px] font-extrabold text-[#171323] shadow-lg">
            hey?
          </div>
          <div className="flex translate-x-2 items-center gap-1 rounded-2xl rounded-tr-[4px] bg-gradient-to-r from-[#F5D85B] to-[#FF8A45] px-3 py-1 text-[11px] font-extrabold text-[#171323] shadow-lg">
            u there??
          </div>
        </motion.div>

        <h2 className="font-display max-w-[300px] text-[clamp(1.7rem,6.4vw,2.2rem)] font-bold leading-[1.1] tracking-[-0.025em]">
          Hello? Anyone There?
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.55 }}
        className="relative z-10 space-y-4 rounded-[28px] border border-white/18 bg-[#120D2A]/48 p-4 shadow-[0_24px_48px_rgba(12,8,28,0.45)] backdrop-blur-md"
      >
        <div className="space-y-2">
          <div className="flex items-end justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#35D6D0] to-[#A8E66A] text-xs font-extrabold text-[#171323]">
                {getInitial(names.you)}
              </span>
              <span className="truncate font-heading text-sm font-bold text-white">{names.you}</span>
            </div>
            <CountUp
              value={doubleTexts.you}
              duration={1250}
              delay={300}
              className="font-display bg-gradient-to-r from-[#35D6D0] to-[#A8E66A] bg-clip-text text-[clamp(2.4rem,10.5vw,3.2rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-transparent"
            />
          </div>
          <div className="h-7 w-full overflow-hidden rounded-full bg-white/10 p-1">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${youPct}%` }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#35D6D0] via-[#60E6A8] to-[#A8E66A] shadow-[0_0_20px_rgba(53,214,208,0.55)]"
            />
          </div>
        </div>

        <div className="h-px w-full bg-white/10" />

        <div className="space-y-2">
          <div className="flex items-end justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F5D85B] to-[#FF8A45] text-xs font-extrabold text-[#171323]">
                {getInitial(names.them)}
              </span>
              <span className="truncate font-heading text-sm font-bold text-white">{names.them}</span>
            </div>
            <CountUp
              value={doubleTexts.them}
              duration={1200}
              delay={440}
              className="font-display bg-gradient-to-r from-[#F5D85B] to-[#FF8A45] bg-clip-text text-[clamp(2.4rem,10.5vw,3.2rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-transparent"
            />
          </div>
          <div className="h-7 w-full overflow-hidden rounded-full bg-white/10 p-1">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${themPct}%` }}
              transition={{ delay: 0.5, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#F5D85B] to-[#FF8A45] shadow-[0_0_20px_rgba(245,216,91,0.45)]"
            />
          </div>
        </div>

        <p className="pt-1 text-center text-xs font-semibold text-white/80">
          <span className="font-bold text-[#A8E66A]">{leaderName}</span> · {doubleTexts.ratioText}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.5 }}
        className="relative z-10 space-y-2.5 text-center"
      >
        <p className="font-display text-lg font-bold leading-snug">
          {leaderName} sent{' '}
          <span className="text-[#35D6D0]">{leaderCount.toLocaleString('en-US')}</span> double texts.
        </p>
        <div className="mx-auto inline-block rounded-2xl border border-[#F5D85B]/35 bg-[#171323]/52 px-4 py-2.5 text-xs font-semibold text-[#FFE9A6] shadow-lg backdrop-blur-md">
          {otherName} sent {otherCount.toLocaleString('en-US')}. {doubleTexts.punchline}
        </div>
      </motion.div>
    </div>
  );
}
