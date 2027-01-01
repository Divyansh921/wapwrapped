import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { LiquidBlob, RisingBubbles } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';

interface SlideProps {
  data: WrappedData;
}

export function Slide13Archetype({ data }: SlideProps) {
  const { archetype, names } = data;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-[max(1.9rem,env(safe-area-inset-bottom))] pt-[max(4.85rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(95% 65% at 18% 18%, #F5D85B 0%, transparent 52%), radial-gradient(90% 65% at 88% 72%, #35D6D0 0%, transparent 58%), radial-gradient(85% 60% at 50% 42%, #F45CB8 0%, transparent 62%), linear-gradient(164deg, #271055 0%, #5F24B8 44%, #A83BA2 78%, #D9578E 100%)',
      }}
    >
      <LiquidBlob
        id="s13a-1"
        variant={2}
        color="#F5D85B"
        color2="#FF8A45"
        opacity={0.34}
        className="anim-blob-breathe absolute -right-24 -top-20 h-68 w-68"
      />
      <LiquidBlob
        id="s13a-2"
        variant={4}
        color="#35D6D0"
        color2="#7438E8"
        opacity={0.34}
        className="anim-float-drift absolute -bottom-24 -left-24 h-68 w-68"
      />

      <RisingBubbles
        bubbles={[
          { left: '10%', bottom: '20%', size: 14, delay: '0.2s', duration: '7s', drift: '14px', color: 'rgba(245,216,91,0.45)' },
          { left: '84%', bottom: '26%', size: 18, delay: '1.1s', duration: '8s', drift: '-14px', color: 'rgba(53,214,208,0.4)' },
          { left: '48%', bottom: '12%', size: 12, delay: '2.2s', duration: '7.4s', drift: '12px', color: 'rgba(255,255,255,0.35)' },
        ]}
      />
      <div aria-hidden="true" className="ww-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center"
      >
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-[#171323]/32 px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F5D85B] backdrop-blur-md">
          <Award className="h-3.5 w-3.5 shrink-0" /> Official Chat Verdict
        </span>
        <p className="mt-2 text-xs font-medium text-white/80">
          {names.you} × {names.them} · {archetype.basisLabel}
        </p>
      </motion.div>

      {/* Main Collectible Archetype Poster Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.14, type: 'spring', stiffness: 210, damping: 18 }}
        className="relative z-10 overflow-hidden rounded-[32px] border border-white/32 bg-[#160E2E]/58 px-5 py-5 text-center shadow-[0_26px_60px_rgba(14,6,30,0.48)] backdrop-blur-xl"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/14 to-transparent"
        />

        {/* Hero Badge Emoji */}
        <motion.div
          initial={{ scale: 0.4, rotate: -14 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.28, type: 'spring', stiffness: 240, damping: 14 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/40 bg-gradient-to-br from-[#F5D85B]/35 via-[#F45CB8]/35 to-[#35D6D0]/35 shadow-[0_14px_34px_rgba(244,92,184,0.38)]"
        >
          <span className="text-[2.65rem] leading-none" role="img" aria-label={archetype.title}>
            {archetype.emoji}
          </span>
        </motion.div>

        <h2 className="font-display mt-3.5 bg-gradient-to-r from-[#FFF6C8] via-white to-[#FFD2EE] bg-clip-text text-[clamp(1.7rem,6.5vw,2.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-transparent">
          {archetype.title}
        </h2>

        <p className="mt-2 font-heading text-sm font-bold leading-snug text-[#F5D85B]">
          &ldquo;{archetype.tagline}&rdquo;
        </p>

        <p className="mt-2.5 text-xs font-medium leading-relaxed text-white/85">
          {archetype.compliment}
        </p>

        {/* Personality trait pills */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
          {archetype.traits.map((trait, idx) => (
            <motion.span
              key={trait}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.55 + idx * 0.08 }}
              className="whitespace-nowrap rounded-full border border-white/22 bg-white/12 px-3 py-1 text-[10px] font-bold tracking-wide text-white"
            >
              {trait}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* 3 Data-Backed Receipt Chips */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.62, duration: 0.5 }}
        className="relative z-10 grid grid-cols-3 gap-2"
      >
        {archetype.receipts.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center justify-center rounded-2xl border border-white/22 bg-[#171323]/42 px-2 py-2.5 text-center backdrop-blur-md"
          >
            <span className="font-display text-base font-extrabold leading-none text-white tabular-nums">
              {item.value}
            </span>
            <span className="mt-1 whitespace-nowrap text-[9px] font-semibold uppercase tracking-wider text-white/65">
              {item.label}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
