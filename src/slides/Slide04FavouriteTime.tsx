import { motion } from 'framer-motion';
import { CountUp } from '../components/CountUp';
import type { WrappedData } from '../lib/wrappedStats';

interface SlideProps {
  data: WrappedData;
}

export function Slide04FavouriteTime({ data }: SlideProps) {
  const { hourly } = data;
  const maxVal = Math.max(10, hourly.maxCount);
  const hourAngleDeg = ((hourly.peakHour24 % 12) / 12) * 360 - 90;
  const hourX = 18 + Math.cos((hourAngleDeg * Math.PI) / 180) * 6.8;
  const hourY = 18 + Math.sin((hourAngleDeg * Math.PI) / 180) * 6.8;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-[max(1.9rem,env(safe-area-inset-bottom))] pt-[max(4.8rem,env(safe-area-inset-top))] text-[#171323]"
      style={{
        background:
          'radial-gradient(95% 65% at 82% 14%, #FFE88E 0%, transparent 58%), radial-gradient(85% 65% at 15% 88%, #FF8A45 0%, transparent 60%), linear-gradient(165deg, #FFF199 0%, #F5D85B 42%, #FFC252 78%, #FFA24C 100%)',
      }}
    >
      <svg
        viewBox="0 0 360 640"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle cx="340" cy="40" r="190" stroke="#7438E8" strokeWidth="26" opacity="0.14" />
        <circle cx="340" cy="40" r="138" stroke="#F45CB8" strokeWidth="14" opacity="0.16" />
        <circle cx="15" cy="590" r="175" stroke="#7438E8" strokeWidth="32" opacity="0.15" />
        <circle cx="15" cy="590" r="115" stroke="#FFFFFF" strokeWidth="14" opacity="0.28" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = 180 + Math.cos(angle) * 206;
          const y1 = 290 + Math.sin(angle) * 206;
          const x2 = 180 + Math.cos(angle) * 222;
          const y2 = 290 + Math.sin(angle) * 222;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#171323"
              strokeWidth={i % 3 === 0 ? 3 : 1.5}
              strokeLinecap="round"
              opacity="0.12"
            />
          );
        })}
      </svg>

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 18 }}
          className="mb-2.5 flex items-center gap-2 rounded-full border border-[#171323]/12 bg-white/55 px-3 py-1.5 shadow-sm backdrop-blur-md"
        >
          <svg viewBox="0 0 36 36" className="h-7 w-7 shrink-0" aria-hidden="true">
            <circle cx="18" cy="18" r="16" fill="#7438E8" />
            <circle cx="18" cy="18" r="13.5" fill="#FFFDF2" />
            {[0, 90, 180, 270].map((deg) => (
              <circle
                key={deg}
                cx={18 + Math.cos(((deg - 90) * Math.PI) / 180) * 10.5}
                cy={18 + Math.sin(((deg - 90) * Math.PI) / 180) * 10.5}
                r="1.1"
                fill="#7438E8"
              />
            ))}
            <motion.line
              x1="18"
              y1="18"
              x2="18"
              y2="8"
              stroke="#171323"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ rotate: -180 }}
              animate={{ rotate: 0 }}
              transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '18px 18px' }}
            />
            <motion.line
              x1="18"
              y1="18"
              x2={hourX}
              y2={hourY}
              stroke="#F45CB8"
              strokeWidth="2.6"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            />
            <circle cx="18" cy="18" r="2" fill="#171323" />
          </svg>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B21B6]">
            Peak Rhythm
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="font-display max-w-[300px] text-[clamp(1.6rem,6vw,2.1rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#171323]"
        >
          Your Chat Has a Favourite Time.
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="relative z-10 rounded-[28px] border border-[#171323]/10 bg-[#171323]/[0.07] px-3 pb-3.5 pt-8 shadow-inner backdrop-blur-sm"
      >
        <div className="relative flex h-40 items-end justify-between gap-[2px] sm:h-48 sm:gap-[3px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-[#171323]/15" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-[#171323]/15" />

          {hourly.buckets.map((bucket, idx) => {
            const heightPct = Math.max(5, (bucket.count / maxVal) * 100);
            const badgePosClass =
              idx >= hourly.buckets.length - 3
                ? 'right-0'
                : idx <= 2
                  ? 'left-0'
                  : 'left-1/2 -translate-x-1/2';
            return (
              <div
                key={bucket.label}
                className="relative flex h-full flex-1 flex-col items-center justify-end"
              >
                {bucket.isPeak && (
                  <motion.span
                    initial={{ opacity: 0, y: 6, scale: 0.7 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.85, type: 'spring', stiffness: 260, damping: 18 }}
                    style={{ bottom: `calc(${heightPct}% + 6px)` }}
                    className={`pointer-events-none absolute z-10 whitespace-nowrap rounded-full bg-[#171323] px-2 py-0.5 text-[9px] font-extrabold text-[#F5D85B] shadow-lg ${badgePosClass}`}
                  >
                    {hourly.peakLabel}
                  </motion.span>
                )}
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    delay: 0.2 + idx * 0.024,
                    duration: 0.58,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    height: `${heightPct}%`,
                    transformOrigin: 'bottom',
                    background: bucket.isPeak
                      ? 'linear-gradient(180deg, #F45CB8 0%, #7438E8 55%, #3C168E 100%)'
                      : 'linear-gradient(180deg, #7438E8 0%, #442299 100%)',
                    boxShadow: bucket.isPeak
                      ? '0 6px 18px rgba(116,56,232,0.52)'
                      : 'none',
                    opacity: bucket.isPeak ? 1 : 0.72,
                  }}
                  className={`w-full rounded-full ${bucket.isPeak ? 'ring-1.5 ring-white/90' : ''}`}
                  title={`${bucket.fullLabel}: ${bucket.count.toLocaleString()}`}
                />
              </div>
            );
          })}
        </div>

        {/* Clean evenly spaced 24-hour axis ticks including 11p */}
        <div className="mt-2.5 flex items-center justify-between text-[9px] font-bold text-[#171323]/70">
          {['12a', '4a', '8a', '12p', '4p', '8p', '11p'].map((tick) => {
            const isPeakTick =
              hourly.buckets.find((b) => b.isPeak)?.label === tick;
            return (
              <span
                key={tick}
                className={
                  isPeakTick
                    ? 'rounded-full bg-[#7438E8] px-1.5 py-0.5 text-white'
                    : ''
                }
              >
                {tick}
              </span>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.55 }}
        className="relative z-10 overflow-hidden rounded-[26px] bg-[#171323] p-4 text-white shadow-[0_20px_40px_rgba(23,19,35,0.32)]"
      >
        <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#7438E8]/45 blur-xl" />
        <div className="pointer-events-none absolute -bottom-8 left-10 h-20 w-20 rounded-full bg-[#F45CB8]/35 blur-xl" />

        <div className="relative flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5D85B]">
              Most alive at
            </p>
            <p className="font-display mt-0.5 text-3xl font-extrabold leading-none tracking-[-0.03em]">
              {hourly.peakLabel}
            </p>
          </div>

          <div className="h-11 w-px bg-white/15" />

          <div className="text-right">
            <CountUp
              value={hourly.peakCount}
              duration={1300}
              delay={520}
              className="font-display bg-gradient-to-r from-[#F5D85B] via-[#FF8A45] to-[#F45CB8] bg-clip-text text-[1.9rem] font-extrabold leading-none tracking-[-0.04em] text-transparent"
            />
            <p className="mt-1 text-[10.5px] font-medium text-white/75">
              messages · {hourly.peakWindowLabel}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
