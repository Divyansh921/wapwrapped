import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface DummyCardSpec {
  id: number;
  title: string;
  stat: string;
  bg: string;
  darkText?: boolean;
  mobileKeep?: boolean;
  tabletKeep?: boolean;
  preview: React.ReactNode;
}

const DUMMY_CARDS: DummyCardSpec[] = [
  {
    id: 1,
    title: 'Cover',
    stat: '2026',
    mobileKeep: true,
    tabletKeep: true,
    bg: 'linear-gradient(160deg, #210B4F 0%, #5B23C4 56%, #B944AD 100%)',
    preview: (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <span className="text-[9px] font-semibold tracking-wide text-white/75 sm:text-[10px]">WhatsApp</span>
        <span className="font-display mt-0.5 text-3xl font-extrabold leading-none tracking-[-0.05em] text-white sm:text-4xl">2026</span>
        <span className="mt-1.5 rounded-full bg-[#F45CB8] px-2.5 py-0.5 text-[9px] font-bold text-white sm:px-3 sm:text-[10px]">Wrapped</span>
      </div>
    ),
  },
  {
    id: 2,
    title: 'Messages',
    stat: '48,312',
    mobileKeep: true,
    tabletKeep: true,
    bg: 'linear-gradient(165deg, #2D0E69 0%, #7438E8 48%, #DF4BA3 100%)',
    preview: (
      <div className="flex h-full flex-col justify-center gap-2.5 px-0.5 sm:gap-3 sm:px-1">
        <div className="text-center">
          <p className="font-display text-2xl font-extrabold leading-none tracking-[-0.04em] text-white sm:text-3xl">48,312</p>
          <p className="mt-1 text-[8px] text-white/70 sm:text-[9px]">texts this year</p>
        </div>
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/15 p-0.5 sm:h-3">
          <div className="h-full w-[54%] rounded-l-full bg-gradient-to-r from-[#35D6D0] to-[#A8E66A]" />
          <div className="ml-0.5 h-full w-[46%] rounded-r-full bg-gradient-to-r from-[#F45CB8] to-[#FF8A45]" />
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: 'First text',
    stat: '14 Mar',
    mobileKeep: true,
    tabletKeep: true,
    bg: 'linear-gradient(168deg, #35155A 0%, #7A32A3 48%, #D96C98 100%)',
    preview: (
      <div className="flex h-full flex-col justify-center gap-1.5 px-0.5 sm:gap-2 sm:px-1">
        <div className="w-[86%] rounded-xl rounded-tl-sm bg-white px-2 py-1 text-[8px] font-semibold text-[#171323] sm:px-2.5 sm:py-1.5 sm:text-[9px]">
          hey, right number?
        </div>
        <div className="w-[78%] self-end rounded-xl rounded-tr-sm bg-[#25D366] px-2 py-1 text-[8px] font-semibold text-[#0B1F14] sm:px-2.5 sm:py-1.5 sm:text-[9px]">
          yes! who&apos;s this?
        </div>
        <div className="w-[88%] rounded-xl rounded-tl-sm bg-white px-2 py-1 text-[8px] font-semibold text-[#171323] sm:px-2.5 sm:py-1.5 sm:text-[9px]">
          from the workshop!
        </div>
      </div>
    ),
  },
  {
    id: 4,
    title: 'Peak hour',
    stat: '11 PM',
    mobileKeep: true,
    tabletKeep: true,
    darkText: true,
    bg: 'linear-gradient(165deg, #FFF199 0%, #F5D85B 55%, #FFB450 100%)',
    preview: (
      <div className="flex h-full flex-col justify-end pb-2 sm:pb-3">
        <div className="flex h-16 items-end gap-[2px] px-0.5 sm:h-24 sm:gap-1 sm:px-1">
          {[18, 12, 22, 34, 48, 42, 62, 74, 88, 98, 84].map((h, idx) => (
            <span
              key={idx}
              className="flex-1 rounded-full"
              style={{
                height: `${h}%`,
                background: idx === 9 ? 'linear-gradient(180deg, #F45CB8, #7438E8)' : '#7438E8',
                opacity: idx === 9 ? 1 : 0.65,
              }}
            />
          ))}
        </div>
        <p className="mt-1.5 text-center font-display text-[10px] font-extrabold text-[#171323] sm:mt-2 sm:text-xs">
          Most alive at 11 PM
        </p>
      </div>
    ),
  },
  {
    id: 5,
    title: 'Top emoji',
    stat: '2,418',
    mobileKeep: true,
    tabletKeep: true,
    bg: 'linear-gradient(162deg, #331066 0%, #7438E8 42%, #D4479F 78%, #FF8A45 100%)',
    preview: (
      <div className="flex h-full flex-col items-center justify-center gap-1.5 sm:gap-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/15 text-2xl sm:h-16 sm:w-16 sm:text-3xl">
          😂
        </div>
        <p className="font-display text-sm font-extrabold text-white sm:text-lg">2,418×</p>
      </div>
    ),
  },
  {
    id: 6,
    title: 'Monthly flow',
    stat: 'Aug',
    tabletKeep: true,
    bg: 'linear-gradient(170deg, #171323 0%, #241954 46%, #1B546E 100%)',
    preview: (
      <div className="flex h-full flex-col justify-center gap-2 px-1">
        <svg viewBox="0 0 140 70" className="h-14 w-full sm:h-16">
          <defs>
            <linearGradient id="fan-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7438E8" />
              <stop offset="55%" stopColor="#35D6D0" />
              <stop offset="100%" stopColor="#F5D85B" />
            </linearGradient>
          </defs>
          <path
            d="M4,52 C20,46 30,58 46,42 C62,26 72,38 88,12 C104,32 118,44 136,28"
            fill="none"
            stroke="url(#fan-line)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="88" cy="12" r="5" fill="#F5D85B" />
        </svg>
        <p className="text-center font-display text-xs font-bold text-[#A8E66A]">6,420 in Aug</p>
      </div>
    ),
  },
  {
    id: 7,
    title: 'Who started',
    stat: '64%',
    bg: 'linear-gradient(164deg, #2E105E 0%, #6A28B0 50%, #C6439C 100%)',
    preview: (
      <div className="flex h-full flex-col items-center justify-center">
        <svg viewBox="0 0 100 100" className="h-16 w-16 sm:h-20 sm:w-20">
          <circle cx="50" cy="50" r="34" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="14" />
          <circle
            cx="50"
            cy="50"
            r="34"
            fill="none"
            stroke="#F45CB8"
            strokeWidth="14"
            strokeDasharray="136 220"
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
          <circle
            cx="50"
            cy="50"
            r="34"
            fill="none"
            stroke="#35D6D0"
            strokeWidth="14"
            strokeDasharray="62 220"
            strokeLinecap="round"
            transform="rotate(148 50 50)"
          />
          <text x="50" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="Sora, sans-serif">
            64%
          </text>
        </svg>
      </div>
    ),
  },
  {
    id: 8,
    title: 'Longest night',
    stat: '4h 37m',
    mobileKeep: true,
    tabletKeep: true,
    bg: 'linear-gradient(180deg, #090617 0%, #1F1548 54%, #632784 100%)',
    preview: (
      <div className="flex h-full flex-col items-center justify-center gap-1 text-center sm:gap-1.5">
        <span className="text-lg sm:text-xl">🌙</span>
        <p className="font-display text-xl font-extrabold leading-none text-white sm:text-2xl">4h 37m</p>
        <p className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono-clock text-[7.5px] font-bold text-[#F5D85B] sm:px-2 sm:text-[8.5px]">
          11:54 PM → 4:31 AM
        </p>
      </div>
    ),
  },
  {
    id: 9,
    title: 'Late hours',
    stat: '1,932',
    bg: 'linear-gradient(180deg, #120C29 0%, #3B1E75 55%, #A23799 100%)',
    preview: (
      <div className="flex h-full flex-col justify-end pb-3">
        <div className="flex h-20 items-end justify-between gap-2 px-2">
          {[94, 72, 42, 22, 12].map((h, idx) => (
            <span
              key={idx}
              className="flex-1 rounded-t-lg"
              style={{
                height: `${h}%`,
                background: idx === 0 ? 'linear-gradient(180deg, #F5D85B, #F45CB8)' : 'linear-gradient(180deg, #F45CB8, #7438E8)',
              }}
            />
          ))}
        </div>
        <p className="mt-1.5 text-center font-display text-[11px] font-bold text-white/85">12 AM – 4 AM</p>
      </div>
    ),
  },
  {
    id: 10,
    title: 'Silence gap',
    stat: '11 days',
    tabletKeep: true,
    bg: 'linear-gradient(166deg, #241242 0%, #59228A 50%, #DC52A3 100%)',
    preview: (
      <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
        <p className="font-display text-4xl font-extrabold leading-none text-white">11</p>
        <p className="text-[10px] font-semibold text-white/75">days of silence</p>
        <div className="flex w-full items-center gap-1 px-3">
          <span className="h-2 w-2 rounded-full bg-[#35D6D0]" />
          <span className="h-[2px] flex-1 bg-white/35" />
          <span className="h-2 w-2 rounded-full bg-[#F45CB8]" />
        </div>
      </div>
    ),
  },
  {
    id: 11,
    title: 'Double texts',
    stat: '412×',
    bg: 'linear-gradient(164deg, #1A1240 0%, #4C259D 55%, #8E379B 100%)',
    preview: (
      <div className="flex h-full flex-col justify-center gap-2 px-1">
        <div>
          <p className="font-display text-lg font-extrabold text-[#35D6D0]">412</p>
          <div className="mt-1 h-2 w-[92%] rounded-full bg-gradient-to-r from-[#35D6D0] to-[#A8E66A]" />
        </div>
        <div>
          <p className="font-display text-lg font-extrabold text-[#F5D85B]">187</p>
          <div className="mt-1 h-2 w-[44%] rounded-full bg-gradient-to-r from-[#F5D85B] to-[#FF8A45]" />
        </div>
      </div>
    ),
  },
  {
    id: 12,
    title: 'Feelings',
    stat: '3× more',
    mobileKeep: true,
    tabletKeep: true,
    bg: 'linear-gradient(164deg, #1B1342 0%, #2B4EB5 58%, #8F379E 100%)',
    preview: (
      <div className="flex h-full flex-col items-center justify-center gap-1 sm:gap-1.5 text-center">
        <div className="flex h-10 items-end gap-1.5 sm:h-12 sm:gap-2">
          <span className="h-3.5 w-2 rounded-t-full bg-[#35D6D0] sm:h-4 sm:w-2.5" />
          <span className="h-10 w-2 rounded-t-full bg-[#F45CB8] sm:h-12 sm:w-2.5" />
          <span className="h-2.5 w-2 rounded-t-full bg-[#35D6D0] sm:h-3 sm:w-2.5" />
          <span className="h-7 w-2 rounded-t-full bg-[#F45CB8] sm:h-9 sm:w-2.5" />
        </div>
        <p className="font-display text-xs font-extrabold text-[#F5D85B] sm:text-sm">3× more</p>
      </div>
    ),
  },
  {
    id: 13,
    title: 'Verdict',
    stat: '3 AM',
    tabletKeep: true,
    bg: 'linear-gradient(164deg, #271055 0%, #6F24B8 46%, #D9578E 100%)',
    preview: (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <span className="text-xl sm:text-2xl">🌙</span>
        <p className="mt-1.5 font-display text-[10px] font-extrabold text-white sm:text-xs">3 AM Confidants</p>
      </div>
    ),
  },
  {
    id: 14,
    title: 'Outro',
    stat: '2027',
    mobileKeep: true,
    tabletKeep: true,
    bg: 'linear-gradient(164deg, #210B4F 0%, #7438E8 45%, #E86A7F 100%)',
    preview: (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p className="font-display text-xs font-extrabold leading-tight text-white sm:text-sm">More chats ahead</p>
        <span className="mt-1.5 rounded-full bg-white px-2 py-0.5 text-[8px] font-bold text-[#210B4F] sm:px-2.5 sm:text-[8.5px]">
          Share
        </span>
      </div>
    ),
  },
];

type Tier = 'mobile' | 'tablet' | 'desktop';

function useViewportTier(): Tier {
  const getTier = (): Tier => {
    if (typeof window === 'undefined') return 'desktop';
    const w = window.innerWidth;
    if (w < 640) return 'mobile';
    if (w < 1024) return 'tablet';
    return 'desktop';
  };

  const [tier, setTier] = useState<Tier>(getTier);

  useEffect(() => {
    const onResize = () => setTier(getTier());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return tier;
}

interface HomeCardFanProps {
  onCardClick?: () => void;
}

export function HomeCardFan({ onCardClick }: HomeCardFanProps) {
  const tier = useViewportTier();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pointerDownXRef = useRef<number | null>(null);
  const pointerMovedRef = useRef(false);

  const cards =
    tier === 'mobile'
      ? DUMMY_CARDS.filter((c) => c.mobileKeep)
      : tier === 'tablet'
        ? DUMMY_CARDS.filter((c) => c.tabletKeep)
        : DUMMY_CARDS;

  const isMobile = tier === 'mobile';
  const isTablet = tier === 'tablet';
  const count = cards.length;
  const maxBaseY = isMobile ? 76 : isTablet ? 120 : 160;
  const leftStart = isMobile ? -1.5 : 0.2;
  const leftSpan = isMobile ? 71 : isTablet ? 80 : 84.2;

  const updateTouchHover = (clientX: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const rel = Math.max(0, Math.min(0.999, (clientX - rect.left) / rect.width));
    setHoveredIndex(Math.floor(rel * count));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') return;
    pointerDownXRef.current = e.clientX;
    pointerMovedRef.current = false;
    updateTouchHover(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') return;
    if (pointerDownXRef.current !== null && Math.abs(e.clientX - pointerDownXRef.current) > 10) {
      pointerMovedRef.current = true;
    }
    updateTouchHover(e.clientX);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') return;
    const wasTap = !pointerMovedRef.current;
    pointerDownXRef.current = null;
    setHoveredIndex(null);
    if (wasTap && e.type === 'pointerup') {
      // Allow individual card button click to handle taps cleanly
    }
  };

  return (
    <div
      ref={trackRef}
      onMouseLeave={() => setHoveredIndex(null)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      style={{ touchAction: 'pan-y' }}
      className="pointer-events-auto relative h-[218px] w-full select-none overflow-x-clip overflow-y-visible sm:h-[272px] lg:h-[330px]"
    >
      <div
        className="relative h-full w-full"
        style={{ perspective: isMobile ? '1000px' : '1400px' }}
      >
        {cards.map((card, i) => {
          const isAnyHovered = hoveredIndex !== null;
          const dist = hoveredIndex === null ? 99 : Math.abs(i - hoveredIndex);

          // Locked side-view vertical wave glide — NEVER flips, NEVER jumps to front
          let waveLift = 0;
          if (isAnyHovered) {
            if (dist === 0) waveLift = isMobile ? -38 : -52;
            else if (dist === 1) waveLift = isMobile ? -22 : -30;
            else if (dist === 2) waveLift = isMobile ? -10 : -14;
            else if (dist === 3) waveLift = isMobile ? -4 : -5;
          }

          const baseY = count > 1 ? (i / (count - 1)) * maxBaseY : 0;
          const leftPct = count > 1 ? leftStart + (i / (count - 1)) * leftSpan : 0;

          return (
            <motion.button
              key={card.id}
              type="button"
              onMouseEnter={() => setHoveredIndex(i)}
              onFocus={() => setHoveredIndex(i)}
              onBlur={() => setHoveredIndex(null)}
              onClick={onCardClick}
              aria-label={`Story card ${card.id}: ${card.title}`}
              initial={false}
              animate={{
                y: baseY + waveLift,
                rotateY: -22,
                rotateZ: -1.5,
                skewY: -4,
              }}
              transition={{
                type: 'spring',
                stiffness: 92,
                damping: 22,
                mass: 1.05,
              }}
              style={{
                background: card.bg,
                transformOrigin: 'bottom center',
                left: `${leftPct}%`,
                bottom: isMobile ? '-34px' : '-22px',
                width: isMobile
                  ? 'clamp(124px, 34vw, 154px)'
                  : 'clamp(168px, 15.2vw, 260px)',
                height: isMobile
                  ? 'clamp(198px, 50vw, 232px)'
                  : 'clamp(260px, 21.5vw, 352px)',
                zIndex: i + 1,
                boxShadow:
                  dist === 0
                    ? '-8px 12px 30px rgba(10, 4, 24, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.24)'
                    : '-6px 8px 22px rgba(10, 4, 24, 0.56), 0 0 0 1px rgba(255, 255, 255, 0.13)',
              }}
              className={`group absolute flex cursor-pointer flex-col justify-between overflow-hidden rounded-[16px] p-2.5 text-left focus:outline-none sm:rounded-[18px] sm:p-3.5 ${
                card.darkText ? 'text-[#171323]' : 'text-white'
              }`}
            >
              {/* Top edge label & subtle stat */}
              <div className="relative z-10 flex items-center justify-between gap-1.5">
                <span className="truncate text-[9.5px] font-semibold tracking-tight opacity-95 sm:text-[11px]">
                  {card.title}
                </span>
                <span className="shrink-0 font-mono-clock text-[8.5px] font-semibold opacity-75 sm:text-[10px]">
                  {card.stat}
                </span>
              </div>

              {/* Miniature authentic card body */}
              <div className="relative z-10 flex-1 py-1.5 sm:py-2">{card.preview}</div>

              {/* Subtle cardstock sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/14 via-transparent to-black/26"
              />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
