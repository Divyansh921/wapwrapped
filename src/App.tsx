import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig, MotionGlobalConfig } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, Check } from 'lucide-react';
import { toPng, toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import {
  DEFAULT_NAMES,
  SLIDES_META,
  buildDemoWrappedData,
  formatName,
  type ParticipantNames,
} from './data/wrappedData';
import type { ParsedChat } from './lib/chatParser';
import { computeWrappedData, type WrapScope } from './lib/wrappedStats';
import { HomeScreen } from './components/HomeScreen';
import { SlideChrome } from './components/SlideChrome';
import { CustomizeModal } from './components/CustomizeModal';
import { SlideOverview } from './components/SlideOverview';
import { StaticExportContext } from './components/CountUp';

import { Slide01Cover } from './slides/Slide01Cover';
import { Slide02TotalMessages } from './slides/Slide02TotalMessages';
import { Slide03FirstText } from './slides/Slide03FirstText';
import { Slide04FavouriteTime } from './slides/Slide04FavouriteTime';
import { Slide05TopEmoji } from './slides/Slide05TopEmoji';
import { Slide06MonthlyActivity } from './slides/Slide06MonthlyActivity';
import { Slide07Starters } from './slides/Slide07Starters';
import { Slide08LongestNightTalk } from './slides/Slide08LongestNightTalk';
import { Slide09SleepOptional } from './slides/Slide09SleepOptional';
import { Slide10DaysOfSilence } from './slides/Slide10DaysOfSilence';
import { Slide11DoubleTexts } from './slides/Slide11DoubleTexts';
import { Slide12EmotionalDept } from './slides/Slide12EmotionalDept';
import { Slide13Archetype } from './slides/Slide13Archetype';
import { Slide13Ending } from './slides/Slide13Ending';

function getInitialNames(): ParticipantNames {
  if (typeof window === 'undefined') return DEFAULT_NAMES;
  const params = new URLSearchParams(window.location.search);
  return {
    you: formatName(params.get('you') ?? '', DEFAULT_NAMES.you),
    them: formatName(params.get('them') ?? '', DEFAULT_NAMES.them),
  };
}

function getInitialMode(): 'home' | 'story' {
  return 'home';
}

function getInitialSlide(): number {
  if (typeof window === 'undefined') return 0;
  const params = new URLSearchParams(window.location.search);
  const raw = Number(params.get('slide'));
  if (Number.isFinite(raw) && raw >= 1 && raw <= SLIDES_META.length) {
    return raw - 1;
  }
  return 0;
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 36 : -36,
    scale: 0.97,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -36 : 36,
    scale: 1.02,
  }),
};

export default function App() {
  const [mode, setMode] = useState<'home' | 'story'>(getInitialMode);
  const [uploadedChat, setUploadedChat] = useState<ParsedChat | null>(null);
  const [scope, setScope] = useState<WrapScope>('all');
  const [youSender, setYouSender] = useState<string>('');
  const [themSender, setThemSender] = useState<string | undefined>(undefined);
  const [displayNamesOverride, setDisplayNamesOverride] = useState<ParticipantNames | null>(null);

  const [demoNames, setDemoNames] = useState<ParticipantNames>(getInitialNames);
  const [currentIndex, setCurrentIndex] = useState(getInitialSlide);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(1);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [pdfProgress, setPdfProgress] = useState<{ current: number; total: number } | null>(null);
  const [exportSlideIndex, setExportSlideIndex] = useState<number | null>(null);
  const [shareState, setShareState] = useState<'idle' | 'copied' | 'shared'>('idle');
  const [toast, setToast] = useState<string | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const pdfStageRef = useRef<HTMLDivElement>(null);
  const cachedPdfRef = useRef<{ key: string; blob: Blob; fileName: string } | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const wheelLockRef = useRef<number>(0);

  const wrappedData = useMemo(() => {
    if (uploadedChat && youSender) {
      const computed = computeWrappedData(uploadedChat, scope, youSender, themSender);
      if (displayNamesOverride) {
        return { ...computed, names: displayNamesOverride };
      }
      return computed;
    }
    return buildDemoWrappedData(demoNames);
  }, [uploadedChat, scope, youSender, themSender, displayNamesOverride, demoNames]);

  const currentSlide = SLIDES_META[currentIndex];
  const isModalOpen = customizeOpen || overviewOpen;

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  const handleStartWrapped = useCallback(
    (
      chat: ParsedChat,
      selectedScope: WrapScope,
      selectedYou: string,
      selectedThem?: string
    ) => {
      cachedPdfRef.current = null;
      setUploadedChat(chat);
      setScope(selectedScope);
      setYouSender(selectedYou);
      setThemSender(selectedThem);
      setDisplayNamesOverride(null);
      setCurrentIndex(0);
      setDirection(1);
      setIsPlaying(false);
      setProgress(1);
      setMode('story');
    },
    []
  );

  const handleGoHome = useCallback(() => {
    setIsPlaying(false);
    setMode('home');
    const url = new URL(window.location.href);
    url.searchParams.delete('slide');
    url.searchParams.delete('demo');
    url.hash = '';
    window.history.replaceState({}, '', url.toString());
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(SLIDES_META.length - 1, index));
      if (clamped === currentIndex) return;
      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
      setProgress(isPlaying ? 0 : 1);
    },
    [currentIndex, isPlaying]
  );

  const goNext = useCallback(() => {
    if (currentIndex < SLIDES_META.length - 1) {
      setDirection(1);
      setCurrentIndex((i) => i + 1);
      setProgress(isPlaying ? 0 : 1);
    } else {
      setIsPlaying(false);
      setProgress(1);
    }
  }, [currentIndex, isPlaying]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((i) => i - 1);
      setProgress(isPlaying ? 0 : 1);
    }
  }, [currentIndex, isPlaying]);

  const replayStory = useCallback(() => {
    setDirection(-1);
    setCurrentIndex(0);
    setProgress(isPlaying ? 0 : 1);
  }, [isPlaying]);

  const handleSaveNames = useCallback(
    (nextNames: ParticipantNames) => {
      cachedPdfRef.current = null;
      if (uploadedChat) {
        setDisplayNamesOverride(nextNames);
      } else {
        setDemoNames(nextNames);
        const url = new URL(window.location.href);
        url.searchParams.set('you', nextNames.you);
        url.searchParams.set('them', nextNames.them);
        window.history.replaceState({}, '', url.toString());
      }
      showToast(`Updated names to ${nextNames.you} × ${nextNames.them}`);
    },
    [showToast, uploadedChat]
  );

  // Auto-play timer
  useEffect(() => {
    if (mode !== 'story' || !isPlaying || isModalOpen) return;

    const duration = currentSlide.durationMs;
    const start = performance.now();
    setProgress(0);

    const interval = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const ratio = Math.min(elapsed / duration, 1);
      setProgress(ratio);
      if (ratio >= 1) {
        window.clearInterval(interval);
        if (currentIndex < SLIDES_META.length - 1) {
          setDirection(1);
          setCurrentIndex((i) => i + 1);
        } else {
          setIsPlaying(false);
        }
      }
    }, 60);

    return () => window.clearInterval(interval);
  }, [mode, isPlaying, isModalOpen, currentIndex, currentSlide.durationMs]);

  useEffect(() => {
    if (!isPlaying) setProgress(1);
  }, [isPlaying]);

  // Keyboard shortcuts
  useEffect(() => {
    if (mode !== 'story') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) {
        if (e.key === 'Escape') {
          setCustomizeOpen(false);
          setOverviewOpen(false);
        }
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(SLIDES_META.length - 1);
      } else if (e.key.toLowerCase() === 'p') {
        setIsPlaying((p) => !p);
      } else if (e.key === 'Escape') {
        handleGoHome();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, goNext, goPrev, goTo, handleGoHome, isModalOpen]);

  // Crisp PNG card capture with font fallback for offline resilience
  const captureSlidePng = useCallback(async (): Promise<string | null> => {
    const node = cardRef.current;
    if (!node) return null;
    const baseOpts = {
      cacheBust: true,
      pixelRatio: 2,
      filter: (el: HTMLElement) => {
        if (el instanceof HTMLElement && el.classList.contains('no-export')) {
          return false;
        }
        return true;
      },
    };
    try {
      return await toPng(node, baseOpts);
    } catch {
      return toPng(node, { ...baseOpts, skipFonts: true });
    }
  }, []);

  const handleDownloadPng = useCallback(async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const dataUrl = await captureSlidePng();
      if (!dataUrl) throw new Error('Unable to capture card');
      const link = document.createElement('a');
      link.download = `wapwrapped-${wrappedData.scopeLabel.toLowerCase().replace(/\s+/g, '-')}-${currentSlide.slug}.png`;
      link.href = dataUrl;
      link.click();
      showToast('Saved card as PNG');
    } catch {
      showToast('Could not save image — try again');
    } finally {
      setIsExporting(false);
    }
  }, [captureSlidePng, currentSlide.slug, isExporting, showToast, wrappedData.scopeLabel]);

  const buildFullPdf = useCallback(async (): Promise<{ blob: Blob; fileName: string } | null> => {
    const cacheKey = `${wrappedData.scopeLabel}-${wrappedData.names.you}-${wrappedData.names.them}-${wrappedData.total.total}`;
    if (cachedPdfRef.current && cachedPdfRef.current.key === cacheKey) {
      return { blob: cachedPdfRef.current.blob, fileName: cachedPdfRef.current.fileName };
    }

    const totalSlides = SLIDES_META.length;
    setPdfProgress({ current: 0, total: totalSlides });
    const prevSkipAnimations = MotionGlobalConfig.skipAnimations;
    MotionGlobalConfig.skipAnimations = true;

    try {
      // Ensure web fonts (Sora, Space Grotesk, DM Sans, JetBrains Mono) are loaded before capturing
      if ('fonts' in document) {
        await document.fonts.ready;
      }

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [108, 192],
        compress: true,
      });

      const waitFrame = () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
        );

      for (let i = 0; i < totalSlides; i++) {
        setExportSlideIndex(i);
        setPdfProgress({ current: i + 1, total: totalSlides });
        await waitFrame();
        // Give SVG/fonts/layout ample time to settle cleanly before capture
        await new Promise((r) => window.setTimeout(r, 240));
        await waitFrame();

        const stageNode = pdfStageRef.current;
        if (!stageNode) throw new Error('Export stage unavailable');

        const opts = {
          cacheBust: true,
          pixelRatio: 2,
          quality: 0.92,
          width: 450,
          height: 800,
          backgroundColor: '#171323',
          filter: (el: HTMLElement) => {
            if (el instanceof HTMLElement && el.classList.contains('no-export')) {
              return false;
            }
            return true;
          },
        };

        let jpegData: string;
        try {
          jpegData = await toJpeg(stageNode, opts);
        } catch {
          jpegData = await toJpeg(stageNode, { ...opts, skipFonts: true });
        }

        if (i > 0) pdf.addPage([108, 192], 'portrait');
        pdf.addImage(jpegData, 'JPEG', 0, 0, 108, 192, undefined, 'FAST');
      }

      const safeScope = wrappedData.scopeLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const safeName = wrappedData.names.them.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 20);
      const fileName = `wapwrapped-${safeScope}-${safeName || 'chat'}.pdf`;
      const blob = pdf.output('blob');
      cachedPdfRef.current = { key: cacheKey, blob, fileName };
      return { blob, fileName };
    } catch {
      showToast('Could not generate PDF — try again');
      return null;
    } finally {
      MotionGlobalConfig.skipAnimations = prevSkipAnimations;
      setExportSlideIndex(null);
      setPdfProgress(null);
    }
  }, [showToast, wrappedData]);

  const handleDownloadPdf = useCallback(async () => {
    if (pdfProgress !== null) return;
    const result = await buildFullPdf();
    if (!result) return;
    const url = URL.createObjectURL(result.blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = result.fileName;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast('Full 14-page PDF downloaded!');
  }, [buildFullPdf, pdfProgress, showToast]);

  const handleSharePdf = useCallback(async () => {
    if (pdfProgress !== null) return;
    const result = await buildFullPdf();
    if (!result) return;

    try {
      const pdfFile = new File([result.blob], result.fileName, { type: 'application/pdf' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
        await navigator.share({
          title: `WapWrapped — ${wrappedData.names.you} × ${wrappedData.names.them}`,
          text: `Our ${wrappedData.scopeLabel} WapWrapped (${wrappedData.total.total.toLocaleString('en-US')} messages)!`,
          files: [pdfFile],
        });
        setShareState('shared');
        window.setTimeout(() => setShareState('idle'), 2600);
        return;
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
    }

    // Fallback on browsers that cannot share PDF files directly: download the PDF
    const url = URL.createObjectURL(result.blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = result.fileName;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast('PDF downloaded — ready to share anywhere!');
  }, [buildFullPdf, pdfProgress, showToast, wrappedData]);

  // Swipe gestures (both vertical & horizontal)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, input, a')) return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY, time: Date.now() };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start || isModalOpen) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (absY > 52 && absY > absX) {
      if (dy < 0) goNext();
      else goPrev();
      return;
    }
    if (absX > 48 && absX > absY) {
      if (dx < 0) goNext();
      else goPrev();
      return;
    }

    const elapsed = Date.now() - start.time;
    if (absX < 10 && absY < 10 && elapsed < 320 && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      if (relX < 0.28) goPrev();
      else if (relX > 0.34) goNext();
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isModalOpen) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 580) return;
    if (Math.abs(e.deltaY) > 36 || Math.abs(e.deltaX) > 36) {
      wheelLockRef.current = now;
      if (e.deltaY > 0 || e.deltaX > 0) goNext();
      else goPrev();
    }
  };

  const renderSlideByIndex = (index: number) => {
    switch (index) {
      case 0:
        return (
          <Slide01Cover
            data={wrappedData}
            onNext={goNext}
            onOpenCustomize={() => setCustomizeOpen(true)}
          />
        );
      case 1:
        return <Slide02TotalMessages data={wrappedData} />;
      case 2:
        return <Slide03FirstText data={wrappedData} />;
      case 3:
        return <Slide04FavouriteTime data={wrappedData} />;
      case 4:
        return <Slide05TopEmoji data={wrappedData} />;
      case 5:
        return <Slide06MonthlyActivity data={wrappedData} />;
      case 6:
        return <Slide07Starters data={wrappedData} />;
      case 7:
        return <Slide08LongestNightTalk data={wrappedData} />;
      case 8:
        return <Slide09SleepOptional data={wrappedData} />;
      case 9:
        return <Slide10DaysOfSilence data={wrappedData} />;
      case 10:
        return <Slide11DoubleTexts data={wrappedData} />;
      case 11:
        return <Slide12EmotionalDept data={wrappedData} />;
      case 12:
        return <Slide13Archetype data={wrappedData} />;
      case 13:
        return (
          <Slide13Ending
            data={wrappedData}
            onSharePdf={handleSharePdf}
            onDownloadPdf={handleDownloadPdf}
            onDownloadPng={handleDownloadPng}
            onReplay={replayStory}
            onGoHome={handleGoHome}
            isExporting={isExporting}
            pdfProgress={pdfProgress}
            shareState={shareState}
          />
        );
      default:
        return null;
    }
  };

  const renderSlide = () => renderSlideByIndex(currentIndex);

  if (mode === 'home') {
    return (
      <HomeScreen
        initialParsedChat={uploadedChat}
        onStartWrapped={handleStartWrapped}
      />
    );
  }

  return (
    <main
      onWheel={handleWheel}
      className="relative flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-[#171323]"
    >
      <motion.div
        key={`glow-${currentSlide.slug}`}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.42 }}
        transition={{ duration: 0.7 }}
        className="pointer-events-none fixed inset-0 hidden blur-3xl sm:block"
        style={{ background: currentSlide.ambientGlow }}
      />

      {/* Desktop Previous Button */}
      <button
        type="button"
        onClick={goPrev}
        disabled={currentIndex === 0}
        aria-label="Previous slide"
        className="relative z-20 mr-2.5 hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-25 sm:flex lg:mr-5 lg:h-12 lg:w-12"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <div
        ref={cardRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="ww-card-stage select-none"
      >
        <SlideChrome
          currentIndex={currentIndex}
          total={SLIDES_META.length}
          progress={progress}
          isPlaying={isPlaying}
          isLightSurface={Boolean(currentSlide.isLightSurface)}
          scopeBadgeLabel={wrappedData.scopeLabel}
          onJump={goTo}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onOpenCustomize={() => setCustomizeOpen(true)}
          onOpenOverview={() => setOverviewOpen(true)}
          onGoHome={handleGoHome}
        />

        <AnimatePresence mode="wait" custom={direction}>
          <motion.section
            key={currentSlide.slug}
            custom={direction}
            variants={SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            aria-label={`Slide ${currentSlide.id}: ${currentSlide.label}`}
            className="ww-scroll-touch no-scrollbar h-full w-full overflow-y-auto"
          >
            {renderSlide()}
          </motion.section>
        </AnimatePresence>
      </div>

      {/* Desktop Next Button */}
      <button
        type="button"
        onClick={goNext}
        disabled={currentIndex === SLIDES_META.length - 1}
        aria-label="Next slide"
        className="relative z-20 ml-2.5 hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-25 sm:flex lg:ml-5 lg:h-12 lg:w-12"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="fixed bottom-4 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/12 bg-[#171323]/65 px-4 py-1.5 text-[11px] font-medium text-white/65 backdrop-blur-md sm:flex">
        <span>Use ← → keys or swipe</span>
        <span className="h-3 w-px bg-white/15" />
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={isExporting}
          className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-white/85 transition hover:text-[#F5D85B] disabled:opacity-50"
        >
          <Download className="h-3 w-3" />
          {isExporting ? 'Saving…' : 'Save this card'}
        </button>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-[#171323]/92 px-4 py-2 text-xs font-semibold text-white shadow-2xl backdrop-blur-md"
          >
            <Check className="h-3.5 w-3.5 text-[#A8E66A]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <CustomizeModal
        open={customizeOpen}
        names={wrappedData.names}
        onClose={() => setCustomizeOpen(false)}
        onSave={handleSaveNames}
      />

      <SlideOverview
        open={overviewOpen}
        currentIndex={currentIndex}
        onClose={() => setOverviewOpen(false)}
        onSelect={goTo}
      />

      {/* Off-screen static stage painted behind the app solely for crisp 14-page PDF export */}
      {exportSlideIndex !== null && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 -z-50 overflow-hidden"
          style={{ width: '450px', height: '800px' }}
        >
          <MotionConfig reducedMotion="always">
            <StaticExportContext.Provider value={true}>
              <div
                ref={pdfStageRef}
                className="relative overflow-hidden bg-[#171323]"
                style={{ width: '450px', height: '800px' }}
              >
                {renderSlideByIndex(exportSlideIndex)}
              </div>
            </StaticExportContext.Provider>
          </MotionConfig>
        </div>
      )}
    </main>
  );
}
