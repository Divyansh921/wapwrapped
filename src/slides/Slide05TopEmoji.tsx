import { motion } from 'framer-motion';
import { CountUp } from '../components/CountUp';
import { LiquidBlob } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';
import { getInitial } from '../data/wrappedData';

interface SlideProps {
  data: WrappedData;
}

const BUBBLE_POSITIONS = [
  { delay: 0.6, bobClass: 'anim-float-slow' },
  { delay: 0.72, bobClass: 'anim-float-drift' },
  { delay: 0.84, bobClass: 'anim-float-slow' },
];

export function Slide05TopEmoji({ data }: SlideProps) {
  const { emojis, names, scopeLabel, scope } = data;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-[max(4.75rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(95% 68% at 50% 38%, #FF8A45 0%, transparent 56%), radial-gradient(85% 70% at 88% 12%, #F45CB8 0%, transparent 55%), radial-gradient(80% 65% at 12% 85%, #F45CB8 0%, transparent 58%), linear-gradient(162deg, #331066 0%, #7438E8 42%, #D4479F 76%, #FF8A45 100%)',
      }}
    >
      <LiquidBlob
        id="s5-1"
        variant={1}
        color="#F5D85B"
        color2="#FF8A45"
        opacity={0.36}
        className="anim-blob-breathe absolute -right-24 -top-20 h-72 w-72"
      />
      <LiquidBlob
        id="s5-2"
        variant={4}
        color="#F45CB8"
        color2="#7438E8"
        opacity={0.44}
        className="anim-float-drift absolute -bottom-24 -left-24 h-72 w-72"
      />

      <svg
        viewBox="0 0 400 110"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-22"
      >
        <path
          d="M0,45 C90,95 180,10 280,58 C340,86 375,40 400,32 L400,110 L0,110 Z"
          fill="#F5D85B"
        />
      </svg>

      <div aria-hidden="true" className="ww-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 text-center"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFE8B6]">
          Signature Mood
        </p>
        <h2 className="font-display mx-auto mt-1 max-w-[290px] text-[clamp(1.55rem,5.8vw,2.05rem)] font-bold leading-[1.1] tracking-[-0.025em]">
          One Emoji. Your Entire {scope === 'all' ? 'Chat' : 'Year'}.
        </h2>
      </motion.div>

      {/* Centerpiece Giant Animated Emoji + Hero Number */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="anim-pulse-ring absolute h-36 w-36 rounded-full border-2 border-white/40"
          />
          <div
            aria-hidden="true"
            className="absolute h-40 w-40 rounded-full bg-gradient-to-tr from-[#F5D85B]/45 via-[#FF8A45]/40 to-[#F45CB8]/45 blur-2xl"
          />
          <motion.div
            initial={{ scale: 0.25, rotate: -22, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.16, type: 'spring', stiffness: 210, damping: 14 }}
            className="relative flex h-[126px] w-[126px] items-center justify-center rounded-full border border-white/35 bg-white/18 shadow-[0_24px_60px_rgba(23,19,35,0.28)] backdrop-blur-md sm:h-[136px] sm:w-[136px]"
          >
            <motion.span
              role="img"
              aria-label="Top emoji"
              animate={{
                rotate: [0, -7, 7, -4, 0],
                scale: [1, 1.07, 1.02, 1.05, 1],
              }}
              transition={{
                delay: 0.75,
                repeat: Infinity,
                repeatDelay: 2.2,
                duration: 1.2,
                ease: 'easeInOut',
              }}
              className="select-none text-[clamp(4.1rem,17vw,5.4rem)] leading-none drop-shadow-[0_14px_24px_rgba(23,19,35,0.3)]"
            >
              {emojis.hero.emoji}
            </motion.span>
          </motion.div>

          <span
            aria-hidden="true"
            className="anim-twinkle absolute -left-4 top-4 h-2.5 w-2.5 rounded-full bg-[#F5D85B] shadow-[0_0_12px_#F5D85B]"
          />
          <span
            aria-hidden="true"
            className="anim-twinkle absolute -right-3 bottom-6 h-3 w-3 rounded-full bg-[#35D6D0] shadow-[0_0_12px_#35D6D0]"
            style={{ animationDelay: '0.9s' }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.5 }}
          className="mt-3 flex flex-col items-center text-center"
        >
          <CountUp
            value={emojis.hero.count}
            duration={1300}
            delay={300}
            className="font-display bg-gradient-to-b from-white via-[#FFF7DC] to-[#FFD29D] bg-clip-text text-[clamp(2.9rem,12.5vw,3.9rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-transparent drop-shadow-[0_12px_24px_rgba(23,19,35,0.34)]"
          />
          <span className="mt-0.5 text-xs font-semibold text-white/90">
            times used {scope === 'all' ? 'overall' : `in ${scopeLabel}`}
          </span>
        </motion.div>
      </div>

      {/* Bottom section: Floating runners-up bubbles + NEW Who Used Which Emoji Most! */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        {/* Runners-up orbital bubbles */}
        {emojis.runnersUp.length > 0 && (
          <div className="flex w-full items-center justify-center gap-2.5">
            {emojis.runnersUp.map((item, idx) => {
              const pos = BUBBLE_POSITIONS[idx] ?? BUBBLE_POSITIONS[0];
              const isCenter = idx === 1;
              return (
                <motion.div
                  key={`${item.emoji}-${idx}`}
                  initial={{ opacity: 0, scale: 0.4, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: pos.delay,
                    type: 'spring',
                    stiffness: 240,
                    damping: 16,
                  }}
                  className={`${pos.bobClass} ${isCenter ? '-translate-y-1' : 'translate-y-0.5'}`}
                >
                  <div
                    className={`flex flex-col items-center justify-center rounded-full border border-white/35 bg-white/16 shadow-[0_12px_26px_rgba(23,19,35,0.26)] backdrop-blur-md ${
                      isCenter ? 'h-[76px] w-[76px]' : 'h-[68px] w-[68px]'
                    }`}
                    style={{
                      boxShadow: `0 12px 26px rgba(23,19,35,0.24), inset 0 1px 14px ${item.color ?? '#F45CB8'}44`,
                    }}
                  >
                    <span className="text-2xl leading-none" role="img" aria-label="Emoji">
                      {item.emoji}
                    </span>
                    <CountUp
                      value={item.count}
                      delay={680 + idx * 100}
                      duration={950}
                      className="font-display mt-0.5 text-xs font-extrabold leading-none text-white"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* NEW: Per-person #1 most used emoji spotlight */}
        {(emojis.youTop || emojis.themTop) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78, duration: 0.5 }}
            className="w-full rounded-[24px] border border-white/24 bg-[#171323]/34 p-2.5 shadow-xl backdrop-blur-md"
          >
            <p className="mb-2 text-center text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#FFE8B6]">
              Each person&apos;s #1 emoji
            </p>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 rounded-2xl border border-[#35D6D0]/35 bg-gradient-to-br from-[#35D6D0]/22 to-[#A8E66A]/18 px-2.5 py-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A8E66A] text-[10px] font-extrabold text-[#171323]">
                  {getInitial(names.you)}
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-[10.5px] font-bold text-white">{names.you}</p>
                  <p className="text-[9.5px] font-semibold text-[#D8FFB0] tabular-nums">
                    {emojis.youTop ? `${emojis.youTop.count.toLocaleString('en-US')}×` : '—'}
                  </p>
                </div>
                <span className="text-2xl leading-none" role="img" aria-label="Your top emoji">
                  {emojis.youTop?.emoji ?? '💬'}
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-2xl border border-[#F45CB8]/40 bg-gradient-to-br from-[#F45CB8]/24 to-[#FF8A45]/20 px-2.5 py-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F45CB8] text-[10px] font-extrabold text-white">
                  {getInitial(names.them)}
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-[10.5px] font-bold text-white">{names.them}</p>
                  <p className="text-[9.5px] font-semibold text-[#FFD2EE] tabular-nums">
                    {emojis.themTop ? `${emojis.themTop.count.toLocaleString('en-US')}×` : '—'}
                  </p>
                </div>
                <span className="text-2xl leading-none" role="img" aria-label="Their top emoji">
                  {emojis.themTop?.emoji ?? '💬'}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
