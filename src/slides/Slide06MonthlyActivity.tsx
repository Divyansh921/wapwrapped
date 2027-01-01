import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { CountUp } from '../components/CountUp';
import { LiquidBlob } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';

interface SlideProps {
  data: WrappedData;
}

function buildSmoothPath(points: { x: number; y: number }[]) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x},${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(2)},${cp1y.toFixed(2)} ${cp2x.toFixed(2)},${cp2y.toFixed(2)} ${p2.x.toFixed(2)},${p2.y.toFixed(2)}`;
  }
  return d;
}

const CHART_W = 330;
const CHART_H = 195;
const PAD_X = 16;
const PAD_TOP = 36;
const PAD_BOTTOM = 16;

export function Slide06MonthlyActivity({ data }: SlideProps) {
  const { monthly } = data;
  const maxY = Math.max(10, monthly.maxCount * 1.12);
  const innerW = CHART_W - PAD_X * 2;
  const innerH = CHART_H - PAD_TOP - PAD_BOTTOM;

  const points = monthly.months.map((d, i) => ({
    ...d,
    x: PAD_X + (i / (monthly.months.length - 1)) * innerW,
    y: PAD_TOP + innerH - (d.count / maxY) * innerH,
  }));

  const peak = points.find((p) => p.isPeak) ?? points[0];
  const linePath = buildSmoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x},${CHART_H - PAD_BOTTOM} L ${points[0].x},${CHART_H - PAD_BOTTOM} Z`;
  // Clamp badge X so Jan or Dec peaks never clip off the SVG edge
  const badgeX = Math.max(40, Math.min(CHART_W - 40, peak.x));

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(4.9rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(95% 65% at 70% 24%, #35D6D0 0%, transparent 55%), radial-gradient(85% 65% at 18% 72%, #7438E8 0%, transparent 60%), linear-gradient(170deg, #171323 0%, #241954 42%, #1C3E6E 78%, #1A596E 100%)',
      }}
    >
      <LiquidBlob
        id="s6-blob"
        variant={2}
        color="#7438E8"
        color2="#F45CB8"
        opacity={0.3}
        className="anim-blob-breathe absolute -left-24 -top-16 h-64 w-64"
      />
      <svg
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full opacity-25"
      >
        <path
          d="M0,90 C90,30 190,140 290,70 C340,35 375,65 400,52 L400,200 L0,200 Z"
          fill="#35D6D0"
        />
        <path
          d="M0,128 C110,75 210,165 315,105 C355,82 380,100 400,90 L400,200 L0,200 Z"
          fill="#A8E66A"
        />
      </svg>
      <div aria-hidden="true" className="ww-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#35D6D0]/35 bg-[#35D6D0]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8E66A] backdrop-blur-md">
          <TrendingUp className="h-3.5 w-3.5" /> Monthly Flow
        </span>
        <h2 className="font-display mx-auto mt-2.5 max-w-[300px] text-[clamp(1.65rem,6.2vw,2.15rem)] font-bold leading-[1.1] tracking-[-0.025em]">
          You Two Were Inseparable.
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.16, duration: 0.55 }}
        className="relative z-10 rounded-[28px] border border-white/18 bg-[#120E24]/52 px-2.5 pb-4 pt-4 shadow-[0_24px_50px_rgba(8,6,20,0.45)] backdrop-blur-md"
      >
        <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} className="h-auto w-full overflow-visible">
          <defs>
            <linearGradient id="s6-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7438E8" />
              <stop offset="52%" stopColor="#35D6D0" />
              <stop offset="68%" stopColor="#F5D85B" />
              <stop offset="100%" stopColor="#F45CB8" />
            </linearGradient>
            <linearGradient id="s6-area" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#35D6D0" stopOpacity="0.48" />
              <stop offset="65%" stopColor="#7438E8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#7438E8" stopOpacity="0" />
            </linearGradient>
            <filter id="s6-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const y = PAD_TOP + innerH * (1 - frac);
            return (
              <line
                key={frac}
                x1={PAD_X}
                x2={CHART_W - PAD_X}
                y1={y}
                y2={y}
                stroke="rgba(255,255,255,0.09)"
                strokeDasharray="3 5"
              />
            );
          })}

          <motion.line
            x1={peak.x}
            x2={peak.x}
            y1={peak.y}
            y2={CHART_H - PAD_BOTTOM}
            stroke="#F5D85B"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          />

          <motion.path
            d={areaPath}
            fill="url(#s6-area)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.7 }}
          />

          <motion.path
            d={linePath}
            fill="none"
            stroke="url(#s6-stroke)"
            strokeWidth="4"
            strokeLinecap="round"
            filter="url(#s6-glow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.28, duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          />

          {points.map((p, i) => (
            <motion.circle
              key={p.month}
              cx={p.x}
              cy={p.y}
              r={p.isPeak ? 6.5 : 2.8}
              fill={p.isPeak ? '#F5D85B' : '#FFFFFF'}
              stroke={p.isPeak ? '#171323' : 'none'}
              strokeWidth={p.isPeak ? 2.5 : 0}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: p.isPeak ? 1 : 0.75 }}
              transition={{ delay: 0.4 + i * 0.06 }}
            />
          ))}

          <motion.circle
            cx={peak.x}
            cy={peak.y}
            r="14"
            fill="#F5D85B"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0.45, 0.08, 0.45], scale: [0.8, 1.35, 0.8] }}
            transition={{ delay: 0.9, repeat: Infinity, duration: 2.3 }}
            style={{ transformOrigin: `${peak.x}px ${peak.y}px` }}
          />

          <motion.g
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, type: 'spring', stiffness: 250, damping: 20 }}
          >
            <rect
              x={badgeX - 36}
              y={Math.max(4, peak.y - 36)}
              width="72"
              height="24"
              rx="12"
              fill="#F5D85B"
            />
            <text
              x={badgeX}
              y={Math.max(20, peak.y - 20)}
              textAnchor="middle"
              fill="#171323"
              fontSize="11.5"
              fontWeight="800"
              fontFamily="Sora, sans-serif"
            >
              {monthly.peakCount.toLocaleString('en-US')}
            </text>
          </motion.g>
        </svg>

        <div className="mt-1 grid grid-cols-12 px-1 text-center text-[9.5px] font-semibold">
          {monthly.months.map((m) => (
            <span
              key={m.month}
              className={
                m.isPeak
                  ? 'rounded-full bg-[#F5D85B] py-0.5 font-extrabold text-[#171323]'
                  : 'text-white/65'
              }
            >
              {m.month.slice(0, 1)}
            </span>
          ))}
        </div>
        <div className="mt-1 flex items-center justify-between px-2 text-[9px] font-medium text-white/45">
          <span>Jan</span>
          <span>Apr</span>
          <span className="font-bold text-[#F5D85B]">{monthly.peakMonthName.slice(0, 3)}</span>
          <span>Dec</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.55 }}
        className="relative z-10 flex items-center justify-between gap-3 rounded-[26px] border border-white/20 bg-white/12 p-4 backdrop-blur-md"
      >
        <div>
          <p className="font-display text-lg font-bold leading-tight">
            {monthly.peakMonthName} was your month.
          </p>
          <p className="mt-1 text-xs font-medium text-white/80">
            That&apos;s{' '}
            <span className="font-bold text-[#A8E66A] tabular-nums">
              {monthly.peakDailyAvg.toLocaleString('en-US')}
            </span>{' '}
            messages a day.
            {monthly.note ? ` · ${monthly.note}` : ''}
          </p>
        </div>
        <div className="shrink-0 rounded-2xl bg-gradient-to-br from-[#F5D85B] to-[#FF8A45] px-3.5 py-2 text-center text-[#171323] shadow-lg">
          <CountUp
            value={monthly.peakCount}
            duration={1200}
            delay={550}
            className="font-display block text-xl font-extrabold leading-none"
          />
          <span className="text-[9.5px] font-bold uppercase tracking-wider opacity-80">
            texts
          </span>
        </div>
      </motion.div>
    </div>
  );
}
