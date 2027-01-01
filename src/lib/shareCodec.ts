import type { WrappedData } from './wrappedStats';

const HASH_PREFIX = '#w=';

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(b64url: string): Uint8Array {
  const padded = b64url
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .padEnd(b64url.length + ((4 - (b64url.length % 4)) % 4), '=');
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function deflateBytes(input: Uint8Array): Promise<Uint8Array | null> {
  if (typeof CompressionStream === 'undefined') return null;
  const cs = new CompressionStream('deflate-raw');
  const writer = cs.writable.getWriter();
  const copy = new Uint8Array(input);
  await writer.write(copy);
  await writer.close();
  const compressed = await new Response(cs.readable).arrayBuffer();
  return new Uint8Array(compressed);
}

async function inflateBytes(input: Uint8Array): Promise<Uint8Array | null> {
  if (typeof DecompressionStream === 'undefined') return null;
  const ds = new DecompressionStream('deflate-raw');
  const writer = ds.writable.getWriter();
  const copy = new Uint8Array(input);
  await writer.write(copy);
  await writer.close();
  const decompressed = await new Response(ds.readable).arrayBuffer();
  return new Uint8Array(decompressed);
}

export function sanitizeForShare(
  data: WrappedData,
  includeQuotes: boolean
): WrappedData {
  if (includeQuotes) {
    return { ...data, source: 'shared' };
  }
  return {
    ...data,
    source: 'shared',
    firstConversation: {
      ...data.firstConversation,
      messages: [
        {
          id: 1,
          sender: 'them',
          senderLabel: data.names.them,
          text: 'Shared privately without quote text',
          time: data.firstConversation.timeLabel,
        },
        {
          id: 2,
          sender: 'you',
          senderLabel: data.names.you,
          text: 'Every stat & chart is still right here',
          time: data.firstConversation.timeLabel,
        },
      ],
    },
    silence: {
      ...data.silence,
      pauseText: null,
      comebackText: null,
    },
  };
}

/**
 * Encodes the finished Wrapped summary into a URL hash fragment (#w=...).
 * Hash fragments are NEVER transmitted to any HTTP server (RFC 3986),
 * so sharing stays 100% serverless and offline-compatible.
 */
export async function encodeWrappedShareUrl(
  data: WrappedData,
  includeQuotes: boolean
): Promise<string> {
  const payload = sanitizeForShare(data, includeQuotes);
  const json = JSON.stringify(payload);
  const utf8 = new TextEncoder().encode(json);

  let token: string;
  try {
    const compressed = await deflateBytes(utf8);
    if (compressed && compressed.length < utf8.length) {
      token = `z1.${bytesToBase64Url(compressed)}`;
    } else {
      token = `u1.${bytesToBase64Url(utf8)}`;
    }
  } catch {
    token = `u1.${bytesToBase64Url(utf8)}`;
  }

  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}${HASH_PREFIX}${token}`;
}

export async function decodeWrappedFromHash(hash: string): Promise<WrappedData | null> {
  if (!hash || !hash.startsWith(HASH_PREFIX)) return null;
  const token = hash.slice(HASH_PREFIX.length).trim();
  if (!token) return null;

  try {
    let rawBytes: Uint8Array | null = null;
    if (token.startsWith('z1.')) {
      const compressed = base64UrlToBytes(token.slice(3));
      rawBytes = await inflateBytes(compressed);
    } else if (token.startsWith('u1.')) {
      rawBytes = base64UrlToBytes(token.slice(3));
    } else {
      return null;
    }

    if (!rawBytes) return null;
    const json = new TextDecoder().decode(rawBytes);
    const parsed = JSON.parse(json) as Partial<WrappedData>;

    // Minimal schema sanity check so broken/edited links never crash the viewer
    if (
      !parsed ||
      !parsed.names ||
      !parsed.total ||
      !parsed.hourly ||
      !parsed.monthly ||
      !parsed.emojis ||
      !parsed.longestNightTalk ||
      !parsed.archetype
    ) {
      return null;
    }

    return { ...(parsed as WrappedData), source: 'shared' };
  } catch {
    return null;
  }
}
