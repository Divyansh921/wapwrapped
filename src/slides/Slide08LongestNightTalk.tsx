import { motion } from 'framer-motion';
import { Calendar, MessageCircle } from 'lucide-react';
import { Starfield, FloatingChatIcon } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';

interface SlideProps {
  data: WrappedData;
}

export function Slide08LongestNightTalk({ data }: SlideProps) {
  const { longestNightTalk } = data;
  const [startClock, startPeriod = ''] = longestNightTalk.startTimeLabel.split(' ');
  const [endClock, endPeriod = ''] = longestNightTalk.endTimeLabel.split(' ');

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(4.8rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(90% 60% at 74% 18%, #7438E8 0%, transparent 56%), radial-gradient(90% 55% at 22% 88%, #F45CB8 0%, transparent 62%), linear-gradient(180deg, #090617 0%, #17123A 46%, #341D6E 78%, #632784 100%)',
      }}
    >
      <Starfield />

      {/* Organic curved night horizon connecting seamlessly into Slide 9 */}
      <svg
        viewBox="0 0 400 130"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full opacity-35"
      >
        <path
          d="M0,58 C90,22 210,104 310,48 C355,22 385,38 400,32 L400,130 L0,130 Z"
          fill="#8F318C"
        />
        <path
          d="M0,90 C110,55 215,120 330,78 C365,66 385,76 400,72 L400,130 L0,130 Z"
          fill="#F45CB8"
          opacity="0.45"
        />
      </svg>

      {/* Floating late-night message bubbles */}
      <div
        aria-hidden="true"
        className="anim-float-slow pointer-events-none absolute left-4 top-[31%] w-12 opacity-40"
      >
        <FloatingChatIcon fill="rgba(116,56,232,0.5)" stroke="rgba(255,255,255,0.4)" />
      </div>
      <div
        aria-hidden="true"
        className="anim-float-drift pointer-events-none absolute right-4 top-[55%] w-11 -scale-x-100 opacity-40"
      >
        <FloatingChatIcon fill="rgba(244,92,184,0.45)" stroke="rgba(255,255,255,0.4)" />
      </div>

      {/* Moon + Exact Title */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -14, scale: 0.72 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, type: 'spring', stiffness: 210 }}
          className="relative mb-2 flex items-center justify-center"
        >
          <div
            aria-hidden="true"
            className="absolute h-18 w-18 rounded-full bg-[#F5D85B]/30 blur-xl"
          />
          <svg viewBox="0 0 80 80" className="relative h-14 w-14 drop-shadow-[0_0_24px_rgba(245,216,91,0.5)]" aria-hidden="true">
            <defs>
              <linearGradient id="s8-moon" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF7C2" />
                <stop offset="65%" stopColor="#F5D85B" />
                <stop offset="100%" stopColor="#FF8A45" />
              </linearGradient>
            </defs>
            <path d="M52 12A28 28 0 1 0 68 54 22 22 0 1 1 52 12Z" fill="url(#s8-moon)" />
            <circle cx="62" cy="20" r="2.2" fill="#FFF7C2" />
            <circle cx="71" cy="30" r="1.5" fill="#F45CB8" />
          </svg>
        </motion.div>

        <span className="mb-1.5 inline-flex items-center rounded-full border border-[#35D6D0]/35 bg-[#35D6D0]/12 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#35D6D0] backdrop-blur-md">
          Longest Late Night Talk
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.55 }}
          className="font-display max-w-[300px] text-[clamp(1.55rem,5.8vw,2rem)] font-bold leading-[1.12] tracking-[-0.02em]"
        >
          The World Was Sleeping.
          <span className="mt-0.5 block bg-gradient-to-r from-[#35D6D0] via-[#F45CB8] to-[#F5D85B] bg-clip-text text-transparent">
            Not You.
          </span>
        </motion.h2>
      </div>

      {/* Giant Total Duration Hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.24, type: 'spring', stiffness: 200, damping: 18 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 scale-125 rounded-full bg-gradient-to-tr from-[#7438E8]/45 via-[#F45CB8]/35 to-[#35D6D0]/30 blur-3xl"
        />
        <span className="font-display bg-gradient-to-b from-white via-[#F5EDFF] to-[#FFD2EE] bg-clip-text text-[clamp(3.8rem,16.5vw,5.1rem)] font-extrabold leading-[0.94] tracking-[-0.05em] text-transparent drop-shadow-[0_18px_40px_rgba(116,56,232,0.55)]">
          {longestNightTalk.durationLabel}
        </span>
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3.5 py-1 text-xs font-semibold text-white/90 backdrop-blur-md">
          <Calendar className="h-3.5 w-3.5 text-[#F5D85B]" />
          <span>{longestNightTalk.dateLabel}</span>
        </p>
      </motion.div>

      {/* Digital-Clock Start → End Time Frame Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.55 }}
        className="relative z-10 w-full space-y-2.5"
      >
        <div className="relative overflow-hidden rounded-[26px] border border-[#35D6D0]/35 bg-[#09071A]/78 px-4 py-4 shadow-[0_18px_45px_rgba(0,0,0,0.55),inset_0_0_24px_rgba(116,56,232,0.28)] backdrop-blur-md">
          <p className="mb-2.5 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#35D6D0]">
            Time frame
          </p>

          <div className="flex items-center justify-between gap-2">
            {/* Start time */}
            <div className="flex flex-col items-start">
              <span className="text-[9.5px] font-semibold uppercase tracking-wider text-white/50">
                Started
              </span>
              <div className="font-mono-clock mt-0.5 flex items-baseline gap-1">
                <span className="text-[clamp(1.35rem,5.5vw,1.65rem)] font-extrabold text-white">
                  {startClock}
                </span>
                {startPeriod && (
                  <span className="rounded bg-[#7438E8]/40 px-1 py-0.5 text-[9.5px] font-extrabold text-[#FFD2EE]">
                    {startPeriod}
                  </span>
                )}
              </div>
            </div>

            {/* Animated glowing span bridge */}
            <div className="flex flex-1 flex-col items-center px-1">
              <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/15">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.7, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-[#35D6D0] via-[#F45CB8] to-[#F5D85B]"
                />
              </div>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white/55">
                nonstop
              </span>
            </div>

            {/* End time */}
            <div className="flex flex-col items-end">
              <span className="text-[9.5px] font-semibold uppercase tracking-wider text-white/50">
                Ended
              </span>
              <div className="font-mono-clock mt-0.5 flex items-baseline gap-1">
                <span className="text-[clamp(1.35rem,5.5vw,1.65rem)] font-extrabold text-[#F5D85B] drop-shadow-[0_0_12px_rgba(245,216,91,0.45)]">
                  {endClock}
                </span>
                {endPeriod && (
                  <span className="rounded bg-[#F45CB8]/30 px-1 py-0.5 text-[9.5px] font-extrabold text-[#FFE6A3]">
                    {endPeriod}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-md">
            <MessageCircle className="h-3.5 w-3.5 text-[#F45CB8]" />
            <span>
              <strong className="font-display text-white tabular-nums">
                {longestNightTalk.messageCount.toLocaleString('en-US')}
              </strong>{' '}
              messages exchanged that night
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
