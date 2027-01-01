import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Link2, Check, Share2, Download, ShieldCheck } from 'lucide-react';
import type { WrappedData } from '../lib/wrappedStats';
import { encodeWrappedShareUrl } from '../lib/shareCodec';

interface ShareModalProps {
  open: boolean;
  data: WrappedData;
  isExporting: boolean;
  onClose: () => void;
  onDownload: () => void;
  onNotify: (message: string) => void;
}

export function ShareModal({
  open,
  data,
  isExporting,
  onClose,
  onDownload,
  onNotify,
}: ShareModalProps) {
  const [includeQuotes, setIncludeQuotes] = useState(true);
  const [shareUrl, setShareUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setIsGenerating(true);
    setCopied(false);

    void encodeWrappedShareUrl(data, includeQuotes)
      .then((url) => {
        if (!cancelled) setShareUrl(url);
      })
      .catch(() => {
        if (!cancelled) setShareUrl('');
      })
      .finally(() => {
        if (!cancelled) setIsGenerating(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, data, includeQuotes]);

  const handleCopy = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      onNotify('Shareable wrap link copied!');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify('Could not copy link — try selecting it manually');
    }
  };

  const handleNativeShare = async () => {
    if (!shareUrl) return;
    const text = `Check out our WapWrapped (${data.scopeLabel}): ${data.total.total.toLocaleString('en-US')} messages with ${data.names.them}!`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `WapWrapped — ${data.names.you} × ${data.names.them}`,
          text,
          url: shareUrl,
        });
        onNotify('Shared!');
        onClose();
        return;
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
    }
    await handleCopy();
  };

  const approxKb = shareUrl ? (shareUrl.length / 1024).toFixed(1) : '—';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0A18]/78 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="no-scrollbar relative max-h-[90dvh] w-full max-w-sm overflow-y-auto rounded-[28px] border border-white/15 bg-gradient-to-br from-[#281650] via-[#1B1331] to-[#281538] p-5 text-white shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold tracking-tight">
                  Share this wrap
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  Send a link that opens your exact 14-card {data.scopeLabel} story for {data.names.you} &times; {data.names.them}.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close share dialog"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Privacy transparency toggle for message quote snippets */}
            <label className="mt-4 flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white">Include chat quote snippets</p>
                <p className="text-[10.5px] text-white/60">
                  Slide 3 opening texts &amp; Slide 10 silence quotes
                </p>
              </div>
              <input
                type="checkbox"
                checked={includeQuotes}
                onChange={(e) => setIncludeQuotes(e.target.checked)}
                className="h-4 w-4 shrink-0 cursor-pointer accent-[#25D366]"
              />
            </label>

            {/* Generated link preview */}
            <div className="mt-4 rounded-2xl border border-white/12 bg-black/30 p-2.5">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={isGenerating ? 'Building private link…' : shareUrl}
                  onFocus={(e) => e.currentTarget.select()}
                  aria-label="Shareable WapWrapped link"
                  className="min-w-0 flex-1 bg-transparent px-1 font-mono-clock text-[11px] text-white/80 focus:outline-none"
                />
                <button
                  type="button"
                  disabled={!shareUrl || isGenerating}
                  onClick={handleCopy}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-[11px] font-bold text-[#1B1331] transition hover:bg-[#F5F2FA] disabled:opacity-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1FA858]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Zero-server URL fragment explanation */}
            <div className="mt-2.5 flex items-start gap-2 text-[10.5px] leading-snug text-[#D8FFB0]/85">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#25D366]" />
              <span>
                Packed inside the <code className="text-white">#w=</code> link fragment ({approxKb} KB) — browsers never send fragments to any server.
              </span>
            </div>

            {/* Actions */}
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                disabled={!shareUrl || isGenerating}
                onClick={handleNativeShare}
                className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7438E8] via-[#F45CB8] to-[#FF8A45] px-5 font-display text-sm font-bold text-white shadow-lg shadow-[#F45CB8]/20 transition hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
              >
                <Share2 className="h-4 w-4" />
                <span>Share Link</span>
              </button>

              <button
                type="button"
                disabled={isExporting}
                onClick={onDownload}
                className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 text-xs font-semibold text-white transition hover:bg-white/18 disabled:opacity-60"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{isExporting ? 'Saving PNG…' : 'Save this card as PNG'}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
