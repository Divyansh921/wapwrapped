import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { CountUp } from '../components/CountUp';
import { LiquidBlob } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';
import { getInitial } from '../data/wrappedData';

interface SlideProps {
  data: WrappedData;
}

const SIZE = 240;
const STROKE = 44;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 8;
const CAP_OFFSET_PX = STROKE / 2 + GAP / 2;
const CAP_OFFSET_DEG = (CAP_OFFSET_PX / CIRCUMFERENCE) * 360;

export function Slide07Starters({ data }: SlideProps) {
  const { names, starters } = data;
  const { themPct, youPct, replySpeedNote, leader } = starters;
  const themDash = Math.max(10, (themPct / 100) * CIRCUMFERENCE - STROKE - GAP);
  const youDash = Math.max(10, (youPct / 100) * CIRCUMFERENCE - STROKE - GAP);

  const themAngleRad = ((themPct / 2 / 100) * 360 - 90) * (Math.PI / 180);
  const youAngleRad = (((themPct + youPct / 2) / 100) * 360 - 90) * (Math.PI / 180);

  const themLabelX = SIZE / 2 + Math.cos(themAngleRad) * RADIUS;
  const themLabelY = SIZE / 2 + Math.sin(themAngleRad) * RADIUS;
  const youLabelX = SIZE / 2 + Math.cos(youAngleRad) * RADIUS;
  const youLabelY = SIZE / 2 + Math.sin(youAngleRad) * RADIUS;

  const leaderName = leader === 'them' ? names.them : names.you;
  const leaderPct = leader === 'them' ? themPct : youPct;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(4.9rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(90% 65% at 15% 18%, #F45CB8 0%, transparent 56%), radial-gradient(85% 65% at 88% 82%, #35D6D0 0%, transparent 58%), linear-gradient(164deg, #2E105E 0%, #5F24A8 46%, #9E339D 85%, #C6439C 100%)',
      }}
    >
      <LiquidBlob
        id="s7-1"
        variant={3}
        color="#F5D85B"
        color2="#F45CB8"
        opacity={0.28}
        className="anim-float-drift absolute -right-24 top-10 h-60 w-60"
      />
      <LiquidBlob
        id="s7-2"
        variant={1}
        color="#35D6D0"
        color2="#7438E8"
        opacity={0.34}
        className="anim-blob-breathe absolute -bottom-24 -left-24 h-64 w-64"
      />
      <div aria-hidden="true" className="ww-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 text-center"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD7F0]">
          Conversation Energy
        </p>
        <h2 className="font-display mx-auto mt-1.5 max-w-[300px] text-[clamp(1.65rem,6vw,2.1rem)] font-bold leading-[1.12] tracking-[-0.025em]">
          Someone Had to Keep This Alive.
        </h2>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute h-52 w-52 rounded-full bg-gradient-to-tr from-[#F45CB8]/35 to-[#35D6D0]/30 blur-2xl"
          />
          <svg
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="relative h-auto w-full max-w-[216px] drop-shadow-[0_18px_36px_rgba(23,19,35,0.42)] sm:max-w-[240px]"
            role="img"
            aria-label={`${names.them} started ${themPct}% and ${names.you} started ${youPct}% of conversations`}
          >
            <defs>
              <linearGradient id="s7-them" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF75C3" />
                <stop offset="100%" stopColor="#FF8A45" />
              </linearGradient>
              <linearGradient id="s7-you" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#35D6D0" />
                <stop offset="100%" stopColor="#A8E66A" />
              </linearGradient>
            </defs>

            <circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth={STROKE}
            />

            {themPct >= 8 && (
              <motion.circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                fill="none"
                stroke="url(#s7-them)"
                strokeWidth={STROKE}
                strokeDasharray={`${themDash} ${CIRCUMFERENCE}`}
                strokeLinecap="round"
                transform={`rotate(${-90 + CAP_OFFSET_DEG} ${SIZE / 2} ${SIZE / 2})`}
                initial={{ strokeDashoffset: themDash, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{
                  strokeDashoffset: { delay: 0.2, duration: 1.05, ease: [0.22, 1, 0.36, 1] },
                  opacity: { delay: 0.18, duration: 0.15 },
                }}
              />
            )}

            {youPct >= 8 && (
              <motion.circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                fill="none"
                stroke="url(#s7-you)"
                strokeWidth={STROKE}
                strokeDasharray={`${youDash} ${CIRCUMFERENCE}`}
                strokeLinecap="round"
                transform={`rotate(${-90 + (themPct / 100) * 360 + CAP_OFFSET_DEG} ${SIZE / 2} ${SIZE / 2})`}
                initial={{ strokeDashoffset: youDash, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{
                  strokeDashoffset: { delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  opacity: { delay: 0.53, duration: 0.15 },
                }}
              />
            )}

            {themPct >= 14 && (
              <motion.text
                x={themLabelX}
                y={themLabelY}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#FFFFFF"
                fontSize="16.5"
                fontWeight="800"
                fontFamily="Sora, sans-serif"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.85, duration: 0.4 }}
              >
                {themPct}%
              </motion.text>
            )}
            {youPct >= 14 && (
              <motion.text
                x={youLabelX}
                y={youLabelY}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#171323"
                fontSize="15.5"
                fontWeight="800"
                fontFamily="Sora, sans-serif"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05, duration: 0.4 }}
              >
                {youPct}%
              </motion.text>
            )}
          </svg>

          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.45, type: 'spring', stiffness: 260, damping: 18 }}
            className="absolute flex h-24 w-24 flex-col items-center justify-center rounded-full border border-white/25 bg-[#1E0E3B]/90 text-center shadow-xl backdrop-blur-md"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold shadow-md ${
                leader === 'them'
                  ? 'bg-gradient-to-br from-[#F45CB8] to-[#FF8A45] text-white'
                  : 'bg-gradient-to-br from-[#35D6D0] to-[#A8E66A] text-[#171323]'
              }`}
            >
              {getInitial(leaderName)}
            </span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/75">
              MVP
            </span>
          </motion.div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-3 py-1.5 backdrop-blur-md">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#F45CB8] to-[#FF8A45] text-[11px] font-extrabold text-white">
              {getInitial(names.them)}
            </span>
            <span className="max-w-[88px] truncate text-xs font-bold">{names.them}</span>
            <CountUp value={themPct} suffix="%" delay={650} className="text-xs font-extrabold text-[#FFD2EE]" />
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-3 py-1.5 backdrop-blur-md">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#35D6D0] to-[#A8E66A] text-[11px] font-extrabold text-[#171323]">
              {getInitial(names.you)}
            </span>
            <span className="max-w-[88px] truncate text-xs font-bold">{names.you}</span>
            <CountUp value={youPct} suffix="%" delay={750} className="text-xs font-extrabold text-[#A8E66A]" />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="relative z-10 space-y-2.5 text-center"
      >
        <p className="font-display text-lg font-bold leading-snug">
          {leaderName} started{' '}
          <span className="text-[#F5D85B]">{leaderPct}%</span> of all conversations.
        </p>

        <div className="mx-auto flex max-w-[300px] items-center justify-center gap-2.5 rounded-2xl border border-[#35D6D0]/35 bg-[#171323]/42 px-4 py-2.5 shadow-lg backdrop-blur-md">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#35D6D0] to-[#A8E66A] text-[#171323]">
            <Zap className="h-4 w-4 fill-current" />
          </span>
          <p className="text-left text-xs font-semibold leading-snug text-white/90">
            {replySpeedNote}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
