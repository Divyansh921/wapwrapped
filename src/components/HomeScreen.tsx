import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Plane,
  Upload,
  Sparkles,
  ArrowRight,
  FileText,
  WifiOff,
  CheckCircle2,
  X,
  Calendar,
  Users,
} from 'lucide-react';
import { LiquidBlob, FloatingChatIcon, RisingBubbles } from './OrganicShapes';
import { parseWhatsAppFile, type ParsedChat } from '../lib/chatParser';
import type { WrapScope } from '../lib/wrappedStats';
import { getInitial } from '../data/wrappedData';

interface HomeScreenProps {
  onStartWrapped: (
    chat: ParsedChat,
    scope: WrapScope,
    youSender: string,
    themSender?: string
  ) => void;
  onStartDemo: () => void;
  initialParsedChat?: ParsedChat | null;
}

export function HomeScreen({
  onStartWrapped,
  onStartDemo,
  initialParsedChat = null,
}: HomeScreenProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  const [parsedChat, setParsedChat] = useState<ParsedChat | null>(initialParsedChat);
  const [selectedScope, setSelectedScope] = useState<WrapScope>('all');
  const [youSender, setYouSender] = useState<string>(
    initialParsedChat?.participants[0]?.name ?? ''
  );
  const [themSender, setThemSender] = useState<string>('');

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleFile = async (file: File) => {
    setError(null);
    setIsParsing(true);
    try {
      const parsed = await parseWhatsAppFile(file);
      setParsedChat(parsed);
      setYouSender(parsed.participants[0]?.name ?? '');
      setThemSender(parsed.isGroup ? '' : parsed.participants[1]?.name ?? '');
      // Default to most recent year if multiple years exist, otherwise All Time
      setSelectedScope(parsed.years.length > 1 ? 'all' : parsed.years[0] ?? 'all');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not read this chat export. Please try a .txt or .zip export.'
      );
    } finally {
      setIsParsing(false);
    }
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
      className="no-scrollbar relative h-[100dvh] w-screen overflow-x-hidden overflow-y-auto text-white"
      style={{
        background:
          'radial-gradient(90% 65% at 15% 12%, #9B4DFF 0%, transparent 56%), radial-gradient(85% 65% at 88% 82%, #F45CB8 0%, transparent 58%), radial-gradient(70% 55% at 86% 18%, #35D6D0 0%, transparent 52%), linear-gradient(160deg, #171323 0%, #2C125E 45%, #4F1EA3 82%, #7D2C94 100%)',
      }}
    >
      {/* Ambient liquid shapes */}
      <LiquidBlob
        id="home-1"
        variant={1}
        color="#F45CB8"
        color2="#FF8A45"
        opacity={0.34}
        className="anim-blob-breathe pointer-events-none fixed -left-24 -top-20 h-80 w-80"
      />
      <LiquidBlob
        id="home-2"
        variant={3}
        color="#35D6D0"
        color2="#7438E8"
        opacity={0.3}
        className="anim-float-drift pointer-events-none fixed -bottom-24 -right-24 h-88 w-88"
      />
      <RisingBubbles
        bubbles={[
          { left: '8%', bottom: '12%', size: 16, delay: '0s', duration: '8s', drift: '14px', color: 'rgba(255,255,255,0.3)' },
          { left: '88%', bottom: '20%', size: 22, delay: '1.2s', duration: '9s', drift: '-18px', color: 'rgba(53,214,208,0.36)' },
          { left: '22%', bottom: '4%', size: 12, delay: '2.5s', duration: '7.5s', drift: '12px', color: 'rgba(245,216,91,0.38)' },
          { left: '74%', bottom: '8%', size: 14, delay: '0.8s', duration: '8.2s', drift: '-10px', color: 'rgba(244,92,184,0.4)' },
        ]}
      />
      <div aria-hidden="true" className="ww-grain pointer-events-none fixed inset-0 opacity-[0.06] mix-blend-overlay" />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-5xl flex-col px-5 pb-10 pt-5 sm:px-8 sm:pt-7">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7438E8] via-[#F45CB8] to-[#FF8A45] shadow-lg shadow-[#F45CB8]/25">
              <FloatingChatIcon className="w-5" fill="rgba(255,255,255,0.95)" stroke="none" dots={false} />
            </div>
            <span className="font-display text-lg font-extrabold tracking-tight">
              WapWrapped
            </span>
          </div>

          {/* Live offline readiness indicator */}
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold backdrop-blur-md transition ${
              isOnline
                ? 'border-[#A8E66A]/40 bg-[#A8E66A]/15 text-[#D8FFB0]'
                : 'border-[#F5D85B]/55 bg-[#F5D85B]/20 text-[#FFF2B2]'
            }`}
          >
            {isOnline ? (
              <>
                <span className="h-2 w-2 rounded-full bg-[#A8E66A] shadow-[0_0_8px_#A8E66A]" />
                <span>Offline Ready</span>
              </>
            ) : (
              <>
                <WifiOff className="h-3.5 w-3.5 text-[#F5D85B]" />
                <span>Airplane Mode · Active!</span>
              </>
            )}
          </div>
        </header>

        {/* Main 2-column responsive layout */}
        <div className="my-auto grid w-full items-center gap-8 py-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          {/* Left column: Hero + Privacy-First USP */}
          <div className="flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5D85B] backdrop-blur-md"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Zero Servers · 100% On Your Device</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.55 }}
              className="font-display mt-4 text-[clamp(2.4rem,7vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white"
            >
              Your WhatsApp chat,{' '}
              <span className="bg-gradient-to-r from-[#F5D85B] via-[#F45CB8] to-[#35D6D0] bg-clip-text text-transparent">
                beautifully unwrapped.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.55 }}
              className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base"
            >
              Upload any exported WhatsApp chat (one-on-one or group) and turn it into 14 shareable, animated story cards — pick <strong className="text-white">any single year</strong> or your <strong className="text-white">entire chat history</strong>.
            </motion.p>

            {/* HERO USP CARD: Airplane-Mode Privacy Guarantee */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.55 }}
              className="mt-6 w-full max-w-lg overflow-hidden rounded-[26px] border border-[#35D6D0]/35 bg-[#120D29]/55 p-4 shadow-[0_20px_48px_rgba(12,6,28,0.45)] backdrop-blur-md"
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#35D6D0] to-[#A8E66A] text-[#171323] shadow-lg">
                  <Plane className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-heading text-sm font-bold text-white sm:text-[15px]">
                    Don&apos;t trust us? Turn on Airplane Mode.
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    Once this page loads, disconnect Wi-Fi and mobile data — WapWrapped still parses your chat, builds every card, and exports PNGs <span className="font-semibold text-[#A8E66A]">100% locally in your browser</span>. Nothing is ever uploaded or stored anywhere.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quick demo preview button */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.5 }}
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={onStartDemo}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-md transition hover:scale-[1.02] hover:bg-white/20"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#F5D85B]" />
                Preview Demo Story (You × Riya)
              </button>
              <span className="text-[11px] font-medium text-white/55">
                No file needed to explore
              </span>
            </motion.div>
          </div>

          {/* Right column: Upload Dropzone OR Parsed Chat Setup Card */}
          <div className="w-full max-w-md justify-self-center lg:justify-self-end">
            <AnimatePresence mode="wait">
              {!parsedChat ? (
                <motion.div
                  key="upload-panel"
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`relative overflow-hidden rounded-[32px] border-2 border-dashed p-6 text-center shadow-[0_28px_70px_rgba(10,4,26,0.52)] backdrop-blur-xl transition sm:p-7 ${
                    isDragging
                      ? 'scale-[1.02] border-[#35D6D0] bg-[#35D6D0]/20'
                      : 'border-white/30 bg-[#1B1239]/62 hover:border-[#F45CB8]/70'
                  }`}
                >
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

                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-[#7438E8] via-[#F45CB8] to-[#FF8A45] shadow-[0_14px_34px_rgba(244,92,184,0.4)]">
                    {isParsing ? (
                      <div className="h-6 w-6 animate-spin rounded-full border-3 border-white/30 border-t-white" />
                    ) : (
                      <Upload className="h-7 w-7 text-white" />
                    )}
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold tracking-tight">
                    {isParsing ? 'Reading chat privately…' : 'Drop your exported chat'}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    Supports WhatsApp <span className="font-bold text-white">.txt</span> &amp; <span className="font-bold text-white">.zip</span> exports (Android &amp; iOS, 12h/24h, any chat).
                  </p>

                  <button
                    type="button"
                    disabled={isParsing}
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7438E8] via-[#F45CB8] to-[#FF8A45] px-5 py-3.5 font-display text-sm font-extrabold text-white shadow-[0_14px_34px_rgba(244,92,184,0.36)] transition hover:scale-[1.015] hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
                  >
                    <FileText className="h-4 w-4" />
                    Choose .txt or .zip File
                  </button>

                  {error && (
                    <div className="mt-4 rounded-2xl border border-rose-400/40 bg-rose-500/20 px-3.5 py-2.5 text-left text-xs font-medium text-rose-100">
                      {error}
                    </div>
                  )}

                  {/* 3-step export guide */}
                  <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/12 pt-5 text-left">
                    {[
                      { step: '1', label: 'Open chat & tap ⋮' },
                      { step: '2', label: 'Export Without Media' },
                      { step: '3', label: 'Upload right here' },
                    ].map((s) => (
                      <div key={s.step} className="rounded-2xl bg-white/8 p-2.5">
                        <span className="font-display inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F5D85B] text-[10px] font-extrabold text-[#171323]">
                          {s.step}
                        </span>
                        <p className="mt-1.5 text-[10.5px] font-semibold leading-snug text-white/80">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="setup-panel"
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                  className="relative overflow-hidden rounded-[32px] border border-white/25 bg-[#1B1239]/78 p-5 shadow-[0_28px_70px_rgba(10,4,26,0.55)] backdrop-blur-xl sm:p-6"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#A8E66A]" />
                      <div>
                        <p className="font-display text-base font-bold leading-tight">
                          Chat Ready — Locally!
                        </p>
                        <p className="truncate text-[11px] text-white/65">
                          {parsedChat.messages.length.toLocaleString('en-US')} messages ·{' '}
                          {parsedChat.participants.length} people
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setParsedChat(null);
                        setError(null);
                      }}
                      aria-label="Choose another chat"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/75 transition hover:bg-white/20 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Participant picker: Which one is you? */}
                  <div className="mt-5">
                    <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#35D6D0]">
                      <Users className="h-3.5 w-3.5" /> Which one is you?
                    </p>
                    <div className="no-scrollbar flex max-h-24 flex-wrap gap-2 overflow-y-auto">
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
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                              active
                                ? 'border-[#A8E66A] bg-gradient-to-r from-[#35D6D0] to-[#A8E66A] text-[#171323] shadow-md'
                                : 'border-white/18 bg-white/10 text-white hover:bg-white/18'
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-extrabold ${
                                active ? 'bg-[#171323] text-[#A8E66A]' : 'bg-white/20 text-white'
                              }`}
                            >
                              {getInitial(p.name)}
                            </span>
                            <span className="max-w-[120px] truncate">{p.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Group chat comparison picker */}
                  {parsedChat.isGroup && (
                    <div className="mt-4">
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFD2EE]">
                        Compare with
                      </p>
                      <div className="no-scrollbar flex max-h-20 flex-wrap gap-2 overflow-y-auto">
                        <button
                          type="button"
                          onClick={() => setThemSender('')}
                          className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                            themSender === ''
                              ? 'border-[#F45CB8] bg-[#F45CB8] text-white'
                              : 'border-white/18 bg-white/10 text-white/80 hover:bg-white/18'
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
                              className={`max-w-[120px] truncate cursor-pointer rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                                themSender === p.name
                                  ? 'border-[#F45CB8] bg-[#F45CB8] text-white'
                                  : 'border-white/18 bg-white/10 text-white/80 hover:bg-white/18'
                              }`}
                            >
                              {p.name}
                            </button>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* Scope Picker: Specific Year OR All Time */}
                  <div className="mt-5">
                    <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5D85B]">
                      <Calendar className="h-3.5 w-3.5" /> Pick time range
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedScope('all')}
                        className={`cursor-pointer rounded-2xl border px-3 py-2 text-left transition ${
                          selectedScope === 'all'
                            ? 'border-white bg-gradient-to-r from-[#7438E8] via-[#F45CB8] to-[#FF8A45] text-white shadow-lg'
                            : 'border-white/18 bg-white/10 text-white/85 hover:bg-white/18'
                        }`}
                      >
                        <span className="block text-xs font-extrabold leading-none">
                          All Time
                        </span>
                        <span className="mt-1 block text-[10px] opacity-80 tabular-nums">
                          {parsedChat.messages.length.toLocaleString('en-US')} msgs
                        </span>
                      </button>

                      {parsedChat.years.map((yr) => {
                        const active = selectedScope === yr;
                        return (
                          <button
                            key={yr}
                            type="button"
                            onClick={() => setSelectedScope(yr)}
                            className={`cursor-pointer rounded-2xl border px-3 py-2 text-left transition ${
                              active
                                ? 'border-white bg-white text-[#23104F] shadow-lg'
                                : 'border-white/18 bg-white/10 text-white/85 hover:bg-white/18'
                            }`}
                          >
                            <span className="block font-display text-xs font-extrabold leading-none">
                              {yr}
                            </span>
                            <span className="mt-1 block text-[10px] opacity-75 tabular-nums">
                              {(yearCountMap.get(yr) ?? 0).toLocaleString('en-US')}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Primary Launch Button */}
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
                    className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 font-display text-sm font-extrabold text-[#2A115A] shadow-[0_14px_34px_rgba(23,19,35,0.4)] transition hover:scale-[1.02] hover:bg-[#FFF9FE] active:scale-[0.98]"
                  >
                    <span>
                      Unwrap {selectedScope === 'all' ? 'All Time' : selectedScope}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Subtle footer */}
        <footer className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-white/50">
          <span>WapWrapped · Client-Side Story Engine</span>
          <span>Zero tracking · Works offline after first load</span>
        </footer>
      </div>
    </main>
  );
}
