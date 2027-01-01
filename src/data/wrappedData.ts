import type { WrappedData } from '../lib/wrappedStats';

export interface ParticipantNames {
  you: string;
  them: string;
}

export const DEFAULT_NAMES: ParticipantNames = {
  you: 'You',
  them: 'Riya',
};

export interface SlideMeta {
  id: number;
  slug: string;
  label: string;
  ambientGlow: string;
  isLightSurface?: boolean;
  durationMs: number;
}

export const SLIDES_META: SlideMeta[] = [
  { id: 1, slug: 'cover', label: 'Cover', ambientGlow: 'radial-gradient(circle at 50% 45%, #7438E8 0%, #F45CB8 42%, transparent 72%)', durationMs: 6500 },
  { id: 2, slug: 'total-messages', label: 'Total Messages', ambientGlow: 'radial-gradient(circle at 48% 50%, #F45CB8 0%, #7438E8 45%, transparent 72%)', durationMs: 7500 },
  { id: 3, slug: 'where-it-started', label: 'First Text', ambientGlow: 'radial-gradient(circle at 55% 48%, #F45CB8 0%, #FF8A45 40%, transparent 74%)', durationMs: 9000 },
  { id: 4, slug: 'favourite-time', label: 'Favourite Time', ambientGlow: 'radial-gradient(circle at 50% 50%, #F5D85B 0%, #FF8A45 40%, transparent 72%)', isLightSurface: true, durationMs: 7500 },
  { id: 5, slug: 'top-emoji', label: 'Top Emoji', ambientGlow: 'radial-gradient(circle at 50% 48%, #FF8A45 0%, #F45CB8 38%, #7438E8 62%, transparent 78%)', durationMs: 7500 },
  { id: 6, slug: 'monthly-activity', label: 'Monthly Peak', ambientGlow: 'radial-gradient(circle at 50% 55%, #35D6D0 0%, #7438E8 46%, transparent 74%)', durationMs: 8000 },
  { id: 7, slug: 'starters', label: 'Who Started', ambientGlow: 'radial-gradient(circle at 48% 50%, #F45CB8 0%, #7438E8 46%, transparent 74%)', durationMs: 7500 },
  { id: 8, slug: 'longest-night-talk', label: 'Longest Night', ambientGlow: 'radial-gradient(circle at 50% 44%, #7438E8 0%, #2C3EC9 44%, transparent 75%)', durationMs: 8000 },
  { id: 9, slug: 'sleep-optional', label: 'Late Hours', ambientGlow: 'radial-gradient(circle at 50% 60%, #F45CB8 0%, #7438E8 44%, transparent 75%)', durationMs: 7500 },
  { id: 10, slug: 'days-of-silence', label: 'Silence', ambientGlow: 'radial-gradient(circle at 50% 48%, #B63E8F 0%, #7438E8 46%, transparent 74%)', durationMs: 8500 },
  { id: 11, slug: 'double-texts', label: 'Double Texts', ambientGlow: 'radial-gradient(circle at 50% 50%, #7438E8 0%, #35D6D0 44%, transparent 74%)', durationMs: 7500 },
  { id: 12, slug: 'emotional-department', label: 'Feelings', ambientGlow: 'radial-gradient(circle at 50% 52%, #7438E8 0%, #35D6D0 35%, #F45CB8 58%, transparent 76%)', durationMs: 8000 },
  { id: 13, slug: 'your-vibe', label: 'Your Vibe', ambientGlow: 'radial-gradient(circle at 50% 48%, #F5D85B 0%, #F45CB8 38%, #7438E8 66%, transparent 80%)', durationMs: 8500 },
  { id: 14, slug: 'ending', label: 'Outro', ambientGlow: 'radial-gradient(circle at 50% 48%, #7438E8 0%, #F45CB8 42%, #FF8A45 64%, transparent 80%)', durationMs: 10000 },
];

export function buildDemoWrappedData(names: ParticipantNames): WrappedData {
  return {
    source: 'demo',
    isGroup: false,
    scope: 2026,
    scopeLabel: '2026',
    yearSpanLabel: '2023–2026',
    nextYearLabel: '2027',
    names,
    total: {
      total: 48312,
      you: 26104,
      them: 22208,
      dailyAvg: 132,
      yearHeading: '2026',
    },
    firstConversation: {
      dateLabel: '14 March 2023',
      timeLabel: '9:41 PM',
      messages: [
        { id: 1, sender: 'them', senderLabel: names.them, text: 'hey, is this the right number? 😅', time: '9:41 PM' },
        { id: 2, sender: 'you', senderLabel: names.you, text: "yes! who's this?", time: '9:42 PM' },
        { id: 3, sender: 'them', senderLabel: names.them, text: `${names.them}, from the workshop!`, time: '9:42 PM' },
      ],
      afterword: 'Three years and 48,312 messages later…',
    },
    hourly: {
      buckets: [
        { label: '12a', fullLabel: '12 AM', count: 1420 },
        { label: '2a', fullLabel: '2 AM', count: 300 },
        { label: '4a', fullLabel: '4 AM', count: 80 },
        { label: '6a', fullLabel: '6 AM', count: 410 },
        { label: '8a', fullLabel: '8 AM', count: 1180 },
        { label: '10a', fullLabel: '10 AM', count: 2060 },
        { label: '12p', fullLabel: '12 PM', count: 2380 },
        { label: '2p', fullLabel: '2 PM', count: 2780 },
        { label: '4p', fullLabel: '4 PM', count: 3340 },
        { label: '6p', fullLabel: '6 PM', count: 4720 },
        { label: '8p', fullLabel: '8 PM', count: 6840, isPeak: true },
        { label: '10p', fullLabel: '10 PM', count: 5240 },
      ],
      peakLabel: '8 PM',
      peakWindowLabel: '8 and 10 PM',
      peakHour24: 20,
      peakCount: 6840,
      maxCount: 7000,
    },
    emojis: {
      hero: { emoji: '😂', count: 2418 },
      runnersUp: [
        { emoji: '😭', count: 1204, color: '#35D6D0' },
        { emoji: '❤️', count: 987, color: '#F45CB8' },
        { emoji: '🥹', count: 640, color: '#F5D85B' },
      ],
      youTop: { emoji: '😂', count: 1384 },
      themTop: { emoji: '😭', count: 846 },
    },
    monthly: {
      months: [
        { month: 'Jan', count: 3100 },
        { month: 'Feb', count: 2800 },
        { month: 'Mar', count: 3400 },
        { month: 'Apr', count: 3650 },
        { month: 'May', count: 4200 },
        { month: 'Jun', count: 3900 },
        { month: 'Jul', count: 4800 },
        { month: 'Aug', count: 6420, isPeak: true },
        { month: 'Sep', count: 5100 },
        { month: 'Oct', count: 3680 },
        { month: 'Nov', count: 3300 },
        { month: 'Dec', count: 3962 },
      ],
      peakMonthName: 'August',
      peakCount: 6420,
      peakDailyAvg: 207,
      maxCount: 7200,
    },
    starters: {
      themPct: 64,
      youPct: 36,
      leader: 'them',
      replySpeedNote: `${names.you} replied in under 2 minutes, most times.`,
    },
    longestNightTalk: {
      durationLabel: '4h 37m',
      hours: 4,
      minutes: 37,
      dateLabel: 'Sat, 17 Aug 2026',
      startTimeLabel: '11:54 PM',
      endTimeLabel: '04:31 AM',
      messageCount: 348,
    },
    lateHours: {
      bars: [
        { label: '12 AM', count: 780, isPeak: true },
        { label: '1 AM', count: 610 },
        { label: '2 AM', count: 340 },
        { label: '3 AM', count: 140 },
        { label: '4 AM', count: 62 },
      ],
      totalMidnightToFour: 1932,
      maxCount: 920,
    },
    silence: {
      days: 11,
      startDate: '2 Nov',
      pauseText: 'ttyl, going to sleep 😴',
      pauseSender: 'them',
      endDate: '13 Nov',
      comebackText: 'so… hi?',
      comebackSender: 'you',
    },
    doubleTexts: {
      you: 412,
      them: 187,
      leader: 'you',
      ratioText: '2.2× more double texts',
      punchline: 'Still waiting on a reply, probably.',
    },
    emotional: {
      categories: [
        { key: 'miss you', emoji: '🥺', you: 210, them: 630, highlight: true },
        { key: 'love you', emoji: '💖', you: 170, them: 460 },
        { key: 'sorry', emoji: '🙏', you: 95, them: 75 },
        { key: 'haha', emoji: '😄', you: 1840, them: 1320 },
      ],
      maxBar: 2000,
      highlightSpeaker: 'them',
      highlightWord: 'miss you',
      highlightMultiplier: '3× more',
      laughLine: `${names.you} lead in one category: haha.`,
    },
    archetype: {
      emoji: '🌙',
      title: '3 AM Confidants',
      tagline: 'When the world logs off, your chat wakes up.',
      compliment:
        'A 4h 37m nonstop late-night run, 1,932 midnight texts, and 132 messages a day — some conversations just hit harder after the sun goes down.',
      traits: ['Night Owls', 'Deep Talks', 'No Sleep Club'],
      receipts: [
        { label: 'Longest night', value: '4h 37m' },
        { label: 'Total texts', value: '48,312' },
        { label: 'Max pause', value: '11d' },
      ],
      basisLabel: 'Full chat · 2023–2026',
    },
  };
}

export function formatName(value: string, fallback: string): string {
  const cleaned = value.trim().slice(0, 20);
  return cleaned || fallback;
}

export function getInitial(name: string): string {
  return (name.trim()[0] || '?').toUpperCase();
}

export function isYouLabel(name: string): boolean {
  return name.trim().toLowerCase() === 'you';
}
