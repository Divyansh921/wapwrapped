import { motion } from 'framer-motion';
import { CountUp } from '../components/CountUp';
import { LiquidBlob } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';
import { isYouLabel } from '../data/wrappedData';

interface SlideProps {
  data: WrappedData;
}

export function Slide10DaysOfSilence({ data }: SlideProps) {
  const { names, silence } = data;
  const pauseSenderName =
    silence.pauseSender === 'you'
      ? isYouLabel(names.you)
        ? 'you'
        : names.you
      : names.them;
  const senderName =
    silence.comebackSender === 'you'
      ? isYouLabel(names.you)
        ? 'you'
        : names.you
      : names.them;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(4.9rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(95% 65% at 80% 15%, #E65AA8 0%, transparent 56%), radial-gradient(90% 65% at 18% 86%, #7438E8 0%, transparent 60%), linear-gradient(166deg, #241242 0%, #4E1F7A 44%, #9A328B 78%, #DC52A3 100%)',
      }}
    >
      <LiquidBlob
        id="s10-1"
        variant={4}
        color="#7438E8"
        color2="#35D6D0"
        opacity={0.28}
        className="anim-blob-breathe absolute -left-24 top-16 h-60 w-60"
      />
      <LiquidBlob
        id="s10-2"
        variant={2}
        color="#F45CB8"
        color2="#FF8A45"
        opacity={0.34}
        className="anim-float-drift absolute -bottom-24 -right-20 h-64 w-64"
      />
      <div aria-hidden="true" className="ww-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 text-center"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD2EE]">
          Plot Twist
        </p>
        <h2 className="font-display mx-auto mt-1.5 max-w-[300px] text-[clamp(1.65rem,6.2vw,2.15rem)] font-bold leading-[1.1] tracking-[-0.025em]">
          So... What Happened Here?
        </h2>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="anim-pulse-ring absolute h-40 w-40 rounded-full border border-white/30"
          />
          <div
            aria-hidden="true"
            className="absolute h-44 w-44 rounded-full bg-gradient-to-tr from-[#F45CB8]/35 via-[#7438E8]/35 to-[#35D6D0]/25 blur-2xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.16, type: 'spring', stiffness: 210, damping: 18 }}
            className="relative flex flex-col items-center text-center"
          >
            <CountUp
              value={silence.days}
              duration={1100}
              delay={200}
              className="font-display bg-gradient-to-b from-white via-[#FFF2FB] to-[#FFD2EE] bg-clip-text text-[clamp(5.6rem,24vw,7.4rem)] font-extrabold leading-[0.84] tracking-[-0.06em] text-transparent drop-shadow-[0_18px_36px_rgba(23,19,35,0.42)]"
            />
            <span className="mt-2 rounded-full border border-white/25 bg-[#171323]/35 px-4 py-1 text-sm font-semibold text-white/95 backdrop-blur-md">
              {silence.days === 1 ? 'day of silence' : 'days of silence'}
            </span>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.55 }}
        className="relative z-10 space-y-3"
      >
        <div className="relative flex items-center px-7">
          <span className="relative z-10 h-4 w-4 shrink-0 rounded-full border-2 border-white bg-[#35D6D0] shadow-[0_0_16px_rgba(53,214,208,0.85)]" />
          <div className="relative mx-1 flex h-[3px] flex-1 items-center overflow-hidden rounded-full bg-white/20">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.45, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full rounded-full bg-gradient-to-r from-[#35D6D0] via-white/80 to-[#F45CB8]"
            />
          </div>
          <span className="relative z-10 h-4 w-4 shrink-0 rounded-full border-2 border-white bg-[#F45CB8] shadow-[0_0_16px_rgba(244,92,184,0.85)]" />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, type: 'spring', stiffness: 240, damping: 22 }}
            className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-white/28 bg-gradient-to-br from-[#35D6D0] to-[#269BBF] p-3 text-[#111C28] shadow-[0_14px_28px_rgba(53,214,208,0.28)]"
          >
            <div>
              <span className="inline-block rounded-full bg-[#111C28]/14 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider">
                Pause
              </span>
              <p className="font-display mt-1.5 text-xl font-extrabold leading-none">
                {silence.startDate}
              </p>
            </div>
            {silence.pauseText ? (
              <div className="relative mt-3 w-full rounded-2xl rounded-tl-[4px] bg-white/95 px-2.5 py-2 text-left text-[10.5px] font-bold leading-snug text-[#171323] shadow-sm">
                <svg
                  viewBox="0 0 10 10"
                  aria-hidden="true"
                  className="absolute -left-[5px] top-0 h-2.5 w-2.5 fill-white/95"
                >
                  <path d="M10,0 L0,0 C4,2 8,5 10,10 Z" />
                </svg>
                <p className="line-clamp-3 break-words">&ldquo;{silence.pauseText}&rdquo;</p>
                <p className="mt-1 truncate text-[9px] font-bold text-[#147D79]">
                  — {pauseSenderName}
                </p>
              </div>
            ) : (
              <div className="mt-3 rounded-2xl bg-[#111C28]/12 px-2.5 py-2 text-left">
                <p className="text-[11px] font-bold leading-tight text-[#111C28]">
                  Quiet pause began
                </p>
                <p className="mt-0.5 truncate text-[9.5px] font-semibold text-[#111C28]/70">
                  by {pauseSenderName}
                </p>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.72, type: 'spring', stiffness: 240, damping: 22 }}
            className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-white/28 bg-gradient-to-br from-[#F45CB8] to-[#FF8A45] p-3 text-white shadow-[0_14px_28px_rgba(244,92,184,0.34)]"
          >
            <div>
              <span className="inline-block rounded-full bg-white/22 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider">
                Comeback
              </span>
              <p className="font-display mt-1.5 text-xl font-extrabold leading-none">
                {silence.endDate}
              </p>
            </div>
            {silence.comebackText ? (
              <div className="relative mt-3 w-full rounded-2xl rounded-tr-[4px] bg-white px-2.5 py-2 text-right text-[10.5px] font-bold leading-snug text-[#171323] shadow-md">
                <svg
                  viewBox="0 0 10 10"
                  aria-hidden="true"
                  className="absolute -right-[5px] top-0 h-2.5 w-2.5 fill-white"
                >
                  <path d="M0,0 L10,0 C6,2 2,5 0,10 Z" />
                </svg>
                <p className="line-clamp-3 break-words">&ldquo;{silence.comebackText}&rdquo;</p>
                <p className="mt-1 truncate text-[9px] font-bold text-[#C92F8C]">
                  — {senderName}
                </p>
              </div>
            ) : (
              <div className="mt-3 rounded-2xl bg-white/18 px-2.5 py-2 text-right">
                <p className="text-[11px] font-bold leading-tight text-white">
                  Chat resumed
                </p>
                <p className="mt-0.5 truncate text-[9.5px] font-semibold text-white/80">
                  by {senderName}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
