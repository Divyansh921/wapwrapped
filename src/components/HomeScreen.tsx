import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Upload, X, Check, Star, Download } from 'lucide-react';
import { HomeCardFan } from './HomeCardFan';
import { LiquidBlob } from './OrganicShapes';
import { parseWhatsAppFile, type ParsedChat } from '../lib/chatParser';
import type { WrapScope } from '../lib/wrappedStats';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const SHARED_CACHE = 'wapwrapped-shared-file';
const SHARED_KEY = '/__shared_chat_file__';

interface HomeScreenProps {
  onStartWrapped: (
    chat: ParsedChat,
    scope: WrapScope,
    youSender: string,
    themSender?: string
  ) => void;
  initialParsedChat?: ParsedChat | null;
}

export function HomeScreen({
  onStartWrapped,
  initialParsedChat = null,
}: HomeScreenProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [guideTab, setGuideTab] = useState<'android' | 'ios'>(() => {
    if (typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent)) {
      return 'ios';
    }
    return 'android';
  });
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const [parsedChat, setParsedChat] = useState<ParsedChat | null>(initialParsedChat);
  const [selectedScope, setSelectedScope] = useState<WrapScope>('all');
  const [youSender, setYouSender] = useState<string>(
    initialParsedChat?.participants[0]?.name ?? ''
  );
  const [themSender, setThemSender] = useState<string>('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && privacyOpen) setPrivacyOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [privacyOpen]);

  // Capture Android Chrome PWA install prompt for 1-tap Share Sheet integration
  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') setInstallPrompt(null);
  };

  // Auto-open chat shared straight from WhatsApp via Web Share Target (100% local)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('shareError') === '1') {
      setError('Could not read the shared file. Export as .txt or .zip and try again.');
      params.delete('shareError');
      window.history.replaceState({}, '', `${window.location.pathname}${params.toString() ? `?${params}` : ''}`);
      return;
    }
    if (params.get('shared') !== '1') return;

    params.delete('shared');
    window.history.replaceState({}, '', `${window.location.pathname}${params.toString() ? `?${params}` : ''}`);

    void (async () => {
      if (!('caches' in window)) return;
      try {
        const cache = await caches.open(SHARED_CACHE);
        const res = await cache.match(SHARED_KEY);
        if (!res) return;
        const blob = await res.blob();
        const rawName = res.headers.get('X-File-Name') || 'chat.txt';
        const fileName = decodeURIComponent(rawName);
        // Immediately wipe temporary cache copy so shared chats never linger on disk
        await caches.delete(SHARED_CACHE);
        const file = new File([blob], fileName, { type: blob.type });
        await handleFile(file);
      } catch {
        setError('Could not open the shared chat. Try uploading it manually.');
      }
    })();
  }, []);

  const handleFile = async (file: File) => {
    setError(null);
    setIsParsing(true);
    try {
      const parsed = await parseWhatsAppFile(file);
      setParsedChat(parsed);
      setYouSender(parsed.participants[0]?.name ?? '');
      setThemSender(parsed.isGroup ? '' : parsed.participants[1]?.name ?? '');
      setSelectedScope(parsed.years.length > 1 ? 'all' : parsed.years[0] ?? 'all');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not read this chat export. Try a .txt or .zip file.'
      );
    } finally {
      setIsParsing(false);
    }
  };

  const openFilePicker = () => {
    setError(null);
    fileInputRef.current?.click();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  };

  const yearCountMap = new Map<number, number>();
  if (parsedChat) {
    for (const m of parsedChat.messages) {
      yearCountMap.set(m.year, (yearCountMap.get(m.year) ?? 0) + 1);
    }
  }

  return (
    <main
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setIsDragging(false);
      }}
      onDrop={handleDrop}
      className="ww-home-shell no-scrollbar relative flex w-screen flex-col justify-between text-[#F4F4F5]"
      style={{
        background:
          'radial-gradient(65% 58% at 18% 82%, rgba(255, 255, 255, 0.05) 0%, transparent 66%), radial-gradient(55% 52% at 86% 18%, rgba(255, 255, 255, 0.035) 0%, transparent 66%), linear-gradient(162deg, #0D0D0F 0%, #161618 52%, #101012 100%)',
      }}
    >
      {/* Lightly blurred monochrome background shapes — crisp enough to read, soft enough to breathe */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{ filter: 'blur(14px)', transform: 'scale(1.04)' }}
      >
        <LiquidBlob
          id="home-silk-1"
          variant={2}
          color="#52525B"
          color2="#27272A"
          opacity={0.22}
          className="fixed -left-44 -top-24 h-[540px] w-[540px]"
        />
        <LiquidBlob
          id="home-silk-2"
          variant={4}
          color="#3F3F46"
          color2="#18181B"
          opacity={0.24}
          className="fixed -right-40 bottom-[12%] h-[500px] w-[500px]"
        />

        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="fixed inset-0 h-full w-full opacity-[0.14]"
        >
          <path
            d="M-60,340 C260,220 560,440 940,290 C1180,196 1350,240 1500,200"
            fill="none"
            stroke="#D4D4D8"
            strokeWidth="8"
          />
          <path
            d="M-60,440 C290,310 620,520 980,380 C1210,290 1370,330 1500,290"
            fill="none"
            stroke="#A1A1AA"
            strokeWidth="6"
            opacity="0.7"
          />
          <path
            d="M-60,540 C320,410 680,610 1020,470 C1240,380 1380,420 1500,380"
            fill="none"
            stroke="#71717A"
            strokeWidth="5"
            opacity="0.55"
          />
        </svg>
      </div>

      {/* Subtle dark vignette shadow around screen edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 80% 74% at 50% 48%, transparent 44%, rgba(0, 0, 0, 0.62) 100%)',
          boxShadow: 'inset 0 0 110px rgba(0, 0, 0, 0.56)',
        }}
      />

      {/* Ultra-fine tactile film grain */}
      <div
        aria-hidden="true"
        className="ww-grain pointer-events-none fixed inset-0 z-[2] opacity-[0.03]"
      />

      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.zip,text/plain,application/zip"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
          e.target.value = '';
        }}
      />

      {/* Minimal top navbar */}
      <header className="relative z-30 flex items-center justify-between px-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-10 sm:pt-6">
        <span
          className="text-[15px] font-bold tracking-[-0.02em] text-[#F4F4F5]"
          style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
        >
          WapWrapped
        </span>

        <nav className="flex items-center gap-5 text-[13px] font-medium text-[#A1A1AA] sm:gap-7">
          <button
            type="button"
            onClick={openFilePicker}
            className="cursor-pointer transition hover:text-white"
          >
            Upload
          </button>
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="cursor-pointer transition hover:text-white"
          >
            Privacy
          </button>
        </nav>
      </header>

      {/* Balanced Hero Band */}
      <section className="relative z-20 mx-auto grid w-full max-w-[1320px] flex-1 items-center gap-5 px-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pb-4 pt-5 sm:gap-6 sm:px-10 sm:py-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:py-4">
        {/* Left: Crisp monochrome Newsreader editorial headline */}
        <div className="flex flex-col items-start justify-center">
          <h1
            className="text-[clamp(2.35rem,9vw,5.25rem)] font-normal leading-[1.06] tracking-[-0.028em]"
            style={{ fontFamily: "'Newsreader', Georgia, serif" }}
          >
            <span className="block text-[#F4F4F5]">Your WhatsApp</span>
            <span className="block text-[#7A7A80]">chat, unwrapped</span>
          </h1>
          <p className="mt-3 max-w-[46ch] text-[13.5px] font-normal leading-[1.58] text-[#8E8E93] sm:mt-4 sm:text-[14.5px]">
            Turn any exported WhatsApp chat into shareable story cards with top emojis, late night talks, monthly peaks, and your chat verdict.
            <br className="hidden sm:block" />{' '}
            Runs <strong className="font-semibold text-[#F4F4F5]">100% offline</strong>. Turn on Airplane Mode and try it.
          </p>
        </div>

        {/* Right: Sleek monochrome black & grey drop box */}
        <div className="w-full max-w-[420px] md:max-w-[440px] lg:max-w-[400px] lg:justify-self-end">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`rounded-[18px] border p-4 backdrop-blur-md transition sm:rounded-[20px] sm:p-6 ${
              isDragging
                ? 'border-white/45 bg-[#202024]/90'
                : 'border-white/[0.11] bg-[#161618]/86'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[14.5px] font-semibold tracking-[-0.01em] text-[#F4F4F5] sm:text-[15px]">
                  {isParsing ? 'Reading chat locally…' : 'Drop your exported chat'}
                </h2>
                <p className="mt-0.5 text-[11.5px] text-[#7E7E85] sm:text-[12px]">
                  Android or iOS &middot; .txt or .zip
                </p>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-[#B4B4BC]">
                {isParsing ? (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/25 border-t-white" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
              </span>
            </div>

            <button
              type="button"
              disabled={isParsing}
              onClick={openFilePicker}
              className="mt-3.5 flex w-full cursor-pointer flex-col items-center justify-center rounded-[13px] border border-dashed border-white/[0.16] bg-[#0F0F11]/85 px-4 py-3.5 text-center transition hover:border-white/32 hover:bg-[#19191C] disabled:opacity-60 sm:mt-4 sm:rounded-[14px] sm:py-5"
            >
              <span className="text-[12.5px] font-medium text-[#E4E4E7] sm:text-[13px]">
                Drag file here, or click to browse
              </span>
              <span className="mt-0.5 text-[10.5px] text-[#71717A] sm:mt-1 sm:text-[11px]">
                Parsed privately inside this browser
              </span>
            </button>

            <button
              type="button"
              disabled={isParsing}
              onClick={openFilePicker}
              className="mt-3.5 flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F4F4F5] px-4 text-[13px] font-semibold text-[#111113] transition hover:bg-white active:scale-[0.98] disabled:opacity-60 sm:mt-4"
            >
              <span>{isParsing ? 'Reading file…' : 'Upload .txt or .zip'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            {error && (
              <p className="mt-3 text-[12px] font-medium text-[#D4D4D8]">{error}</p>
            )}

            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="mt-3.5 flex w-full cursor-pointer items-center justify-between border-t border-white/[0.08] pt-2.5 text-[10px] font-medium text-[#71717A] transition hover:text-[#D4D4D8] sm:mt-4 sm:pt-3 sm:text-[10.5px]"
            >
              <span>01 Export chat</span>
              <span className="text-white/15">&middot;</span>
              <span>02 Without media</span>
              <span className="text-white/15">&middot;</span>
              <span className="underline decoration-white/20 underline-offset-2">
                How to share?
              </span>
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {installPrompt && (
              <button
                type="button"
                onClick={handleInstallApp}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-[#D4D4D8] transition hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Add app for direct WhatsApp share</span>
              </button>
            )}
            <a
              href="https://github.com/Divyansh921/wapwrapped"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-[#8E8E93] transition hover:text-[#F4F4F5]"
            >
              <Star className="h-3.5 w-3.5 text-[#7A7A80] transition group-hover:fill-[#F4F4F5] group-hover:text-[#F4F4F5]" />
              <span>Enjoying it? Leave a star on GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* Bottom full-bleed descending side-view card wave */}
      <div className="relative z-10 w-full shrink-0">
        <HomeCardFan onCardClick={openFilePicker} />
      </div>

      {/* Minimal Privacy / Airplane Mode modal */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="no-scrollbar max-h-[90dvh] w-full max-w-sm overflow-y-auto rounded-3xl border border-white/12 bg-[#161618] p-5 text-[#F4F4F5] shadow-2xl sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <h2
                  className="text-2xl font-normal tracking-[-0.02em]"
                  style={{ fontFamily: "'Newsreader', Georgia, serif" }}
                >
                  Private by design
                </h2>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  aria-label="Close"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/8 text-white/70 transition hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                Don&apos;t trust us? Load this page once, switch on Airplane Mode, and upload your exported chat. Everything parses and exports inside your browser RAM — zero servers, zero uploads, zero tracking.
              </p>

              {/* Fast mobile export guide tabs */}
              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="mb-3 flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0D0D0F]/80 p-1">
                  <button
                    type="button"
                    onClick={() => setGuideTab('android')}
                    className={`flex-1 cursor-pointer rounded-lg py-1.5 text-[12px] font-medium transition ${
                      guideTab === 'android'
                        ? 'bg-[#F4F4F5] text-[#111113]'
                        : 'text-[#8E8E93] hover:text-white'
                    }`}
                  >
                    Android
                  </button>
                  <button
                    type="button"
                    onClick={() => setGuideTab('ios')}
                    className={`flex-1 cursor-pointer rounded-lg py-1.5 text-[12px] font-medium transition ${
                      guideTab === 'ios'
                        ? 'bg-[#F4F4F5] text-[#111113]'
                        : 'text-[#8E8E93] hover:text-white'
                    }`}
                  >
                    iPhone
                  </button>
                </div>

                {guideTab === 'android' ? (
                  <div className="space-y-2 text-[12px] text-[#D4D4D8]">
                    <p>01 &middot; Tap menu → <strong>Add to Home Screen</strong> (once)</p>
                    <p>02 &middot; WhatsApp → Export chat → Without media</p>
                    <p>03 &middot; Tap <strong>WapWrapped</strong> straight in the Share Sheet</p>
                    {installPrompt && (
                      <button
                        type="button"
                        onClick={handleInstallApp}
                        className="mt-2 flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#F4F4F5] text-[12px] font-semibold text-[#111113] transition hover:bg-white"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Install WapWrapped</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2 text-[12px] text-[#D4D4D8]">
                    <p>01 &middot; Open any WhatsApp chat → Contact name → Export chat</p>
                    <p>02 &middot; Choose Without media → tap <strong>Save to Files</strong></p>
                    <p>03 &middot; Come back here and pick the saved .zip file</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Ready setup modal when a file is uploaded */}
      <AnimatePresence>
        {parsedChat && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="no-scrollbar max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/12 bg-[#161618] p-5 text-[#F4F4F5] shadow-[0_32px_90px_rgba(0,0,0,0.75)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/12 text-[#F4F4F5]">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <h2
                      className="text-2xl font-normal tracking-[-0.02em]"
                      style={{ fontFamily: "'Newsreader', Georgia, serif" }}
                    >
                      Chat ready
                    </h2>
                  </div>
                  <p className="mt-1 text-[12.5px] text-[#8E8E93] tabular-nums">
                    {parsedChat.messages.length.toLocaleString('en-US')} messages &middot;{' '}
                    {parsedChat.participants.length} people &middot; parsed locally
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setParsedChat(null);
                    setError(null);
                  }}
                  aria-label="Remove chat"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/8 text-white/70 transition hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                <p className="mb-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#8E8E93]">
                  Which one is you?
                </p>
                <div className="no-scrollbar flex max-h-28 flex-wrap gap-2 overflow-y-auto">
                  {parsedChat.participants.slice(0, 12).map((p) => {
                    const active = p.name === youSender;
                    return (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => {
                          setYouSender(p.name);
                          if (!parsedChat.isGroup) {
                            const other = parsedChat.participants.find(
                              (x) => x.name !== p.name
                            );
                            setThemSender(other?.name ?? '');
                          } else if (themSender === p.name) {
                            setThemSender('');
                          }
                        }}
                        className={`max-w-[160px] truncate cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-medium transition ${
                          active
                            ? 'bg-[#F4F4F5] text-[#111113]'
                            : 'border border-white/12 bg-white/[0.04] text-[#F4F4F5] hover:bg-white/10'
                        }`}
                      >
                        {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {parsedChat.isGroup && (
                <div className="mt-4">
                  <p className="mb-2 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#8E8E93]">
                    Compare with
                  </p>
                  <div className="no-scrollbar flex max-h-20 flex-wrap gap-2 overflow-y-auto">
                    <button
                      type="button"
                      onClick={() => setThemSender('')}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium transition ${
                        themSender === ''
                          ? 'bg-[#F4F4F5] text-[#111113]'
                          : 'border border-white/12 bg-white/[0.04] text-white/80 hover:bg-white/10'
                      }`}
                    >
                      Everyone
                    </button>
                    {parsedChat.participants
                      .filter((p) => p.name !== youSender)
                      .slice(0, 8)
                      .map((p) => (
                        <button
                          key={p.name}
                          type="button"
                          onClick={() => setThemSender(p.name)}
                          className={`max-w-[130px] truncate cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium transition ${
                            themSender === p.name
                              ? 'bg-[#F4F4F5] text-[#111113]'
                              : 'border border-white/12 bg-white/[0.04] text-white/80 hover:bg-white/10'
                          }`}
                        >
                          {p.name}
                        </button>
                      ))}
                  </div>
                </div>
              )}

              <div className="mt-5">
                <p className="mb-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#8E8E93]">
                  Time range
                </p>
                <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-white/10 bg-[#0D0D0F]/80 p-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedScope('all')}
                    className={`shrink-0 cursor-pointer rounded-xl px-3.5 py-2 text-[12.5px] font-medium transition ${
                      selectedScope === 'all'
                        ? 'bg-[#F4F4F5] text-[#111113]'
                        : 'text-[#8E8E93] hover:text-white'
                    }`}
                  >
                    All Time
                  </button>
                  {parsedChat.years.map((yr) => {
                    const active = selectedScope === yr;
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setSelectedScope(yr)}
                        title={`${(yearCountMap.get(yr) ?? 0).toLocaleString('en-US')} messages`}
                        className={`shrink-0 cursor-pointer rounded-xl px-3 py-2 text-[12.5px] font-medium tabular-nums transition ${
                          active
                            ? 'bg-[#F4F4F5] text-[#111113]'
                            : 'text-[#8E8E93] hover:text-white'
                        }`}
                      >
                        {yr}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onStartWrapped(
                    parsedChat,
                    selectedScope,
                    youSender || parsedChat.participants[0].name,
                    themSender || undefined
                  )
                }
                className="mt-6 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F4F4F5] px-5 text-[14px] font-semibold text-[#111113] transition hover:bg-white active:scale-[0.98]"
              >
                <span>
                  Unwrap {selectedScope === 'all' ? 'All Time' : selectedScope}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
