import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import type { ParticipantNames } from '../data/wrappedData';
import { formatName } from '../data/wrappedData';

interface CustomizeModalProps {
  open: boolean;
  names: ParticipantNames;
  onClose: () => void;
  onSave: (names: ParticipantNames) => void;
}

export function CustomizeModal({ open, names, onClose, onSave }: CustomizeModalProps) {
  const [you, setYou] = useState(names.you);
  const [them, setThem] = useState(names.them);

  useEffect(() => {
    if (open) {
      setYou(names.you);
      setThem(names.them);
    }
  }, [open, names]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      you: formatName(you, 'You'),
      them: formatName(them, 'Riya'),
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0A18]/75 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="no-scrollbar relative max-h-[90dvh] w-full max-w-sm overflow-y-auto rounded-[28px] border border-white/15 bg-gradient-to-br from-[#2B1754] via-[#1C1433] to-[#2B163C] p-5 text-white shadow-2xl sm:p-6"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#F45CB8]/25 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-[#7438E8]/35 blur-2xl" />

            <div className="relative flex items-start justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F5D85B]">
                  <Sparkles className="h-3 w-3" /> Personalize
                </div>
                <h2 className="font-display mt-2.5 text-xl font-bold tracking-tight">
                  Make it yours
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  Update the names shown across all 13 WapWrapped cards and share links.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-5 space-y-3.5">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-white/75">
                  Your name
                </span>
                <input
                  type="text"
                  maxLength={20}
                  value={you}
                  onChange={(e) => setYou(e.target.value)}
                  placeholder="You"
                  className="w-full rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white placeholder:text-white/40 focus:border-[#35D6D0] focus:outline-none focus:ring-2 focus:ring-[#35D6D0]/30"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-white/75">
                  Their name
                </span>
                <input
                  type="text"
                  maxLength={20}
                  value={them}
                  onChange={(e) => setThem(e.target.value)}
                  placeholder="Riya"
                  className="w-full rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white placeholder:text-white/40 focus:border-[#F45CB8] focus:outline-none focus:ring-2 focus:ring-[#F45CB8]/30"
                />
              </label>
            </div>

            <div className="relative mt-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setYou('You');
                  setThem('Riya');
                }}
                className="cursor-pointer rounded-full border border-white/15 bg-white/8 px-4 py-2.5 text-xs font-semibold text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                Reset
              </button>
              <button
                type="submit"
                className="flex-1 cursor-pointer rounded-full bg-gradient-to-r from-[#7438E8] via-[#F45CB8] to-[#FF8A45] px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-lg shadow-[#F45CB8]/25 transition hover:brightness-110 active:scale-[0.98]"
              >
                Apply to Story
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
