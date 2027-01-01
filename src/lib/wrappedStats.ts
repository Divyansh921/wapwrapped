import { isMediaPlaceholder, type ParsedChat, type ParsedMessage } from './chatParser';
import { selectChatArchetype, type ArchetypeResult } from './archetypeEngine';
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
  source: 'demo' | 'uploaded' | 'shared';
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
    pauseText: string | null;
    pauseSender: 'you' | 'them';
    endDate: string;
    comebackText: string | null;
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
  archetype: ArchetypeResult;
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
  const hourBuckets = new Array<number>(24).fill(0);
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

    hourBuckets[m.hour]++;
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

  // First conversation (always pull from selected scope's opening non-media text messages)
  const openingPool = messages
    .filter((m) => !m.isMedia && !isMediaPlaceholder(m.text))
    .slice(0, 3);
  const originList = openingPool.length > 0 ? openingPool : messages.slice(0, 3);
  const originFirst = originList[0];
  const yearsCount = Math.max(0, lastMsg.year - originFirst.year);
  const afterword =
    scope === 'all' && yearsCount >= 1
      ? `${yearsCount === 1 ? 'One year' : `${yearsCount} years`} and ${messages.length.toLocaleString('en-US')} messages later…`
      : `${messages.length.toLocaleString('en-US')} messages and counting…`;

  // Hourly peak across all 24 hours (so 11 PM and every single hour gets its own bar!)
  let peakHourIdx = 0;
  for (let i = 1; i < hourBuckets.length; i++) {
    if (hourBuckets[i] > hourBuckets[peakHourIdx]) peakHourIdx = i;
  }
  const peakStartHour = peakHourIdx;
  const peakEndHour = (peakHourIdx + 1) % 24;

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

  // Walk backward within the same conversation (<= 6h) to find the last real non-media text
  const NEARBY_MS = 6 * 3600 * 1000;
  let lastReadableMsg: ParsedMessage | null = null;
  for (let i = gapStartIdx; i >= 0; i--) {
    if (gapStartMsg.timestamp - messages[i].timestamp > NEARBY_MS) break;
    if (!messages[i].isMedia && !isMediaPlaceholder(messages[i].text)) {
      lastReadableMsg = messages[i];
      break;
    }
  }
  // Walk forward within the same conversation (<= 6h) to find the first real non-media text
  let firstComebackTextMsg: ParsedMessage | null = null;
  for (let i = gapEndIdx; i < messages.length; i++) {
    if (messages[i].timestamp - gapEndMsg.timestamp > NEARBY_MS) break;
    if (!messages[i].isMedia && !isMediaPlaceholder(messages[i].text)) {
      firstComebackTextMsg = messages[i];
      break;
    }
  }

  const pauseTarget = lastReadableMsg ?? gapStartMsg;
  const comebackTarget = firstComebackTextMsg ?? gapEndMsg;

  const silenceDays = Math.max(0, Math.round(longestGapMs / 86400000));
  const pauseText = lastReadableMsg
    ? truncateQuote(lastReadableMsg.text, 44)
    : null;
  const comebackText = firstComebackTextMsg
    ? truncateQuote(firstComebackTextMsg.text, 40)
    : null;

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

  const archetype = selectChatArchetype({
    chat,
    youSenderName,
    themSenderName: resolvedThemName,
    isComparingGroup,
    longestNightMinutes: totalNightMinutes,
    longestNightLabel: durationLabel,
    yearSpanLabel,
    extractEmojis,
    countPhrase,
  });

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
        label: formatHourShort(i),
        fullLabel: formatHourFull(i),
        count,
        isPeak: i === peakHourIdx,
      })),
      peakLabel: formatHourFull(peakStartHour),
      peakWindowLabel: `${formatHourFull(peakStartHour)} to ${formatHourFull(peakEndHour)}`,
      peakHour24: peakStartHour,
      peakCount: hourBuckets[peakHourIdx],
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
      pauseSender: isYou(pauseTarget) ? 'you' : 'them',
      endDate: formatDayMonth(gapEndMsg.date),
      comebackText,
      comebackSender: isYou(comebackTarget) ? 'you' : 'them',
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
