import JSZip from 'jszip';

export type MediaKind =
  | 'sticker'
  | 'video'
  | 'image'
  | 'audio'
  | 'gif'
  | 'document'
  | 'other';

export interface ParsedMessage {
  timestamp: number; // ms since epoch (local)
  date: Date;
  year: number;
  month: number; // 0-11
  hour: number; // 0-23
  minute: number; // 0-59
  sender: string;
  text: string;
  isMedia: boolean;
  mediaKind?: MediaKind;
}

export interface ParsedParticipant {
  name: string;
  count: number;
}

export interface ParsedChat {
  fileName: string;
  messages: ParsedMessage[];
  participants: ParsedParticipant[];
  years: number[];
  firstDate: Date;
  lastDate: Date;
  isGroup: boolean;
}

// Clean invisible directional markers & narrow spaces emitted by iOS/Android WhatsApp
function sanitizeLine(raw: string): string {
  return raw
    .replace(/[\u200e\u200f\u202a-\u202e\ufeff]/g, '')
    .replace(/\u202f|\u00a0/g, ' ')
    .replace(/\r$/, '');
}

const SYSTEM_PATTERNS = [
  /messages and calls are end-to-end encrypted/i,
  /created group /i,
  /changed the subject/i,
  /changed this group/i,
  /changed the group/i,
  /added .+$/i,
  /removed .+$/i,
  /\bleft$/i,
  /joined using this group/i,
  /security code changed/i,
  /disappearing messages/i,
  /pinned a message/i,
  /waiting for this message/i,
  /you started a video call/i,
  /you started a call/i,
  /missed voice call/i,
  /missed video call/i,
];

const MEDIA_PATTERNS = [
  /^<?\s*(?:media|image|photo|video|audio|voice(?:\s+message|\s+note)?|sticker|gif|document|doc|contact(?:\s+card)?|poll|album|call|location)\s+omitted\s*>?$/i,
  /^<attached:\s*.+>$/i,
  /\(file attached\)$/i,
  /^(?:img|vid|stk|ptt|aud|doc|gif)-\d{6,}-wa\d+/i,
  /^you sent a (?:sticker|photo|video|gif|voice message|document|contact|poll)$/i,
  /^sent a (?:sticker|photo|video|gif|voice message|document|contact|poll)$/i,
  /^location:\s*https?:\/\//i,
  /^live location shared$/i,
  /^null$/i,
];

function stripInvisible(rawText: string): string {
  return rawText
    .replace(/[\u200e\u200f\u202a-\u202e\ufeff]/g, '')
    .replace(/\u202f|\u00a0/g, ' ')
    .replace(/\s*<This message was edited>\s*$/i, '')
    .trim();
}

export function isMediaPlaceholder(rawText: string): boolean {
  const cleaned = stripInvisible(rawText);
  if (!cleaned) return true;
  const lines = cleaned.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return true;
  if (MEDIA_PATTERNS.some((re) => re.test(cleaned))) return true;
  if (lines.every((l) => MEDIA_PATTERNS.some((re) => re.test(l)))) return true;
  return lines.length === 1 && /^<\s*[a-z\s]{2,28}\s+omitted\s*>$/i.test(lines[0]);
}

export function detectMediaKind(rawText: string): MediaKind {
  const t = stripInvisible(rawText).toLowerCase();
  if (/sticker|stk-/.test(t)) return 'sticker';
  if (/audio|voice|ptt-|aud-/.test(t)) return 'audio';
  if (/video|vid-/.test(t)) return 'video';
  if (/gif/.test(t)) return 'gif';
  if (/image|photo|img-/.test(t)) return 'image';
  if (/document|doc-|\.pdf/.test(t)) return 'document';
  return 'other';
}

const DELETED_PATTERNS = [
  /^you deleted this message$/i,
  /^this message was deleted$/i,
];

// Matches Android ("14/03/23, 9:41 pm - Name: text") and iOS ("[14/03/23, 9:41:22 PM] Name: text")
const LINE_REGEX =
  /^\[?(\d{1,4})[\/\-.](\d{1,2})[\/\-.](\d{1,4})[,]?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\s*([ap]\.?m\.?))?\]?(?:\s*-\s*|\s+)(.*)$/i;

function normalizeYear(raw: number): number {
  if (raw >= 100) return raw;
  return raw >= 70 ? 1900 + raw : 2000 + raw;
}

function detectDateOrder(lines: string[]): 'DMY' | 'MDY' | 'YMD' {
  let dmyScore = 0;
  let mdyScore = 0;
  let ymdScore = 0;

  const sampleLimit = Math.min(lines.length, 4000);
  for (let i = 0; i < sampleLimit; i++) {
    const m = LINE_REGEX.exec(sanitizeLine(lines[i]));
    if (!m) continue;
    const a = Number(m[1]);
    const b = Number(m[2]);
    const c = Number(m[3]);
    if (a > 1000) {
      ymdScore += 3;
      continue;
    }
    if (a > 12 && b <= 12) dmyScore += 1;
    else if (b > 12 && a <= 12) mdyScore += 1;
    if (c > 1000 && a <= 12 && b <= 12) {
      // neutral
    }
  }

  if (ymdScore > 2) return 'YMD';
  if (mdyScore > dmyScore) return 'MDY';
  return 'DMY'; // Standard for India & most global WhatsApp exports
}

function buildDate(
  p1: number,
  p2: number,
  p3: number,
  hourRaw: number,
  minute: number,
  second: number,
  meridiem: string | undefined,
  order: 'DMY' | 'MDY' | 'YMD'
): Date | null {
  let year: number;
  let month: number;
  let day: number;

  if (order === 'YMD') {
    year = normalizeYear(p1);
    month = p2;
    day = p3;
  } else if (order === 'MDY') {
    month = p1;
    day = p2;
    year = normalizeYear(p3);
  } else {
    day = p1;
    month = p2;
    year = normalizeYear(p3);
  }

  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 2008 || year > 2035) {
    return null;
  }

  let hour = hourRaw;
  if (meridiem) {
    const norm = meridiem.replace(/\./g, '').toLowerCase();
    if (norm === 'pm' && hour < 12) hour += 12;
    if (norm === 'am' && hour === 12) hour = 0;
  }
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;

  const d = new Date(year, month - 1, day, hour, minute, second, 0);
  if (Number.isNaN(d.getTime())) return null;
  return d;
}

export function parseWhatsAppText(rawText: string, fileName = 'chat.txt'): ParsedChat {
  const lines = rawText.split(/\r?\n/);
  const order = detectDateOrder(lines);
  const messages: ParsedMessage[] = [];
  const senderCounts = new Map<string, number>();

  for (let i = 0; i < lines.length; i++) {
    const line = sanitizeLine(lines[i]);
    if (!line.trim()) continue;

    const match = LINE_REGEX.exec(line);
    if (match) {
      const date = buildDate(
        Number(match[1]),
        Number(match[2]),
        Number(match[3]),
        Number(match[4]),
        Number(match[5]),
        match[6] ? Number(match[6]) : 0,
        match[7],
        order
      );
      const body = match[8] ?? '';

      if (date) {
        const colonIdx = body.indexOf(': ');
        if (colonIdx === -1) {
          // System message without sender (skip)
          continue;
        }
        const sender = body.slice(0, colonIdx).trim();
        const text = body.slice(colonIdx + 2).trim();

        if (!sender || sender.length > 60) continue;
        if (SYSTEM_PATTERNS.some((re) => re.test(body))) continue;
        if (DELETED_PATTERNS.some((re) => re.test(text))) continue;
        if (text === '' || text.startsWith('‎')) continue;

        const cleanText = stripInvisible(text);
        const isMedia = isMediaPlaceholder(cleanText);
        const msg: ParsedMessage = {
          timestamp: date.getTime(),
          date,
          year: date.getFullYear(),
          month: date.getMonth(),
          hour: date.getHours(),
          minute: date.getMinutes(),
          sender,
          text: cleanText,
          isMedia,
          mediaKind: isMedia ? detectMediaKind(cleanText) : undefined,
        };
        messages.push(msg);
        senderCounts.set(sender, (senderCounts.get(sender) ?? 0) + 1);
        continue;
      }
    }

    // Multi-line continuation of previous message
    if (messages.length > 0 && !messages[messages.length - 1].isMedia) {
      messages[messages.length - 1].text += `\n${line}`;
    }
  }

  if (messages.length === 0) {
    throw new Error(
      'No WhatsApp messages found. Export a chat as .txt or .zip ("Without Media") and try again.'
    );
  }

  messages.sort((a, b) => a.timestamp - b.timestamp);

  const participants = Array.from(senderCounts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const years = Array.from(new Set(messages.map((m) => m.year))).sort((a, b) => b - a);

  return {
    fileName,
    messages,
    participants,
    years,
    firstDate: messages[0].date,
    lastDate: messages[messages.length - 1].date,
    isGroup: participants.length > 2,
  };
}

export async function parseWhatsAppFile(file: File): Promise<ParsedChat> {
  const lowerName = file.name.toLowerCase();

  if (lowerName.endsWith('.zip')) {
    const buffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(buffer);
    const txtEntries = Object.values(zip.files).filter(
      (entry) => !entry.dir && entry.name.toLowerCase().endsWith('.txt')
    );

    if (txtEntries.length === 0) {
      throw new Error('This .zip file does not contain a WhatsApp chat .txt export.');
    }

    // Prefer _chat.txt (iOS default), otherwise pick the largest text file
    txtEntries.sort((a, b) => {
      const aChat = a.name.toLowerCase().endsWith('_chat.txt') ? 1 : 0;
      const bChat = b.name.toLowerCase().endsWith('_chat.txt') ? 1 : 0;
      if (aChat !== bChat) return bChat - aChat;
      return b.name.length - a.name.length;
    });

    const contents = await txtEntries[0].async('string');
    return parseWhatsAppText(contents, txtEntries[0].name);
  }

  if (lowerName.endsWith('.txt')) {
    const text = await file.text();
    return parseWhatsAppText(text, file.name);
  }

  throw new Error('Please upload an exported WhatsApp .txt or .zip file.');
}
