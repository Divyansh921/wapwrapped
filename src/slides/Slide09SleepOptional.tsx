import { motion } from 'framer-motion';
import { MoonStar } from 'lucide-react';
import { CountUp } from '../components/CountUp';
import { Starfield } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';

interface SlideProps {
  data: WrappedData;
}

export function Slide09SleepOptional({ data }: SlideProps) {
  const { lateHours } = data;
  const maxVal = Math.max(10, lateHours.maxCount * 1.15);

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(4.9rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(95% 65% at 24% 20%, #632784 0%, transparent 58%), radial-gradient(85% 60% at 80% 80%, #F45CB8 0%, transparent 62%), linear-gradient(180deg, #120C29 0%, #241954 44%, #4D2485 78%, #A23799 100%)',
      }}
    >
      <Starfield className="opacity-85" />

      <svg
        viewBox="0 0 400 180"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-25"
      >
        <path
          d="M0,45 C100,98 205,12 310,66 C355,88 380,62 400,54 L400,180 L0,180 Z"
          fill="#F45CB8"
        />
        <path
          d="M0,102 C105,62 215,140 325,95 C365,80 385,90 400,86 L400,180 L0,180 Z"
          fill="#7438E8"
        />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-16 h-40 w-40 rounded-full border border-white/10"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFD2EE] backdrop-blur-md">
          <MoonStar className="h-3.5 w-3.5 text-[#F5D85B]" /> Night Owl Index
        </span>
        <h2 className="font-display mx-auto mt-2.5 max-w-[290px] text-[clamp(1.65rem,6.2vw,2.15rem)] font-bold leading-[1.1] tracking-[-0.025em]">
          Sleep Was Clearly Optional.
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.55 }}
        className="relative z-10 rounded-[28px] border border-white/16 bg-[#0F0B22]/55 px-4 pb-4 pt-8 shadow-[0_24px_54px_rgba(8,5,18,0.52)] backdrop-blur-md"
      >
        <div className="relative flex h-56 items-end justify-between gap-3">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-white/12" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-white/12" />

          {lateHours.bars.map((bar, idx) => {
            const pct = Math.max(9, (bar.count / maxVal) * 100);
            return (
              <div
                key={bar.label}
                className="relative flex h-full flex-1 flex-col items-center justify-end"
              >
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 + idx * 0.08 }}
                  className={`font-display mb-1.5 text-xs font-extrabold tabular-nums ${
                    bar.isPeak ? 'text-[#F5D85B]' : 'text-white/75'
                  }`}
                >
                  {bar.count.toLocaleString('en-US')}
                </motion.span>
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    delay: 0.28 + idx * 0.09,
                    duration: 0.72,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    height: `${pct}%`,
                    transformOrigin: 'bottom',
                    background: bar.isPeak
                      ? 'linear-gradient(180deg, #F5D85B 0%, #FF8A45 35%, #F45CB8 75%, #7438E8 100%)'
                      : 'linear-gradient(180deg, #F45CB8 0%, #7438E8 100%)',
                    opacity: bar.isPeak ? 1 : 0.72,
                    boxShadow: bar.isPeak
                      ? '0 0 26px rgba(244,92,184,0.65), 0 0 12px rgba(245,216,91,0.4)'
                      : 'none',
                  }}
                  className={`w-full rounded-t-[18px] rounded-b-[10px] ${
                    bar.isPeak ? 'ring-2 ring-[#FFF5BF]/80' : ''
                  }`}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 text-[10.5px] font-bold">
          {lateHours.bars.map((bar) => (
            <span
              key={bar.label}
              className={`flex-1 whitespace-nowrap text-center ${
                bar.isPeak
                  ? 'rounded-full bg-[#F5D85B] py-0.5 text-[#171323]'
                  : 'text-white/70'
              }`}
            >
              {bar.label}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.55 }}
        className="relative z-10 text-center"
      >
        <div className="mx-auto inline-flex flex-col items-center rounded-[26px] border border-white/20 bg-white/12 px-6 py-3.5 shadow-xl backdrop-blur-md">
          <CountUp
            value={lateHours.totalMidnightToFour}
            duration={1300}
            delay={520}
            className="font-display bg-gradient-to-r from-[#F5D85B] via-[#FFD2EE] to-[#35D6D0] bg-clip-text text-4xl font-extrabold leading-none tracking-[-0.04em] text-transparent"
          />
          <p className="mt-1.5 text-xs font-semibold text-white/85">
            texts between midnight and 4 AM
          </p>
        </div>
      </motion.div>
    </div>
  );
}
