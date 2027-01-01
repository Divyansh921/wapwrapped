import { motion } from 'framer-motion';
import { CalendarHeart, CheckCheck } from 'lucide-react';
import { LiquidBlob } from '../components/OrganicShapes';
import type { WrappedData } from '../lib/wrappedStats';
import { getInitial } from '../data/wrappedData';

interface SlideProps {
  data: WrappedData;
}

export function Slide03FirstText({ data }: SlideProps) {
  const { names, firstConversation, isGroup } = data;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-[max(1.9rem,env(safe-area-inset-bottom))] pt-[max(4.8rem,env(safe-area-inset-top))] text-white"
      style={{
        background:
          'radial-gradient(100% 75% at 18% 12%, #D458BF 0%, transparent 56%), radial-gradient(95% 75% at 88% 85%, #FF8A45 0%, transparent 60%), linear-gradient(168deg, #35155A 0%, #6F2F9C 38%, #BE50A4 76%, #EE7FA2 100%)',
      }}
    >
      <LiquidBlob
        id="s3-a"
        variant={3}
        color="#FF9A76"
        color2="#F45CB8"
        opacity={0.34}
        className="anim-float-slow absolute -left-24 top-[22%] h-64 w-64"
      />
      <LiquidBlob
        id="s3-b"
        variant={1}
        color="#7438E8"
        color2="#F45CB8"
        opacity={0.35}
        className="anim-blob-breathe absolute -bottom-24 -right-24 h-72 w-72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#240B3B]/55 to-transparent"
      />
      <div aria-hidden="true" className="ww-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 text-center"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFE0EE]">
          Chapter 01 · Origin
        </p>
        <h2 className="font-display mt-1.5 text-[clamp(1.75rem,6.5vw,2.2rem)] font-bold leading-[1.1] tracking-[-0.025em]">
          Where It All Started.
        </h2>
      </motion.div>

      <div className="relative z-10 my-auto flex flex-col gap-3.5 py-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.45 }}
          className="relative flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#171323]/38 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
            <CalendarHeart className="h-3.5 w-3.5 text-[#F5D85B]" />
            <span>{firstConversation.dateLabel}</span>
            <span className="h-1 w-1 rounded-full bg-white/50" />
            <span className="tabular-nums text-[#FFD2EE]">{firstConversation.timeLabel}</span>
          </div>
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.35, duration: 0.55 }}
            className="h-5 w-[2px] origin-top rounded-full bg-gradient-to-b from-white/70 to-transparent"
          />
        </motion.div>

        <div className="relative flex flex-col gap-3 rounded-[28px] border border-white/22 bg-[#1B102F]/34 px-3.5 py-4 shadow-[0_24px_50px_rgba(23,19,35,0.36)] backdrop-blur-md">
          <div className="flex items-center gap-2 border-b border-white/12 pb-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F45CB8] to-[#FF8A45] text-xs font-extrabold text-white shadow-md">
              {getInitial(names.them)}
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate font-heading text-xs font-bold text-white">{names.them}</p>
              <p className="text-[10px] font-medium text-[#A8E66A]">first messages in range</p>
            </div>
            <span className="ml-auto rounded-full bg-white/12 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/75">
              Archive
            </span>
          </div>

          <div className="flex flex-col gap-2.5 pt-0.5">
            {firstConversation.messages.map((msg, idx) => {
              const isYou = msg.sender === 'you';
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 18, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.52 + idx * 0.55,
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                  }}
                  className={`flex ${isYou ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`relative max-w-[85%] px-3.5 py-2.5 shadow-lg ${
                      isYou
                        ? 'rounded-2xl rounded-tr-[4px] bg-gradient-to-br from-[#32D475] to-[#1FA858] text-[#0E2416]'
                        : 'rounded-2xl rounded-tl-[4px] bg-white text-[#171323]'
                    }`}
                  >
                    {isYou ? (
                      <svg
                        viewBox="0 0 12 14"
                        aria-hidden="true"
                        className="absolute -right-[7px] top-0 h-3.5 w-3 fill-[#26C166]"
                      >
                        <path d="M0,0 L12,0 C7,2 3,6 0,13 Z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 12 14"
                        aria-hidden="true"
                        className="absolute -left-[7px] top-0 h-3.5 w-3 fill-white"
                      >
                        <path d="M12,0 L0,0 C5,2 9,6 12,13 Z" />
                      </svg>
                    )}

                    {isGroup && !isYou && (
                      <p className="mb-0.5 text-[10px] font-extrabold text-[#7438E8]">
                        {msg.senderLabel}
                      </p>
                    )}

                    <p className="break-words text-[13.5px] font-semibold leading-snug">
                      {msg.text}
                    </p>
                    <div
                      className={`mt-1 flex items-center justify-end gap-1 text-[9.5px] font-semibold ${
                        isYou ? 'text-[#0E2416]/70' : 'text-[#171323]/45'
                      }`}
                    >
                      <span>{msg.time}</span>
                      {isYou && <CheckCheck className="h-3 w-3 text-[#0D47A1]" />}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.15, duration: 0.65 }}
        className="relative z-10 text-center"
      >
        <div className="relative mx-auto inline-block max-w-[310px] overflow-hidden rounded-[24px] border border-white/28 bg-gradient-to-r from-[#F45CB8]/30 via-[#7438E8]/30 to-[#FF8A45]/30 px-5 py-3 shadow-[0_14px_34px_rgba(244,92,184,0.28)] backdrop-blur-md">
          <p className="font-display text-[14.5px] font-bold leading-snug tracking-[-0.01em] text-white">
            {firstConversation.afterword}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
