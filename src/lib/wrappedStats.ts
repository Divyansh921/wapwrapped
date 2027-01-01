import type { ParsedChat, ParsedMessage } from './chatParser';
import type { ParticipantNames } from '../data/wrappedData';

export type WrapScope = 'all' | number;

export interface EmojiStat {
  emoji: string;
  count: number;
  color?: string;
}

export interface ChatBubbleItem {
  id: number;
  sender: 'you' | 'them';
  senderLabel: string;
  text: string;
  time: string;
}

export interface WrappedData {
  source: 'demo' | 'uploaded';
  isGroup: boolean;
  scope: WrapScope;
  scopeLabel: string;
  yearSpanLabel: string;
  nextYearLabel: string;
  names: ParticipantNames;
  total: {
    total: number;
    you: number;
    them: number;
    dailyAvg: number;
    yearHeading: string;
  };
  firstConversation: {
    dateLabel: string;
    timeLabel: string;
    messages: ChatBubbleItem[];
    afterword: string;
  };
  hourly: {
    buckets: { label: string; fullLabel: string; count: number; isPeak?: boolean }[];
    peakLabel: string;
    peakWindowLabel: string;
    peakHour24: number;
    peakCount: number;
    maxCount: number;
  };
  emojis: {
    hero: EmojiStat;
    runnersUp: EmojiStat[];
    youTop: EmojiStat | null;
    themTop: EmojiStat | null;
  };
  monthly: {
    months: { month: string; count: number; isPeak?: boolean }[];
    peakMonthName: string;
    peakCount: number;
    peakDailyAvg: number;
    maxCount: number;
    note?: string;
  };
  starters: {
    themPct: number;
    youPct: number;
    leader: 'you' | 'them';
    replySpeedNote: string;
  };
  longestNightTalk: {
    durationLabel: string;
    hours: number;
    minutes: number;
    dateLabel: string;
    startTimeLabel: string;
    endTimeLabel: string;
    messageCount: number;
  };
  lateHours: {
    bars: { label: string; count: number; isPeak?: boolean }[];
    totalMidnightToFour: number;
    maxCount: number;
  };
  silence: {
    days: number;
    startDate: string;
    pauseText: string;
    pauseSender: 'you' | 'them';
    endDate: string;
    comebackText: string;
    comebackSender: 'you' | 'them';
  };
  doubleTexts: {
    you: number;
    them: number;
    leader: 'you' | 'them';
    ratioText: string;
    punchline: string;
  };
  emotional: {
    categories: { key: string; emoji: string; you: number; them: number; highlight?: boolean }[];
    maxBar: number;
    highlightSpeaker: 'you' | 'them';
    highlightWord: string;
    highlightMultiplier: string;
    laughLine: string;
  };
  archetype: {
    emoji: string;
    title: string;
    tagline: string;
    compliment: string;
    traits: string[];
    receipts: { label: string; value: string }[];
    basisLabel: string;
  };
}

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const RUNNER_COLORS = ['#35D6D0', '#F45CB8', '#F5D85B'];

function formatClock(date: Date): string {
  let h = date.getHours();
  const m = date.getMinutes();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2, '0')} ${ampm}`;
}

function formatClockPadded(date: Date): { time: string; period: string } {
  let h = date.getHours();
  const m = date.getMinutes();
  const period = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return {
    time: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
    period,
  };
}

function formatDayMonth(date: Date): string {
  return `${date.getDate()} ${MONTH_SHORT[date.getMonth()]}`;
}

function formatFullDate(date: Date): string {
  return `${date.getDate()} ${MONTH_FULL[date.getMonth()]} ${date.getFullYear()}`;
}

function formatNightDate(date: Date): string {
  return `${DAY_SHORT[date.getDay()]}, ${date.getDate()} ${MONTH_SHORT[date.getMonth()]} ${date.getFullYear()}`;
}

function formatHourShort(hour: number): string {
  const norm = ((hour % 24) + 24) % 24;
  if (norm === 0) return '12a';
  if (norm < 12) return `${norm}a`;
  if (norm === 12) return '12p';
  return `${norm - 12}p`;
}

function formatHourFull(hour: number): string {
  const norm = ((hour % 24) + 24) % 24;
  if (norm === 0) return '12 AM';
  if (norm < 12) return `${norm} AM`;
  if (norm === 12) return '12 PM';
  return `${norm - 12} PM`;
}

// Grapheme-aware emoji extraction using Intl.Segmenter when available
const EMOJI_TEST = /\p{Extended_Pictographic}/u;

function extractEmojis(text: string): string[] {
  const out: string[] = [];
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const seg = new Intl.Segmenter('en', { granularity: 'grapheme' });
    for (const part of seg.segment(text)) {
      const g = part.segment;
      if (EMOJI_TEST.test(g) && !/^[0-9#*]$/.test(g)) {
        out.push(g);
      }
    }
    return out;
  }
  const matches = text.match(/\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*/gu);
  return matches ?? [];
}

function countPhrase(text: string, regex: RegExp): number {
  const matches = text.match(regex);
  return matches ? matches.length : 0;
}

function truncateQuote(raw: string, maxLen = 46): string {
  const single = raw.replace(/\s+/g, ' ').trim();
  if (single.length <= maxLen) return single;
  return `${single.slice(0, maxLen - 1).trim()}…`;
}

export function computeWrappedData(
  chat: ParsedChat,
  scope: WrapScope,
  youSenderName: string,
  themSenderName?: string
): WrappedData {
  const scoped =
    scope === 'all'
      ? chat.messages
      : chat.messages.filter((m) => m.year === scope);

  const messages = scoped.length > 0 ? scoped : chat.messages;
  const fallbackThem =
    chat.participants.find((p) => p.name !== youSenderName)?.name ?? 'Everyone';
  const resolvedThemName =
    themSenderName || (chat.isGroup ? 'Everyone' : fallbackThem);
  const isComparingGroup = chat.isGroup && !themSenderName;

  const isYou = (m: ParsedMessage) => m.sender === youSenderName;

  let youCount = 0;
  let themCount = 0;
  const hourBuckets = new Array<number>(12).fill(0);
  const monthCounts = new Array<number>(12).fill(0);
  const lateHourCounts = new Array<number>(5).fill(0);

  const totalEmojis = new Map<string, number>();
  const youEmojis = new Map<string, number>();
  const themEmojis = new Map<string, number>();

  const emoCounts = {
    miss: { you: 0, them: 0 },
    love: { you: 0, them: 0 },
    sorry: { you: 0, them: 0 },
    haha: { you: 0, them: 0 },
  };

  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    const mine = isYou(m);
    if (mine) youCount++;
    else themCount++;

    hourBuckets[Math.floor(m.hour / 2)]++;
    monthCounts[m.month]++;
    if (m.hour >= 0 && m.hour <= 4) {
      lateHourCounts[m.hour]++;
    }

    if (!m.isMedia) {
      const emojis = extractEmojis(m.text);
      for (const e of emojis) {
        totalEmojis.set(e, (totalEmojis.get(e) ?? 0) + 1);
        if (mine) youEmojis.set(e, (youEmojis.get(e) ?? 0) + 1);
        else themEmojis.set(e, (themEmojis.get(e) ?? 0) + 1);
      }

      const lower = m.text.toLowerCase();
      const miss = countPhrase(lower, /\bmiss(?:ing)?\s+(?:you|u)\b/g);
      const love = countPhrase(lower, /\blove\s+(?:you|u)\b/g);
      const sorry = countPhrase(lower, /\bsorry\b/g);
      const haha = countPhrase(lower, /\b(?:ha(?:ha)+|he(?:he)+|lol+|lmao+)\b/g);

      if (mine) {
        emoCounts.miss.you += miss;
        emoCounts.love.you += love;
        emoCounts.sorry.you += sorry;
        emoCounts.haha.you += haha;
      } else {
        emoCounts.miss.them += miss;
        emoCounts.love.them += love;
        emoCounts.sorry.them += sorry;
        emoCounts.haha.them += haha;
      }
    }
  }

  const firstMsg = messages[0];
  const lastMsg = messages[messages.length - 1];
  const spanDays = Math.max(
    1,
    Math.ceil((lastMsg.timestamp - firstMsg.timestamp) / 86400000) + 1
  );
  const dailyAvg = Math.max(1, Math.round(messages.length / spanDays));

  // Scope labels
  const minYear = chat.firstDate.getFullYear();
  const maxYear = chat.lastDate.getFullYear();
  const yearSpanLabel =
    minYear === maxYear ? String(minYear) : `${minYear}–${maxYear}`;
  const scopeLabel = scope === 'all' ? 'All Time' : String(scope);
  const nextYearLabel =
    scope === 'all' ? String(maxYear + 1) : String(scope + 1);

  // First conversation (always pull from selected scope's opening non-media messages)
  const openingPool = messages.filter((m) => !m.isMedia).slice(0, 3);
  const originList = openingPool.length > 0 ? openingPool : messages.slice(0, 3);
  const originFirst = originList[0];
  const yearsCount = Math.max(0, lastMsg.year - originFirst.year);
  const afterword =
    scope === 'all' && yearsCount >= 1
      ? `${yearsCount === 1 ? 'One year' : `${yearsCount} years`} and ${messages.length.toLocaleString('en-US')} messages later…`
      : `${messages.length.toLocaleString('en-US')} messages and counting…`;

  // Hourly peak
  let peakBucketIdx = 0;
  for (let i = 1; i < hourBuckets.length; i++) {
    if (hourBuckets[i] > hourBuckets[peakBucketIdx]) peakBucketIdx = i;
  }
  const peakStartHour = peakBucketIdx * 2;
  const peakEndHour = peakStartHour + 2;

  // Emoji leaderboards
  const topOverall = Array.from(totalEmojis.entries())
    .sort((a, b) => b[1] - a[1]);
  const topYou = Array.from(youEmojis.entries()).sort((a, b) => b[1] - a[1])[0];
  const topThem = Array.from(themEmojis.entries()).sort((a, b) => b[1] - a[1])[0];

  const heroEmoji: EmojiStat = topOverall[0]
    ? { emoji: topOverall[0][0], count: topOverall[0][1] }
    : { emoji: '💬', count: messages.length };

  const runnersUp: EmojiStat[] = topOverall.slice(1, 4).map(([emoji, count], idx) => ({
    emoji,
    count,
    color: RUNNER_COLORS[idx] ?? '#F45CB8',
  }));

  // Monthly peak
  let peakMonthIdx = 0;
  for (let i = 1; i < 12; i++) {
    if (monthCounts[i] > monthCounts[peakMonthIdx]) peakMonthIdx = i;
  }
  const daysInPeakMonth = new Date(
    scope === 'all' ? maxYear : scope,
    peakMonthIdx + 1,
    0
  ).getDate();
  const peakMonthCount = monthCounts[peakMonthIdx];
  const activeYearsForMonth =
    scope === 'all' ? Math.max(1, maxYear - minYear + 1) : 1;
  const peakDailyAvg = Math.max(
    1,
    Math.round(peakMonthCount / (daysInPeakMonth * activeYearsForMonth))
  );

  // Conversation starters (6h silence boundary), median reply speed, silence gap, double texts
  const SESSION_GAP_MS = 6 * 3600 * 1000;
  const DOUBLE_TEXT_GAP_MS = 10 * 60 * 1000;
  let youStarts = 0;
  let themStarts = 0;
  const replyTimesMin: number[] = [];

  let longestGapMs = 0;
  let gapStartMsg = firstMsg;
  let gapEndMsg = lastMsg;

  let youDouble = 0;
  let themDouble = 0;

  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    if (i === 0) {
      if (isYou(m)) youStarts++;
      else themStarts++;
      continue;
    }

    const prev = messages[i - 1];
    const diff = m.timestamp - prev.timestamp;

    if (diff > longestGapMs) {
      longestGapMs = diff;
      gapStartMsg = prev;
      gapEndMsg = m;
    }

    if (diff >= SESSION_GAP_MS) {
      if (isYou(m)) youStarts++;
      else themStarts++;
    } else if (m.sender !== prev.sender && diff > 0 && diff <= 3600 * 1000) {
      replyTimesMin.push(diff / 60000);
    } else if (m.sender === prev.sender && diff >= DOUBLE_TEXT_GAP_MS && diff < SESSION_GAP_MS) {
      if (isYou(m)) youDouble++;
      else themDouble++;
    }
  }

  const totalStarts = Math.max(1, youStarts + themStarts);
  const themStartPct = Math.round((themStarts / totalStarts) * 100);
  const youStartPct = 100 - themStartPct;

  let replySpeedNote = 'Quick replies kept the momentum going.';
  if (replyTimesMin.length > 0) {
    replyTimesMin.sort((a, b) => a - b);
    const median = replyTimesMin[Math.floor(replyTimesMin.length / 2)];
    if (median < 1) replySpeedNote = 'Replies flew in under 1 minute, most times.';
    else if (median < 60) replySpeedNote = `Median reply speed: about ${Math.max(1, Math.round(median))} min.`;
    else replySpeedNote = `Median reply speed: about ${(median / 60).toFixed(1)} hrs.`;
  }

  // Longest Late Night Talk (22:00 - 05:59, continuous session gap <= 45 min, touches 00:00-05:59)
  const MAX_TALK_GAP_MS = 45 * 60 * 1000;
  interface TalkSession {
    start: ParsedMessage;
    end: ParsedMessage;
    count: number;
    durationMs: number;
    touchesMidnight: boolean;
  }

  const nightSessions: TalkSession[] = [];
  let cur: TalkSession | null = null;

  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    const inNightWindow = m.hour >= 22 || m.hour <= 5;
    const isAfterMidnight = m.hour >= 0 && m.hour <= 5;

    if (!inNightWindow) {
      if (cur) {
        nightSessions.push(cur);
        cur = null;
      }
      continue;
    }

    if (cur && m.timestamp - cur.end.timestamp <= MAX_TALK_GAP_MS) {
      cur.end = m;
      cur.count++;
      cur.durationMs = cur.end.timestamp - cur.start.timestamp;
      if (isAfterMidnight) cur.touchesMidnight = true;
    } else {
      if (cur) nightSessions.push(cur);
      cur = {
        start: m,
        end: m,
        count: 1,
        durationMs: 0,
        touchesMidnight: isAfterMidnight,
      };
    }
  }
  if (cur) nightSessions.push(cur);

  // Prefer sessions touching 12 AM - 5:59 AM with duration > 0
  const midnightSessions = nightSessions.filter((s) => s.touchesMidnight && s.count >= 2);
  let bestNight: TalkSession | null = null;

  const pool = midnightSessions.length > 0 ? midnightSessions : nightSessions;
  if (pool.length > 0) {
    bestNight = pool.reduce((best, s) => {
      if (s.durationMs > best.durationMs) return s;
      if (s.durationMs === best.durationMs && s.count > best.count) return s;
      return best;
    });
  }

  // Ultimate fallback if chat has zero late-night messages at all
  if (!bestNight) {
    let fallbackCur: TalkSession | null = null;
    let fallbackBest: TalkSession = {
      start: firstMsg,
      end: firstMsg,
      count: 1,
      durationMs: 0,
      touchesMidnight: false,
    };
    for (let i = 0; i < messages.length; i++) {
      const m = messages[i];
      if (fallbackCur && m.timestamp - fallbackCur.end.timestamp <= MAX_TALK_GAP_MS) {
        fallbackCur.end = m;
        fallbackCur.count++;
        fallbackCur.durationMs = fallbackCur.end.timestamp - fallbackCur.start.timestamp;
      } else {
        fallbackCur = { start: m, end: m, count: 1, durationMs: 0, touchesMidnight: false };
      }
      if (fallbackCur.durationMs > fallbackBest.durationMs) {
        fallbackBest = { ...fallbackCur };
      }
    }
    bestNight = fallbackBest;
  }

  const totalNightMinutes = Math.max(1, Math.round(bestNight.durationMs / 60000));
  const nightHours = Math.floor(totalNightMinutes / 60);
  const nightMins = totalNightMinutes % 60;
  const durationLabel =
    nightHours > 0
      ? nightMins > 0
        ? `${nightHours}h ${nightMins}m`
        : `${nightHours}h`
      : `${nightMins}m`;

  const startClock = formatClockPadded(bestNight.start.date);
  const endClock = formatClockPadded(bestNight.end.date);

  // Late hours 12 AM - 4 AM
  let latePeakIdx = 0;
  for (let i = 1; i < 5; i++) {
    if (lateHourCounts[i] > lateHourCounts[latePeakIdx]) latePeakIdx = i;
  }
  const totalMidnightToFour = lateHourCounts.reduce((a, b) => a + b, 0);

  // Silence days & actual readable text messages (skip stickers, videos, images, audio, GIFs!)
  let gapStartIdx = 0;
  let gapEndIdx = messages.length - 1;
  longestGapMs = 0;
  for (let i = 1; i < messages.length; i++) {
    const diff = messages[i].timestamp - messages[i - 1].timestamp;
    if (diff > longestGapMs) {
      longestGapMs = diff;
      gapStartIdx = i - 1;
      gapEndIdx = i;
    }
  }
  gapStartMsg = messages[gapStartIdx];
  gapEndMsg = messages[gapEndIdx];

  // Walk backward from pause point to find the last real non-media text message
  let lastReadableMsg = gapStartMsg;
  for (let i = gapStartIdx; i >= 0; i--) {
    if (!messages[i].isMedia && messages[i].text.trim().length > 0) {
      lastReadableMsg = messages[i];
      break;
    }
  }
  // Walk forward from comeback point to find the first real non-media text message
  let firstComebackTextMsg = gapEndMsg;
  for (let i = gapEndIdx; i < messages.length; i++) {
    if (!messages[i].isMedia && messages[i].text.trim().length > 0) {
      firstComebackTextMsg = messages[i];
      break;
    }
  }

  const silenceDays = Math.max(0, Math.round(longestGapMs / 86400000));
  const pauseText = !lastReadableMsg.isMedia
    ? truncateQuote(lastReadableMsg.text, 42)
    : 'last message';
  const comebackText = !firstComebackTextMsg.isMedia
    ? truncateQuote(firstComebackTextMsg.text, 38)
    : 'said hi';

  // Double text ratio
  const dtLeader: 'you' | 'them' = youDouble >= themDouble ? 'you' : 'them';
  const dtHigh = Math.max(youDouble, themDouble);
  const dtLow = Math.max(1, Math.min(youDouble, themDouble));
  const ratioText =
    dtHigh === 0
      ? 'Zero double texts. Legendary chill.'
      : `${(dtHigh / dtLow).toFixed(1)}× more double texts`;

  // Emotional department highlight
  const candidates = [
    { word: 'miss you', you: emoCounts.miss.you, them: emoCounts.miss.them },
    { word: 'love you', you: emoCounts.love.you, them: emoCounts.love.them },
    { word: 'sorry', you: emoCounts.sorry.you, them: emoCounts.sorry.them },
  ];
  let bestEmotion = candidates[0];
  let bestTotal = -1;
  for (const c of candidates) {
    const sum = c.you + c.them;
    if (sum > bestTotal) {
      bestTotal = sum;
      bestEmotion = c;
    }
  }
  const emoSpeaker: 'you' | 'them' = bestEmotion.them >= bestEmotion.you ? 'them' : 'you';
  const emoHigh = Math.max(bestEmotion.you, bestEmotion.them);
  const emoLow = Math.min(bestEmotion.you, bestEmotion.them);
  const emoMultiplier =
    emoHigh === 0
      ? '0 times'
      : emoLow === 0
        ? `${emoHigh}×`
        : `${Math.max(1, Math.round((emoHigh / emoLow) * 10) / 10)}× more`;

  const laughWinner = emoCounts.haha.you >= emoCounts.haha.them ? youSenderName : resolvedThemName;
  const maxEmoVal = Math.max(
    10,
    emoCounts.miss.you, emoCounts.miss.them,
    emoCounts.love.you, emoCounts.love.them,
    emoCounts.sorry.you, emoCounts.sorry.them,
    emoCounts.haha.you, emoCounts.haha.them
  );

  // Build custom chat archetype & compliment by SCORING 12 distinct profiles across ENTIRE chat history
  const fullMsgs = chat.messages;
  const fullSpanDays = Math.max(
    1,
    Math.ceil((chat.lastDate.getTime() - chat.firstDate.getTime()) / 86400000) + 1
  );
  const fullDailyAvg = Math.max(1, Math.round(fullMsgs.length / fullSpanDays));
  let fullMaxGapMs = 0;
  let fullLongPauses = 0; // pauses >= 14 days
  let fullNightCount = 0;
  let fullWarmWords = 0;
  let fullLaughWords = 0;
  let fullSorryWords = 0;
  let fullEmojiTotal = 0;
  let fullDoubleCount = 0;
  let fullYouCount = 0;
  let fullYouStarts = 0;
  let fullThemStarts = 0;
  const fullMonthCounts = new Array<number>(12).fill(0);
  const fullEmoMap = new Map<string, number>();

  for (let i = 0; i < fullMsgs.length; i++) {
    const m = fullMsgs[i];
    const mine = isYou(m);
    if (mine) fullYouCount++;
    if (m.hour >= 0 && m.hour <= 4) fullNightCount++;
    fullMonthCounts[m.month]++;

    if (i === 0) {
      if (mine) fullYouStarts++;
      else fullThemStarts++;
    } else {
      const gap = m.timestamp - fullMsgs[i - 1].timestamp;
      if (gap > fullMaxGapMs) fullMaxGapMs = gap;
      if (gap >= 14 * 86400000) fullLongPauses++;
      if (gap >= SESSION_GAP_MS) {
        if (mine) fullYouStarts++;
        else fullThemStarts++;
      } else if (
        m.sender === fullMsgs[i - 1].sender &&
        gap >= DOUBLE_TEXT_GAP_MS
      ) {
        fullDoubleCount++;
      }
    }

    if (!m.isMedia) {
      const lower = m.text.toLowerCase();
      fullWarmWords +=
        countPhrase(lower, /\bmiss(?:ing)?\s+(?:you|u)\b/g) +
        countPhrase(lower, /\blove\s+(?:you|u)\b/g);
      fullLaughWords += countPhrase(lower, /\b(?:ha(?:ha)+|he(?:he)+|lol+|lmao+)\b/g);
      fullSorryWords += countPhrase(lower, /\bsorry\b/g);
      const emojis = extractEmojis(m.text);
      fullEmojiTotal += emojis.length;
      for (const e of emojis) {
        fullEmoMap.set(e, (fullEmoMap.get(e) ?? 0) + 1);
      }
    }
  }

  const fullTotal = Math.max(1, fullMsgs.length);
  const fullMaxGapDays = Math.max(0, Math.round(fullMaxGapMs / 86400000));
  const fullNightShare = fullNightCount / fullTotal;
  const fullWarmRate = fullWarmWords / fullTotal;
  const fullLaughRate = fullLaughWords / fullTotal;
  const fullSorryRate = fullSorryWords / fullTotal;
  const fullEmojiDensity = fullEmojiTotal / fullTotal;
  const fullDoubleRate = fullDoubleCount / fullTotal;
  const fullYouShare = fullYouCount / fullTotal;
  const fullTotalStarts = Math.max(1, fullYouStarts + fullThemStarts);
  const fullStarterMaxPct = Math.max(fullYouStarts, fullThemStarts) / fullTotalStarts;
  const fullStarterLeader = fullThemStarts >= fullYouStarts ? resolvedThemName : youSenderName;

  let fullPeakMonthIdx = 0;
  for (let i = 1; i < 12; i++) {
    if (fullMonthCounts[i] > fullMonthCounts[fullPeakMonthIdx]) fullPeakMonthIdx = i;
  }
  const fullPeakMonthShare = fullMonthCounts[fullPeakMonthIdx] / fullTotal;
  const fullPeakMonthName = MONTH_FULL[fullPeakMonthIdx];
  const fullTopEmoji = Array.from(fullEmoMap.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '💬';
  const funnyTop = ['😂', '🤣', '💀', '😭', '😆', '😹'].includes(fullTopEmoji);
  const warmTop = ['❤️', '💖', '💕', '🥰', '😍', '😘', '🥺', '🤍'].includes(fullTopEmoji);
  const dtWinner = youDouble >= themDouble ? youSenderName : resolvedThemName;
  const basisLabel = `Full chat · ${yearSpanLabel}`;

  interface ScoredArchetype {
    score: number;
    data: WrappedData['archetype'];
  }

  const candidatesList: ScoredArchetype[] = [
    // 1. 3 AM Confidants — genuine midnight energy
    {
      score:
        (fullNightShare >= 0.12 ? (fullNightShare / 0.22) * 55 : fullNightShare * 180) +
        (totalNightMinutes >= 90 ? Math.min(45, (totalNightMinutes / 240) * 45) : 0),
      data: {
        emoji: '🌙',
        title: isComparingGroup ? '3 AM Squad' : '3 AM Confidants',
        tagline: 'When the world logs off, your chat wakes up.',
        compliment: `With ${Math.round(fullNightShare * 100)}% after-midnight texts and a ${durationLabel} nonstop late-night run, some conversations just hit harder in the dark.`,
        traits: ['Night Owls', 'Deep Talks', 'No Sleep Club'],
        receipts: [
          { label: 'Longest night', value: durationLabel },
          { label: 'After 12 AM', value: `${Math.round(fullNightShare * 100)}%` },
          { label: 'Total texts', value: fullMsgs.length.toLocaleString('en-US') },
        ],
        basisLabel,
      },
    },
    // 2. Daily Ritual — high daily consistency with few long gaps
    {
      score:
        (fullDailyAvg >= 35 ? Math.min(60, (fullDailyAvg / 100) * 60) : fullDailyAvg * 0.9) +
        (fullMaxGapDays <= 7 ? 32 : fullMaxGapDays <= 14 ? 14 : 0),
      data: {
        emoji: '⚡',
        title: isComparingGroup ? 'Always-On Hangout' : 'Daily Ritual',
        tagline: 'Practically roommates inside a notification bar.',
        compliment: `${fullDailyAvg.toLocaleString('en-US')} texts every single day and barely a quiet moment — this chat is officially part of the daily routine.`,
        traits: ['Unstoppable', 'Default Chat', 'Always Online'],
        receipts: [
          { label: 'Avg / day', value: `${fullDailyAvg}` },
          { label: 'Max pause', value: `${fullMaxGapDays}d` },
          { label: 'Total texts', value: fullMsgs.length.toLocaleString('en-US') },
        ],
        basisLabel,
      },
    },
    // 3. Seasonal Besties — STRICT: truly low-frequency with MULTIPLE long breaks!
    {
      score:
        fullDailyAvg <= 22 && (fullLongPauses >= 2 || fullMaxGapDays >= 28)
          ? Math.min(82, fullLongPauses * 22 + Math.min(35, fullMaxGapDays * 0.6))
          : fullLongPauses >= 1 && fullDailyAvg <= 10
            ? 42
            : 0,
      data: {
        emoji: '🫶',
        title: isComparingGroup ? 'Seasonal Squad' : 'Seasonal Besties',
        tagline: 'Disappear for weeks, pick up like it was yesterday.',
        compliment: `Even after ${fullMaxGapDays} quiet days (and ${Math.max(1, fullLongPauses)} long breaks), you still jumped straight back in with zero awkwardness.`,
        traits: ['Low-Maintenance', 'Zero Drama', 'Instant Reset'],
        receipts: [
          { label: 'Max pause', value: `${fullMaxGapDays}d` },
          { label: 'Long breaks', value: `${Math.max(1, fullLongPauses)}` },
          { label: 'Avg / day', value: `${fullDailyAvg}` },
        ],
        basisLabel,
      },
    },
    // 4. Comedy & Chaos Duo
    {
      score:
        Math.min(62, (fullLaughRate / 0.08) * 58) +
        (funnyTop ? 28 : 0),
      data: {
        emoji: '🤣',
        title: isComparingGroup ? 'Meme Headquarters' : 'Comedy & Chaos Duo',
        tagline: 'Zero context, maximum unhinged laughter.',
        compliment: `${fullLaughWords.toLocaleString('en-US')} laughs and endless "${fullTopEmoji}" energy — proof that the funniest room on the internet is literally this chat.`,
        traits: ['Meme Supply', 'No Filter', 'Peak Humor'],
        receipts: [
          { label: 'Laugh count', value: fullLaughWords.toLocaleString('en-US') },
          { label: 'Top emoji', value: fullTopEmoji },
          { label: 'Total texts', value: fullMsgs.length.toLocaleString('en-US') },
        ],
        basisLabel,
      },
    },
    // 5. Soft-Hearted Souls
    {
      score:
        Math.min(65, (fullWarmRate / 0.025) * 62) +
        (warmTop ? 26 : 0),
      data: {
        emoji: '💖',
        title: isComparingGroup ? 'Warmest Corner' : 'Soft-Hearted Souls',
        tagline: 'Never afraid to say the sweet stuff out loud.',
        compliment: `${fullWarmWords.toLocaleString('en-US')} "miss you"s and "love you"s tucked into ${fullMsgs.length.toLocaleString('en-US')} messages — basically a warm hug in text form.`,
        traits: ['All Heart', 'Safe Space', 'Pure Warmth'],
        receipts: [
          { label: 'Sweet texts', value: fullWarmWords.toLocaleString('en-US') },
          { label: 'Top emoji', value: fullTopEmoji },
          { label: 'Total texts', value: fullMsgs.length.toLocaleString('en-US') },
        ],
        basisLabel,
      },
    },
    // 6. Double-Text Legends
    {
      score:
        Math.min(68, (fullDoubleRate / 0.07) * 62) +
        (fullDoubleCount >= 100 ? 18 : 0),
      data: {
        emoji: '💬',
        title: isComparingGroup ? 'Rapid-Fire Chat' : 'Double-Text Legends',
        tagline: 'Because sending just one text was never enough.',
        compliment: `${fullDoubleCount.toLocaleString('en-US')} double texts later — with ${dtWinner} leading the charge — patience is optional, but the bond is 100% real.`,
        traits: ['Rapid Fire', 'Main Character', 'Zero Chill'],
        receipts: [
          { label: 'Double texts', value: fullDoubleCount.toLocaleString('en-US') },
          { label: 'Top sender', value: dtWinner.slice(0, 10) },
          { label: 'Avg / day', value: `${fullDailyAvg}` },
        ],
        basisLabel,
      },
    },
    // 7. Peak-Season Rockets (one month dominates the whole chat!)
    {
      score:
        fullSpanDays >= 90 && fullPeakMonthShare >= 0.24
          ? Math.min(80, (fullPeakMonthShare / 0.4) * 78)
          : 0,
      data: {
        emoji: '🚀',
        title: `${fullPeakMonthName} Obsession`,
        tagline: `One unforgettable month stole the whole spotlight.`,
        compliment: `${Math.round(fullPeakMonthShare * 100)}% of your entire chat happened in ${fullPeakMonthName} alone — whatever went down that month was clearly legendary.`,
        traits: ['Plot-Twist Energy', 'Peak Era', 'Iconic Run'],
        receipts: [
          { label: 'Peak month', value: fullPeakMonthName.slice(0, 3) },
          { label: 'Peak share', value: `${Math.round(fullPeakMonthShare * 100)}%` },
          { label: 'Total texts', value: fullMsgs.length.toLocaleString('en-US') },
        ],
        basisLabel,
      },
    },
    // 8. Emoji Poets (high emoji density)
    {
      score: fullEmojiDensity >= 0.5 ? Math.min(80, (fullEmojiDensity / 1.1) * 76) : 0,
      data: {
        emoji: fullTopEmoji,
        title: 'Emoji Poets',
        tagline: 'Why type a paragraph when one icon says it all?',
        compliment: `${fullEmojiTotal.toLocaleString('en-US')} emojis dropped across ${fullMsgs.length.toLocaleString('en-US')} messages — led by ${fullTopEmoji}. Full expressive fluency.`,
        traits: ['Expressive', 'Zero Dry Texts', 'Visual Vibes'],
        receipts: [
          { label: 'Emojis used', value: fullEmojiTotal.toLocaleString('en-US') },
          { label: 'Top emoji', value: fullTopEmoji },
          { label: 'Per message', value: fullEmojiDensity.toFixed(1) },
        ],
        basisLabel,
      },
    },
    // 9. Perfectly Balanced (rare 50/50 chat energy!)
    {
      score:
        !isComparingGroup &&
        fullMsgs.length >= 200 &&
        Math.abs(fullYouShare - 0.5) <= 0.05 &&
        fullStarterMaxPct <= 0.58
          ? 74
          : 0,
      data: {
        emoji: '⚖️',
        title: 'Mirror Energy',
        tagline: 'Equal texts, equal effort, effortless rhythm.',
        compliment: `A rare ${Math.round(fullYouShare * 100)}/${100 - Math.round(fullYouShare * 100)} split where neither person carries the chat alone. Literally textbook chemistry.`,
        traits: ['50 / 50 Effort', 'Synced Vibes', 'Rare Bond'],
        receipts: [
          { label: 'Msg split', value: `${Math.round(fullYouShare * 100)}/${100 - Math.round(fullYouShare * 100)}` },
          { label: 'Total texts', value: fullMsgs.length.toLocaleString('en-US') },
          { label: 'Avg / day', value: `${fullDailyAvg}` },
        ],
        basisLabel,
      },
    },
    // 10. Spark Plug (one person keeps starting conversations!)
    {
      score:
        !isComparingGroup && fullTotalStarts >= 15 && fullStarterMaxPct >= 0.72
          ? Math.min(78, ((fullStarterMaxPct - 0.55) / 0.3) * 78)
          : 0,
      data: {
        emoji: '🔥',
        title: 'Spark & Reply Duo',
        tagline: `${fullStarterLeader} lights the fuse, and the chat explodes.`,
        compliment: `${fullStarterLeader} kicks off ${Math.round(fullStarterMaxPct * 100)}% of conversations — keeping the momentum alive through every single week.`,
        traits: ['Momentum Keeper', 'Good Energy', 'Never Dead'],
        receipts: [
          { label: 'Starts share', value: `${Math.round(fullStarterMaxPct * 100)}%` },
          { label: 'Peak month', value: fullPeakMonthName.slice(0, 3) },
          { label: 'Total texts', value: fullMsgs.length.toLocaleString('en-US') },
        ],
        basisLabel,
      },
    },
    // 11. Peace & Apologies
    {
      score: fullSorryRate >= 0.015 ? Math.min(78, (fullSorryRate / 0.03) * 75) : 0,
      data: {
        emoji: '🕊️',
        title: 'Softest Apologizers',
        tagline: 'Polite to the core, zero ego allowed.',
        compliment: `${fullSorryWords.toLocaleString('en-US')} "sorry"s across the thread — clearly neither of you likes letting bad vibes linger for even five minutes.`,
        traits: ['Zero Ego', 'Quick Makeup', 'Gentle Energy'],
        receipts: [
          { label: 'Sorry count', value: fullSorryWords.toLocaleString('en-US') },
          { label: 'Max pause', value: `${fullMaxGapDays}d` },
          { label: 'Total texts', value: fullMsgs.length.toLocaleString('en-US') },
        ],
        basisLabel,
      },
    },
    // 12. Timeless Classics fallback (steady long-term bond)
    {
      score: fullSpanDays >= 180 && fullDailyAvg < 18 ? 48 : 32,
      data: {
        emoji: '✨',
        title: isComparingGroup ? 'Timeless Crew' : 'Timeless Classics',
        tagline: 'Different moods, same unmistakable bond.',
        compliment: `${fullMsgs.length.toLocaleString('en-US')} messages across every chapter, peaking in ${fullPeakMonthName}. Not every chat lasts — yours feels built to stay.`,
        traits: ['Real Ones', 'Built to Last', 'Easy Bond'],
        receipts: [
          { label: 'Total texts', value: fullMsgs.length.toLocaleString('en-US') },
          { label: 'Peak month', value: fullPeakMonthName.slice(0, 3) },
          { label: 'Avg / day', value: `${fullDailyAvg}` },
        ],
        basisLabel,
      },
    },
  ];

  candidatesList.sort((a, b) => b.score - a.score);
  const archetype = candidatesList[0].data;

  return {
    source: 'uploaded',
    isGroup: isComparingGroup,
    scope,
    scopeLabel,
    yearSpanLabel,
    nextYearLabel,
    names: {
      you: youSenderName,
      them: resolvedThemName,
    },
    total: {
      total: messages.length,
      you: youCount,
      them: themCount,
      dailyAvg,
      yearHeading: scope === 'all' ? yearSpanLabel : String(scope),
    },
    firstConversation: {
      dateLabel: formatFullDate(originFirst.date),
      timeLabel: formatClock(originFirst.date),
      messages: originList.map((m, idx) => ({
        id: idx + 1,
        sender: isYou(m) ? 'you' : 'them',
        senderLabel: m.sender,
        text: m.isMedia ? '📎 Sent media' : truncateQuote(m.text, 92),
        time: formatClock(m.date),
      })),
      afterword,
    },
    hourly: {
      buckets: hourBuckets.map((count, i) => ({
        label: formatHourShort(i * 2),
        fullLabel: formatHourFull(i * 2),
        count,
        isPeak: i === peakBucketIdx,
      })),
      peakLabel: formatHourFull(peakStartHour),
      peakWindowLabel: `${formatHourFull(peakStartHour)} to ${formatHourFull(peakEndHour)}`,
      peakHour24: peakStartHour,
      peakCount: hourBuckets[peakBucketIdx],
      maxCount: Math.max(10, ...hourBuckets),
    },
    emojis: {
      hero: heroEmoji,
      runnersUp,
      youTop: topYou ? { emoji: topYou[0], count: topYou[1] } : null,
      themTop: topThem ? { emoji: topThem[0], count: topThem[1] } : null,
    },
    monthly: {
      months: MONTH_SHORT.map((month, i) => ({
        month,
        count: monthCounts[i],
        isPeak: i === peakMonthIdx,
      })),
      peakMonthName: MONTH_FULL[peakMonthIdx],
      peakCount: peakMonthCount,
      peakDailyAvg,
      maxCount: Math.max(10, ...monthCounts),
      note: scope === 'all' ? `Combined across ${yearSpanLabel}` : undefined,
    },
    starters: {
      themPct: themStartPct,
      youPct: youStartPct,
      leader: themStartPct >= youStartPct ? 'them' : 'you',
      replySpeedNote,
    },
    longestNightTalk: {
      durationLabel,
      hours: nightHours,
      minutes: nightMins,
      dateLabel: formatNightDate(bestNight.start.date),
      startTimeLabel: `${startClock.time} ${startClock.period}`,
      endTimeLabel: `${endClock.time} ${endClock.period}`,
      messageCount: bestNight.count,
    },
    lateHours: {
      bars: ['12 AM', '1 AM', '2 AM', '3 AM', '4 AM'].map((label, i) => ({
        label,
        count: lateHourCounts[i],
        isPeak: i === latePeakIdx,
      })),
      totalMidnightToFour,
      maxCount: Math.max(10, ...lateHourCounts),
    },
    silence: {
      days: silenceDays,
      startDate: formatDayMonth(gapStartMsg.date),
      pauseText,
      pauseSender: isYou(lastReadableMsg) ? 'you' : 'them',
      endDate: formatDayMonth(gapEndMsg.date),
      comebackText,
      comebackSender: isYou(firstComebackTextMsg) ? 'you' : 'them',
    },
    doubleTexts: {
      you: youDouble,
      them: themDouble,
      leader: dtLeader,
      ratioText,
      punchline: 'Still waiting on a reply, probably.',
    },
    emotional: {
      categories: [
        { key: 'miss you', emoji: '🥺', you: emoCounts.miss.you, them: emoCounts.miss.them, highlight: bestEmotion.word === 'miss you' },
        { key: 'love you', emoji: '💖', you: emoCounts.love.you, them: emoCounts.love.them, highlight: bestEmotion.word === 'love you' },
        { key: 'sorry', emoji: '🙏', you: emoCounts.sorry.you, them: emoCounts.sorry.them, highlight: bestEmotion.word === 'sorry' },
        { key: 'haha', emoji: '😄', you: emoCounts.haha.you, them: emoCounts.haha.them },
      ],
      maxBar: maxEmoVal,
      highlightSpeaker: emoSpeaker,
      highlightWord: bestEmotion.word,
      highlightMultiplier: emoMultiplier,
      laughLine: `${laughWinner} leads in laughs (haha/lol).`,
    },
    archetype,
  };
}
