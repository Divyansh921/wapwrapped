import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { SLIDES_META } from '../data/wrappedData';

interface SlideOverviewProps {
  open: boolean;
  currentIndex: number;
  onClose: () => void;
  onSelect: (index: number) => void;
}

const THUMB_GRADIENTS = [
  'linear-gradient(155deg, #2B0E64, #7438E8 58%, #F45CB8)',
  'linear-gradient(155deg, #3D168B, #7438E8 50%, #F45CB8)',
  'linear-gradient(155deg, #4E1D6D, #A849A3 55%, #FF8A45)',
  'linear-gradient(155deg, #F5D85B, #FFAA4C 65%, #7438E8)',
  'linear-gradient(155deg, #2E105E, #7438E8 45%, #FF8A45)',
  'linear-gradient(155deg, #171323, #291A5E 55%, #35D6D0)',
  'linear-gradient(155deg, #381261, #7A2EB5 55%, #F45CB8)',
  'linear-gradient(155deg, #0E0B22, #1F1750 55%, #8F318C)',
  'linear-gradient(155deg, #171323, #3E1F72 55%, #D94FA0)',
  'linear-gradient(155deg, #261447, #7B2E8F 55%, #F45CB8)',
  'linear-gradient(155deg, #1F1545, #5327AD 60%, #35D6D0)',
  'linear-gradient(155deg, #1B1542, #2B4EB5 52%, #F45CB8)',
  'linear-gradient(155deg, #321060, #7438E8 38%, #F45CB8 70%, #F5D85B)',
  'linear-gradient(155deg, #2A115A, #7438E8 42%, #F45CB8 74%, #FF8A45)',
];

export function SlideOverview({ open, currentIndex, onClose, onSelect }: SlideOverviewProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0A18]/80 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="no-scrollbar relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[28px] border border-white/15 bg-[#1B1530]/95 p-4 text-white shadow-2xl sm:p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold tracking-tight">Your 2026 Chapters</h2>
                <p className="text-xs text-white/60">Tap any card to jump right there</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close slide overview"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="no-scrollbar grid max-h-[65vh] grid-cols-3 gap-2.5 overflow-y-auto pr-0.5 sm:grid-cols-4">
              {SLIDES_META.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={slide.slug}
                    type="button"
                    onClick={() => {
                      onSelect(idx);
                      onClose();
                    }}
                    className={`group relative flex aspect-[9/13] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-2.5 text-left transition hover:-translate-y-0.5 hover:brightness-110 ${
                      isActive
                        ? 'ring-2 ring-white ring-offset-2 ring-offset-[#1B1530]'
                        : 'border border-white/15'
                    }`}
                    style={{ background: THUMB_GRADIENTS[idx] }}
                  >
                    <span
                      className={`font-display text-[11px] font-extrabold tabular-nums ${
                        slide.isLightSurface ? 'text-[#171323]/80' : 'text-white/85'
                      }`}
                    >
                      {String(slide.id).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-heading text-[11px] font-bold leading-tight ${
                        slide.isLightSurface ? 'text-[#171323]' : 'text-white'
                      }`}
                    >
                      {slide.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
