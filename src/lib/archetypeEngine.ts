import type { ParsedChat, ParsedMessage } from './chatParser';

export interface ArchetypeResult {
  emoji: string;
  title: string;
  tagline: string;
  compliment: string;
  traits: string[];
  receipts: { label: string; value: string }[];
  basisLabel: string;
}

interface ArchetypeInput {
  chat: ParsedChat;
  youSenderName: string;
  themSenderName: string;
  isComparingGroup: boolean;
  longestNightMinutes: number;
  longestNightLabel: string;
  yearSpanLabel: string;
  extractEmojis: (text: string) => string[];
  countPhrase: (text: string, regex: RegExp) => number;
}

interface ScoredCandidate {
  id: string;
  score: number; // Normalized 0-100
  specificity: number; // Tie-breaker weight (rarer specific archetypes win close ties)
  eligible: boolean;
  result: ArchetypeResult;
}

const MONTH_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function selectChatArchetype(input: ArchetypeInput): ArchetypeResult {
  const {
    chat,
    youSenderName,
    themSenderName,
    isComparingGroup,
    longestNightMinutes,
    longestNightLabel,
    yearSpanLabel,
    extractEmojis,
    countPhrase,
  } = input;

  const msgs = chat.messages;
  const total = Math.max(1, msgs.length);
  const spanDays = Math.max(
    1,
    Math.ceil((chat.lastDate.getTime() - chat.firstDate.getTime()) / 86400000) + 1
  );
  const dailyAvg = total / spanDays;
  const basisLabel = `Full chat · ${yearSpanLabel}`;

  const activeDayKeys = new Set<string>();
  const monthCounts = new Array<number>(12).fill(0);
  const yearMonthBuckets = new Map<string, number>();
  const emoMap = new Map<string, number>();
  const senderCharSums = { you: 0, them: 0 };
  const senderTextCounts = { you: 0, them: 0 };

  let nightCount = 0; // 00:00 - 04:59
  let maxGapMs = 0;
  let longPause14d = 0;
  let longPause21d = 0;
  let warmWords = 0;
  let laughWords = 0;
  let sorryWords = 0;
  let emojiTotal = 0;
  let doubleCount = 0;
  let youCount = 0;
  let youStarts = 0;
  let themStarts = 0;
  let longTextCount = 0; // >= 14 words
  let questionCount = 0;
  let urlShareCount = 0;
  let mediaTotal = 0;
  let audioCount = 0;
  let memeMediaCount = 0; // stickers + gifs + videos + images
  let sessionCount = 0;
  let maxSessionLen = 0;
  let curSessionLen = 1;
  const sessionLengths: number[] = [];

  const SESSION_GAP_MS = 6 * 3600 * 1000;
  const DOUBLE_TEXT_GAP_MS = 10 * 60 * 1000;

  const isYou = (m: ParsedMessage) => m.sender === youSenderName;

  for (let i = 0; i < msgs.length; i++) {
    const m = msgs[i];
    const mine = isYou(m);
    if (mine) youCount++;
    if (m.hour >= 0 && m.hour <= 4) nightCount++;

    monthCounts[m.month]++;
    const ymKey = `${m.year}-${m.month}`;
    yearMonthBuckets.set(ymKey, (yearMonthBuckets.get(ymKey) ?? 0) + 1);
    activeDayKeys.add(`${m.year}-${m.month}-${m.date.getDate()}`);

    if (i === 0) {
      sessionCount = 1;
      curSessionLen = 1;
      if (mine) youStarts++;
      else themStarts++;
    } else {
      const prev = msgs[i - 1];
      const gap = m.timestamp - prev.timestamp;
      if (gap > maxGapMs) maxGapMs = gap;
      if (gap >= 14 * 86400000) longPause14d++;
      if (gap >= 21 * 86400000) longPause21d++;

      if (gap >= SESSION_GAP_MS) {
        sessionLengths.push(curSessionLen);
        if (curSessionLen > maxSessionLen) maxSessionLen = curSessionLen;
        curSessionLen = 1;
        sessionCount++;
        if (mine) youStarts++;
        else themStarts++;
      } else {
        curSessionLen++;
        if (m.sender === prev.sender && gap >= DOUBLE_TEXT_GAP_MS) {
          doubleCount++;
        }
      }
    }

    if (m.isMedia) {
      mediaTotal++;
      if (m.mediaKind === 'audio') audioCount++;
      if (
        m.mediaKind === 'sticker' ||
        m.mediaKind === 'gif' ||
        m.mediaKind === 'video' ||
        m.mediaKind === 'image'
      ) {
        memeMediaCount++;
      }
    } else {
      const text = m.text;
      const lower = text.toLowerCase();
      const words = text.trim().split(/\s+/).filter(Boolean).length;
      if (mine) {
        senderCharSums.you += text.length;
        senderTextCounts.you++;
      } else {
        senderCharSums.them += text.length;
        senderTextCounts.them++;
      }
      if (words >= 14) longTextCount++;
      if (text.includes('?')) questionCount++;
      if (/https?:\/\//i.test(text)) urlShareCount++;

      warmWords +=
        countPhrase(lower, /\bmiss(?:ing)?\s+(?:you|u)\b/g) +
        countPhrase(lower, /\blove\s+(?:you|u)\b/g);
      laughWords += countPhrase(lower, /\b(?:ha(?:ha)+|he(?:he)+|lol+|lmao+|rofl+)\b/g);
      sorryWords += countPhrase(lower, /\bsorry\b/g);

      const emojis = extractEmojis(text);
      emojiTotal += emojis.length;
      for (const e of emojis) {
        emoMap.set(e, (emoMap.get(e) ?? 0) + 1);
      }
    }
  }
  sessionLengths.push(curSessionLen);
  if (curSessionLen > maxSessionLen) maxSessionLen = curSessionLen;

  const textTotal = Math.max(1, total - mediaTotal);
  const maxGapDays = Math.max(0, Math.round(maxGapMs / 86400000));
  const activeDayRatio = activeDayKeys.size / spanDays;
  const avgSessionLen = total / Math.max(1, sessionCount);

  const nightShare = nightCount / total;
  const warmRate = warmWords / textTotal;
  const laughRate = laughWords / textTotal;
  const sorryRate = sorryWords / textTotal;
  const doubleRate = doubleCount / total;
  const emojiDensity = emojiTotal / textTotal;
  const emojiVariety = emoMap.size;
  const audioRate = audioCount / total;
  const mediaRate = (memeMediaCount + urlShareCount) / total;
  const longTextRate = longTextCount / textTotal;
  const questionRate = questionCount / textTotal;

  const youShare = youCount / total;
  const msgBalance = 1 - Math.abs(youShare - 0.5) * 2; // 1 = perfect 50/50
  const youAvgLen = senderCharSums.you / Math.max(1, senderTextCounts.you);
  const themAvgLen = senderCharSums.them / Math.max(1, senderTextCounts.them);
  const lenSimilarity =
    Math.min(youAvgLen, themAvgLen) / Math.max(1, Math.max(youAvgLen, themAvgLen));

  const totalStarts = Math.max(1, youStarts + themStarts);
  const maxStarterShare = Math.max(youStarts, themStarts) / totalStarts;
  const starterLeader = themStarts >= youStarts ? themSenderName : youSenderName;

  // Monthly variance for The Plot Twisters
  const ymValues = Array.from(yearMonthBuckets.values());
  const ymMean = ymValues.reduce((a, b) => a + b, 0) / Math.max(1, ymValues.length);
  const ymStd = Math.sqrt(
    ymValues.reduce((acc, v) => acc + Math.pow(v - ymMean, 2), 0) /
      Math.max(1, ymValues.length)
  );
  const burstinessCV = ymMean > 0 ? ymStd / ymMean : 0;

  let peakMonthIdx = 0;
  for (let i = 1; i < 12; i++) {
    if (monthCounts[i] > monthCounts[peakMonthIdx]) peakMonthIdx = i;
  }
  const peakMonthName = MONTH_FULL[peakMonthIdx];
  const peakMonthShare = monthCounts[peakMonthIdx] / total;

  const topEmojisSorted = Array.from(emoMap.entries()).sort((a, b) => b[1] - a[1]);
  const topEmoji = topEmojisSorted[0]?.[0] ?? '💬';
  const funnyTop = ['😂', '🤣', '💀', '😭', '😆', '😹'].includes(topEmoji);
  const warmTop = ['❤️', '💖', '💕', '🥰', '😍', '😘', '🥺', '🤍'].includes(topEmoji);

  const avgDailyRounded = Math.max(1, Math.round(dailyAvg));
  const roundedTotal = msgs.length.toLocaleString('en-US');

  // Weak-evidence guard for very tiny chats
  if (msgs.length < 25) {
    return {
      emoji: '🌱',
      title: 'Just Getting Started',
      tagline: 'Every great chat starts somewhere.',
      compliment: `${roundedTotal} messages so far — keep talking and come back for your full vibe verdict.`,
      traits: ['Fresh Thread', 'Early Days', 'Room to Grow'],
      receipts: [
        { label: 'Total texts', value: roundedTotal },
        { label: 'Active days', value: `${activeDayKeys.size}` },
        { label: 'Top emoji', value: topEmoji },
      ],
      basisLabel,
    };
  }

  // Normalized multi-signal scoring across all 17 archetypes
  const candidates: ScoredCandidate[] = [
    // 1. 3 AM Confidants / 3 AM Squad
    {
      id: '3am-confidants',
      eligible: nightCount >= 20 && (nightShare >= 0.12 || longestNightMinutes >= 100),
      specificity: 8,
      score:
        100 *
        (0.55 * clamp01((nightShare - 0.06) / 0.22) +
          0.3 * clamp01(longestNightMinutes / 240) +
          0.15 * clamp01(nightCount / 500)),
      result: {
        emoji: '🌙',
        title: isComparingGroup ? '3 AM Squad' : '3 AM Confidants',
        tagline: "Some conversations don't need daylight.",
        compliment: isComparingGroup
          ? 'Your crew makes even the darkest hours feel lighter.'
          : 'You two make even the darkest hours feel lighter.',
        traits: ['Deep talks', 'Late-night bonding', 'Emotional connection'],
        receipts: [
          { label: 'Longest night', value: longestNightLabel },
          { label: 'After 12 AM', value: `${Math.round(nightShare * 100)}%` },
          { label: 'Night texts', value: nightCount.toLocaleString('en-US') },
        ],
        basisLabel,
      },
    },
    // 2. Soft-Hearted Souls
    {
      id: 'soft-hearted',
      eligible: warmWords >= 12 && warmRate >= 0.012,
      specificity: 9,
      score:
        100 *
        (0.6 * clamp01(warmRate / 0.045) +
          0.2 * (warmTop ? 1 : 0.2) +
          0.2 * clamp01(warmWords / 160)),
      result: {
        emoji: '💗',
        title: 'Soft-Hearted Souls',
        tagline: 'A little softness in a chaotic world.',
        compliment: 'You both know how to make someone feel understood.',
        traits: ['Care', 'Support', 'Emotional warmth'],
        receipts: [
          { label: 'Sweet phrases', value: warmWords.toLocaleString('en-US') },
          { label: 'Top emoji', value: topEmoji },
          { label: 'Total texts', value: roundedTotal },
        ],
        basisLabel,
      },
    },
    // 3. Softest Apologizers
    {
      id: 'softest-apologizers',
      eligible: sorryWords >= 15 && sorryRate >= 0.008,
      specificity: 9,
      score:
        100 *
        (0.62 * clamp01(sorryRate / 0.025) +
          0.22 * clamp01(sorryWords / 90) +
          0.16 * (maxGapDays <= 14 ? 1 : 0.3)),
      result: {
        emoji: '🕊️',
        title: 'Softest Apologizers',
        tagline: 'Winning arguments was never the goal.',
        compliment: 'Your bond matters more than your ego.',
        traits: ['Apologies', 'Reconciliation', 'Understanding'],
        receipts: [
          { label: 'Sorry count', value: sorryWords.toLocaleString('en-US') },
          { label: 'Max pause', value: `${maxGapDays}d` },
          { label: 'Total texts', value: roundedTotal },
        ],
        basisLabel,
      },
    },
    // 4. Daily Ritual
    {
      id: 'daily-ritual',
      eligible: spanDays >= 30 && activeDayRatio >= 0.58 && dailyAvg >= 12,
      specificity: 6,
      score:
        100 *
        (0.5 * clamp01((activeDayRatio - 0.3) / 0.65) +
          0.28 * clamp01(dailyAvg / 85) +
          0.22 * (maxGapDays <= 5 ? 1 : maxGapDays <= 10 ? 0.6 : 0.15)),
      result: {
        emoji: '📅',
        title: 'Daily Ritual',
        tagline: 'Talking to you became part of the routine.',
        compliment: 'Consistency is your unofficial love language.',
        traits: ['Daily messages', 'Consistency', 'Regular interaction'],
        receipts: [
          { label: 'Active days', value: `${Math.round(activeDayRatio * 100)}%` },
          { label: 'Avg / day', value: `${avgDailyRounded}` },
          { label: 'Max pause', value: `${maxGapDays}d` },
        ],
        basisLabel,
      },
    },
    // 5. Always-On Hangout
    {
      id: 'always-on-hangout',
      eligible: total >= 500 && dailyAvg >= 40 && avgSessionLen >= 18,
      specificity: 7,
      score:
        100 *
        (0.4 * clamp01(dailyAvg / 140) +
          0.35 * clamp01(avgSessionLen / 55) +
          0.25 * clamp01(maxSessionLen / 220)),
      result: {
        emoji: '🎉',
        title: 'Always-On Hangout',
        tagline: 'No plans needed. Just open the chat.',
        compliment: 'You make ordinary days entertaining.',
        traits: ['Frequent chats', 'Long conversations', 'Constant presence'],
        receipts: [
          { label: 'Avg / day', value: `${avgDailyRounded}` },
          { label: 'Per session', value: `${Math.round(avgSessionLen)}` },
          { label: 'Total texts', value: roundedTotal },
        ],
        basisLabel,
      },
    },
    // 6. Seasonal Besties / Seasonal Squad (STRICT eligibility!)
    {
      id: 'seasonal-besties',
      eligible:
        spanDays >= 90 &&
        dailyAvg <= 18 &&
        longPause14d >= 2 &&
        (longPause21d >= 1 || maxGapDays >= 25),
      specificity: 7,
      score:
        100 *
        (0.4 * clamp01(longPause14d / 6) +
          0.35 * clamp01((20 - dailyAvg) / 18) +
          0.25 * clamp01(maxGapDays / 75)),
      result: {
        emoji: '🫶',
        title: isComparingGroup ? 'Seasonal Squad' : 'Seasonal Besties',
        tagline: 'Months apart, but somehow the vibe survives.',
        compliment: 'Your connection knows how to survive the silence.',
        traits: ['Long gaps', 'Comebacks', 'Intense catch-ups'],
        receipts: [
          { label: 'Max pause', value: `${maxGapDays}d` },
          { label: 'Long breaks', value: `${longPause14d}` },
          { label: 'Avg / day', value: `${avgDailyRounded}` },
        ],
        basisLabel,
      },
    },
    // 7. Comedy & Chaos Duo
    {
      id: 'comedy-chaos',
      eligible: laughWords >= 25 && (laughRate >= 0.04 || funnyTop),
      specificity: 7,
      score:
        100 *
        (0.55 * clamp01(laughRate / 0.14) +
          0.25 * (funnyTop ? 1 : 0.15) +
          0.2 * clamp01(laughWords / 350)),
      result: {
        emoji: '🤣',
        title: isComparingGroup ? 'Comedy & Chaos Crew' : 'Comedy & Chaos Duo',
        tagline: 'Normal conversations were never an option.',
        compliment: 'You two could turn absolutely anything into entertainment.',
        traits: ['Laughter', 'Banter', 'Chaotic conversations'],
        receipts: [
          { label: 'Laugh count', value: laughWords.toLocaleString('en-US') },
          { label: 'Top emoji', value: topEmoji },
          { label: 'Total texts', value: roundedTotal },
        ],
        basisLabel,
      },
    },
    // 8. Meme Headquarters
    {
      id: 'meme-hq',
      eligible: memeMediaCount + urlShareCount >= 30 && mediaRate >= 0.14,
      specificity: 8,
      score:
        100 *
        (0.6 * clamp01(mediaRate / 0.42) +
          0.22 * clamp01((memeMediaCount + urlShareCount) / 400) +
          0.18 * clamp01(laughRate / 0.08)),
      result: {
        emoji: '🎭',
        title: 'Meme Headquarters',
        tagline: 'Your friendship runs on forwarded nonsense.',
        compliment: 'You have mastered the art of making each other laugh.',
        traits: ['Media sharing', 'Memes', 'Funny exchanges'],
        receipts: [
          { label: 'Media / links', value: (memeMediaCount + urlShareCount).toLocaleString('en-US') },
          { label: 'Share rate', value: `${Math.round(mediaRate * 100)}%` },
          { label: 'Total texts', value: roundedTotal },
        ],
        basisLabel,
      },
    },
    // 9. Double-Text Legends
    {
      id: 'double-text-legends',
      eligible: doubleCount >= 30 && doubleRate >= 0.03,
      specificity: 7,
      score:
        100 *
        (0.62 * clamp01(doubleRate / 0.09) +
          0.38 * clamp01(doubleCount / 320)),
      result: {
        emoji: '💬',
        title: 'Double-Text Legends',
        tagline: "One message? That's not how we operate.",
        compliment: 'Your enthusiasm never waits for a reply.',
        traits: ['Consecutive texts', 'High enthusiasm', 'Message bursts'],
        receipts: [
          { label: 'Double texts', value: doubleCount.toLocaleString('en-US') },
          { label: 'Per 100 msgs', value: `${Math.round(doubleRate * 100)}` },
          { label: 'Avg / day', value: `${avgDailyRounded}` },
        ],
        basisLabel,
      },
    },
    // 10. {PeakMonth} Obsession
    {
      id: 'peak-obsession',
      eligible: spanDays >= 90 && peakMonthShare >= 0.28,
      specificity: 8,
      score:
        100 *
        (0.7 * clamp01((peakMonthShare - 0.16) / 0.34) +
          0.3 * clamp01(monthCounts[peakMonthIdx] / 800)),
      result: {
        emoji: '🚀',
        title: `${peakMonthName} Obsession`,
        tagline: 'Apparently, that month belonged to you two.',
        compliment: 'When something catches your attention, you go ALL IN.',
        traits: ['Peak activity', 'Monthly obsession', 'Intense interaction'],
        receipts: [
          { label: 'Peak month', value: peakMonthName.slice(0, 3) },
          { label: 'Peak share', value: `${Math.round(peakMonthShare * 100)}%` },
          { label: 'Total texts', value: roundedTotal },
        ],
        basisLabel,
      },
    },
    // 11. Emoji Poets
    {
      id: 'emoji-poets',
      eligible: emojiTotal >= 40 && emojiDensity >= 0.35 && emojiVariety >= 12,
      specificity: 8,
      score:
        100 *
        (0.55 * clamp01(emojiDensity / 1.1) +
          0.3 * clamp01(emojiVariety / 55) +
          0.15 * clamp01(emojiTotal / 600)),
      result: {
        emoji: topEmoji,
        title: 'Emoji Poets',
        tagline: 'Why type a paragraph when an emoji says it all?',
        compliment: 'Your expressions deserve their own dictionary.',
        traits: ['Emoji density', 'Emoji variety', 'Expressive messages'],
        receipts: [
          { label: 'Emojis used', value: emojiTotal.toLocaleString('en-US') },
          { label: 'Unique icons', value: `${emojiVariety}` },
          { label: 'Per message', value: emojiDensity.toFixed(1) },
        ],
        basisLabel,
      },
    },
    // 12. Mirror Energy
    {
      id: 'mirror-energy',
      eligible:
        !isComparingGroup &&
        total >= 150 &&
        msgBalance >= 0.8 &&
        lenSimilarity >= 0.72,
      specificity: 7,
      score:
        100 *
        (0.45 * clamp01((msgBalance - 0.5) / 0.5) +
          0.35 * clamp01((lenSimilarity - 0.45) / 0.55) +
          0.2 * clamp01((1 - Math.abs(maxStarterShare - 0.5) * 2) / 0.9)),
      result: {
        emoji: '⚖️',
        title: 'Mirror Energy',
        tagline: 'Same wavelength. Different keyboards.',
        compliment: "You two just naturally understand each other's energy.",
        traits: ['Matching patterns', 'Synced activity', 'Balanced effort'],
        receipts: [
          { label: 'Msg split', value: `${Math.round(youShare * 100)}/${100 - Math.round(youShare * 100)}` },
          { label: 'Length match', value: `${Math.round(lenSimilarity * 100)}%` },
          { label: 'Total texts', value: roundedTotal },
        ],
        basisLabel,
      },
    },
    // 13. Spark & Reply Duo
    {
      id: 'spark-reply',
      eligible: !isComparingGroup && sessionCount >= 18 && maxStarterShare >= 0.68,
      specificity: 7,
      score:
        100 *
        (0.65 * clamp01((maxStarterShare - 0.55) / 0.35) +
          0.35 * clamp01(sessionCount / 140)),
      result: {
        emoji: '🔥',
        title: 'Spark & Reply Duo',
        tagline: 'One starts it. The other keeps it alive.',
        compliment: 'Your conversations have a rhythm of their own.',
        traits: ['Initiation', 'Replies', 'Conversational momentum'],
        receipts: [
          { label: 'Starter lead', value: `${Math.round(maxStarterShare * 100)}%` },
          { label: 'Leader', value: starterLeader.slice(0, 10) },
          { label: 'Sessions', value: `${sessionCount}` },
        ],
        basisLabel,
      },
    },
    // 14. Timeless Classics
    {
      id: 'timeless-classics',
      eligible: spanDays >= 180 && total >= 100 && activeDayRatio >= 0.15,
      specificity: 4,
      score:
        100 *
        (0.45 * clamp01(spanDays / 730) +
          0.3 * clamp01(activeDayKeys.size / 180) +
          0.25 * clamp01((30 - Math.abs(dailyAvg - 14)) / 30)),
      result: {
        emoji: '✨',
        title: 'Timeless Classics',
        tagline: 'Different days. Same connection.',
        compliment: 'Not every bond needs constant attention to stay special.',
        traits: ['Long-term bond', 'Recurring chats', 'Endurance'],
        receipts: [
          { label: 'Span', value: `${Math.max(1, Math.round(spanDays / 30))} mo` },
          { label: 'Active days', value: `${activeDayKeys.size}` },
          { label: 'Total texts', value: roundedTotal },
        ],
        basisLabel,
      },
    },
    // 15. Voice Note Veterans
    {
      id: 'voice-note-veterans',
      eligible: audioCount >= 12 && audioRate >= 0.02,
      specificity: 10,
      score:
        100 *
        (0.68 * clamp01(audioRate / 0.12) +
          0.32 * clamp01(audioCount / 140)),
      result: {
        emoji: '🎙️',
        title: 'Voice Note Veterans',
        tagline: 'Typing was simply too much effort.',
        compliment: 'Some stories just hit better straight from the mic.',
        traits: ['Voice notes', 'Audio updates', 'Podcast energy'],
        receipts: [
          { label: 'Voice notes', value: audioCount.toLocaleString('en-US') },
          { label: 'Audio share', value: `${Math.round(audioRate * 100)}%` },
          { label: 'Total texts', value: roundedTotal },
        ],
        basisLabel,
      },
    },
    // 16. Questionable Philosophers
    {
      id: 'questionable-philosophers',
      eligible: longTextCount >= 25 && (longTextRate >= 0.12 || questionRate >= 0.18),
      specificity: 8,
      score:
        100 *
        (0.55 * clamp01(longTextRate / 0.28) +
          0.3 * clamp01(questionRate / 0.3) +
          0.15 * clamp01(avgSessionLen / 40)),
      result: {
        emoji: '🧠',
        title: 'Questionable Philosophers',
        tagline: 'From random thoughts to life theories.',
        compliment: 'Half your chat could honestly be its own late-night podcast.',
        traits: ['Long thoughts', 'Deep tangents', 'Big questions'],
        receipts: [
          { label: 'Long texts', value: longTextCount.toLocaleString('en-US') },
          { label: 'Questions', value: questionCount.toLocaleString('en-US') },
          { label: 'Total texts', value: roundedTotal },
        ],
        basisLabel,
      },
    },
    // 17. The Plot Twisters
    {
      id: 'plot-twisters',
      eligible: ymValues.length >= 4 && burstinessCV >= 0.72,
      specificity: 8,
      score:
        100 *
        (0.6 * clamp01((burstinessCV - 0.45) / 0.95) +
          0.25 * clamp01(maxSessionLen / 180) +
          0.15 * clamp01(questionRate / 0.22)),
      result: {
        emoji: '🎢',
        title: 'The Plot Twisters',
        tagline: 'Every conversation has a new storyline.',
        compliment: 'No two weeks in this chat ever looked remotely the same.',
        traits: ['Wild bursts', 'Plot twists', 'Unpredictable energy'],
        receipts: [
          { label: 'Peak session', value: `${maxSessionLen} msgs` },
          { label: 'Peak month', value: peakMonthName.slice(0, 3) },
          { label: 'Max pause', value: `${maxGapDays}d` },
        ],
        basisLabel,
      },
    },
  ];

  const eligible = candidates
    .filter((c) => c.eligible && c.score >= 24)
    .sort((a, b) => {
      // Confidence margin & tie-breaker: within 5 points, favor higher specificity
      if (Math.abs(b.score - a.score) <= 5) {
        if (b.specificity !== a.specificity) return b.specificity - a.specificity;
      }
      return b.score - a.score;
    });

  if (eligible.length > 0) {
    return eligible[0].result;
  }

  // Graceful honest fallback when no archetype meets strong evidence threshold
  return {
    emoji: '✨',
    title: 'One of a Kind',
    tagline: 'Hard to put in a box — and honestly, better that way.',
    compliment: `${roundedTotal} messages across ${yearSpanLabel}, peaking in ${peakMonthName}. Different moods, same unmistakable bond.`,
    traits: ['Authentic', 'Easy bond', 'Built to last'],
    receipts: [
      { label: 'Total texts', value: roundedTotal },
      { label: 'Peak month', value: peakMonthName.slice(0, 3) },
      { label: 'Top emoji', value: topEmoji },
    ],
    basisLabel,
  };
}
