import { motion } from 'framer-motion';
import { LiquidBlob } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';
import { getInitial } from '../data/wrappedData';

interface SlideProps {
  data: WrappedData;
}

export function Slide12EmotionalDept({ data }: SlideProps) {
  const { names, emotional } = data;
  const maxBar = Math.max(10, emotional.maxBar);
  const speakerName = emotional.highlightSpeaker === 'them' ? names.them : names.you;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-[max(1.9rem,env(safe-area-inset-bottom))] pt-[max(4.8rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(95% 65% at 84% 16%, #F45CB8 0%, transparent 56%), radial-gradient(85% 65% at 15% 84%, #35D6D0 0%, transparent 58%), linear-gradient(164deg, #1B1342 0%, #3F239C 42%, #2B4EB5 72%, #8F379E 100%)',
      }}
    >
      <LiquidBlob
        id="s12-1"
        variant={2}
        color="#F45CB8"
        color2="#7438E8"
        opacity={0.34}
        className="anim-blob-breathe absolute -left-24 top-12 h-60 w-60"
      />
      <LiquidBlob
        id="s12-2"
        variant={4}
        color="#35D6D0"
        color2="#2B4EB5"
        opacity={0.32}
        className="anim-float-drift absolute -bottom-24 -right-20 h-64 w-64"
      />
      <div aria-hidden="true" className="ww-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 text-center"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D7E6FF]">
          Vibe Breakdown
        </p>
        <h2 className="font-display mx-auto mt-1.5 max-w-[300px] text-[clamp(1.65rem,6.2vw,2.1rem)] font-bold leading-[1.1] tracking-[-0.025em]">
          The Emotional Department.
        </h2>

        <div className="mt-3 inline-flex max-w-full items-center gap-3 rounded-full border border-white/18 bg-[#120D2A]/40 px-3.5 py-1.5 backdrop-blur-md">
          <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#35D6D0] to-[#4E7CFF] text-[9px] font-extrabold text-[#171323]">
              {getInitial(names.you)}
            </span>
            <span className="max-w-[82px] truncate">{names.you}</span>
          </span>
          <span className="h-3 w-px bg-white/20" />
          <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F45CB8] to-[#FF8A45] text-[9px] font-extrabold text-white">
              {getInitial(names.them)}
            </span>
            <span className="max-w-[82px] truncate">{names.them}</span>
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.55 }}
        className="relative z-10 rounded-[28px] border border-white/18 bg-[#100B28]/52 px-2.5 pb-3.5 pt-6 shadow-[0_22px_48px_rgba(10,8,28,0.48)] backdrop-blur-md"
      >
        <div className="relative grid h-48 grid-cols-4 items-end gap-1.5 sm:h-52">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-white/12" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-white/12" />

          {emotional.categories.map((cat, idx) => {
            const youH = Math.max(6, (cat.you / maxBar) * 100);
            const themH = Math.max(6, (cat.them / maxBar) * 100);
            return (
              <div
                key={cat.key}
                className={`relative flex h-full items-end justify-center gap-1 px-0.5 ${
                  cat.highlight ? 'rounded-2xl bg-[#F45CB8]/14 ring-1 ring-[#F45CB8]/40' : ''
                }`}
              >
                <div className="flex h-full flex-col items-center justify-end">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.72 + idx * 0.08 }}
                    className="mb-1 text-[8px] font-bold tracking-tight tabular-nums text-[#9EF7F2]"
                  >
                    {cat.you.toLocaleString('en-US')}
                  </motion.span>
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.3 + idx * 0.08, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      height: `${youH * 0.86}%`,
                      transformOrigin: 'bottom',
                      background: 'linear-gradient(180deg, #35D6D0 0%, #4E7CFF 100%)',
                    }}
                    className="w-4 rounded-t-full rounded-b-md shadow-[0_0_14px_rgba(53,214,208,0.45)] sm:w-5"
                  />
                </div>
                <div className="flex h-full flex-col items-center justify-end">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.78 + idx * 0.08 }}
                    className="mb-1 text-[8px] font-bold tracking-tight tabular-nums text-[#FFD2EE]"
                  >
                    {cat.them.toLocaleString('en-US')}
                  </motion.span>
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.38 + idx * 0.08, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      height: `${themH * 0.86}%`,
                      transformOrigin: 'bottom',
                      background: 'linear-gradient(180deg, #FF74C6 0%, #F45CB8 55%, #7438E8 100%)',
                    }}
                    className="w-4 rounded-t-full rounded-b-md shadow-[0_0_14px_rgba(244,92,184,0.45)] sm:w-5"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 grid grid-cols-4 gap-1.5 text-center">
          {emotional.categories.map((cat) => (
            <div key={cat.key} className="flex flex-col items-center gap-0.5">
              <span className="text-base leading-none" role="img" aria-label={cat.key}>
                {cat.emoji}
              </span>
              <span
                className={`whitespace-nowrap text-[10px] font-bold ${
                  cat.highlight ? 'text-[#FFD2EE]' : 'text-white/75'
                }`}
              >
                {cat.key}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.56, type: 'spring', stiffness: 220, damping: 20 }}
        className="relative z-10 overflow-hidden rounded-[26px] border border-white/25 bg-gradient-to-r from-[#F45CB8]/30 via-[#7438E8]/35 to-[#35D6D0]/25 p-4 text-center shadow-[0_18px_40px_rgba(23,19,35,0.35)] backdrop-blur-md"
      >
        <p className="text-xs font-semibold text-white/85">
          {speakerName} says &ldquo;{emotional.highlightWord}&rdquo;
        </p>
        <p className="font-display my-0.5 bg-gradient-to-r from-[#F5D85B] via-[#FFD2EE] to-[#35D6D0] bg-clip-text text-[clamp(2.4rem,10.5vw,3.15rem)] font-extrabold leading-none tracking-[-0.04em] text-transparent">
          {emotional.highlightMultiplier}
        </p>
        <p className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#171323]/40 px-3 py-0.5 text-[11px] font-semibold text-[#A8E66A]">
          {emotional.laughLine}
        </p>
      </motion.div>
    </div>
  );
}
