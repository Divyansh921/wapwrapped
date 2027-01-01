import type { CSSProperties } from 'react';

interface BlobProps {
  className?: string;
  color: string;
  color2?: string;
  opacity?: number;
  variant?: 1 | 2 | 3 | 4;
  id: string;
}

const BLOB_PATHS: Record<1 | 2 | 3 | 4, string> = {
  1: 'M43.7,-64.2C56.8,-56.3,67.6,-43.7,73.1,-29.2C78.7,-14.7,78.9,1.7,73.5,16.1C68,30.5,56.8,43,43.8,53.3C30.8,63.6,15.4,71.8,-0.8,72.9C-17,74,-34,68,-47.5,57.4C-61,46.8,-71,31.7,-74.7,15C-78.4,-1.7,-75.9,-19.8,-66.8,-34.2C-57.8,-48.6,-42.2,-59.3,-27,-66.3C-11.8,-73.3,3,-76.6,17.2,-74C31.4,-71.3,30.6,-72.1,43.7,-64.2Z',
  2: 'M39.5,-57.5C51.6,-49.8,62.3,-39.5,69.5,-26.6C76.7,-13.8,80.4,1.6,76.7,15.8C73.1,30,62.1,42.9,49.4,53.8C36.6,64.7,22.2,73.6,6.1,75.5C-10,77.3,-27.7,72.1,-42.5,62.2C-57.3,52.4,-69.2,37.8,-74.4,21.2C-79.5,4.6,-77.9,-14.1,-69.2,-28.9C-60.5,-43.7,-44.7,-54.7,-29.5,-61.3C-14.3,-67.8,0.2,-70,13.5,-68.5C26.8,-67,27.5,-65.2,39.5,-57.5Z',
  3: 'M46.6,-66.9C58.8,-57.1,66.2,-41.5,71.2,-25.4C76.3,-9.3,79,7.4,74.2,22.2C69.4,37.1,57.1,50.1,42.9,59.7C28.8,69.3,12.8,75.6,-3.2,74.9C-19.3,74.3,-35.3,66.8,-49.4,56.1C-63.5,45.5,-75.6,31.7,-79,15.6C-82.3,-0.6,-76.8,-19.1,-66.2,-33.7C-55.5,-48.2,-39.6,-58.8,-24,-66.7C-8.5,-74.5,6.8,-79.6,21.3,-77.5C35.8,-75.3,34.4,-76.7,46.6,-66.9Z',
  4: 'M32.4,-48.6C44.8,-41.8,59.6,-36.2,67.3,-25.5C75,-14.9,75.5,0.8,70.7,14.8C65.9,28.8,55.7,41.1,43.7,51.2C31.7,61.3,17.8,69.2,2.4,71.6C-13,74.1,-29.9,71.1,-43.4,62C-57,52.8,-67.2,37.4,-71.3,20.9C-75.4,4.3,-73.4,-13.4,-64.7,-26.8C-55.9,-40.3,-40.4,-49.5,-26.1,-55.4C-11.8,-61.3,1.3,-63.9,13.5,-61.1C25.8,-58.2,20.1,-55.4,32.4,-48.6Z',
};

export function LiquidBlob({
  className = '',
  color,
  color2,
  opacity = 0.72,
  variant = 1,
  id,
}: BlobProps) {
  const gradId = `blob-grad-${id}`;
  return (
    <svg
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
    >
      {color2 && (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor={color2} />
          </linearGradient>
        </defs>
      )}
      <path d={BLOB_PATHS[variant]} fill={color2 ? `url(#${gradId})` : color} />
    </svg>
  );
}

interface FloatingBubbleSpec {
  left: string;
  bottom: string;
  size: number;
  delay: string;
  duration: string;
  drift: string;
  color: string;
  isChat?: boolean;
}

const DEFAULT_BUBBLES: FloatingBubbleSpec[] = [
  { left: '8%', bottom: '8%', size: 18, delay: '0s', duration: '7s', drift: '18px', color: 'rgba(255,255,255,0.34)' },
  { left: '22%', bottom: '18%', size: 11, delay: '1.6s', duration: '6.2s', drift: '-14px', color: 'rgba(244,92,184,0.45)' },
  { left: '78%', bottom: '12%', size: 22, delay: '0.8s', duration: '8.2s', drift: '-20px', color: 'rgba(53,214,208,0.34)' },
  { left: '88%', bottom: '28%', size: 14, delay: '2.4s', duration: '6.8s', drift: '12px', color: 'rgba(245,216,91,0.42)' },
  { left: '54%', bottom: '6%', size: 16, delay: '3.1s', duration: '7.6s', drift: '10px', color: 'rgba(255,138,69,0.36)' },
  { left: '14%', bottom: '40%', size: 10, delay: '4.2s', duration: '7.2s', drift: '16px', color: 'rgba(255,255,255,0.28)' },
  { left: '70%', bottom: '36%', size: 12, delay: '2.0s', duration: '6.6s', drift: '-12px', color: 'rgba(168,230,106,0.35)' },
];

export function RisingBubbles({
  bubbles = DEFAULT_BUBBLES,
}: {
  bubbles?: FloatingBubbleSpec[];
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="absolute rounded-full border border-white/25 backdrop-blur-[2px]"
          style={
            {
              left: b.left,
              bottom: b.bottom,
              width: b.size,
              height: b.size,
              background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.65), ${b.color})`,
              boxShadow: `0 0 18px ${b.color}`,
              animation: `ww-rise-bubble ${b.duration} ease-in-out ${b.delay} infinite`,
              '--bubble-drift': b.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

const STARS = [
  { left: '12%', top: '14%', size: 3, delay: '0s' },
  { left: '24%', top: '26%', size: 2, delay: '0.8s' },
  { left: '38%', top: '10%', size: 2.5, delay: '1.5s' },
  { left: '62%', top: '13%', size: 3, delay: '0.4s' },
  { left: '78%', top: '22%', size: 2.5, delay: '2.1s' },
  { left: '88%', top: '16%', size: 2, delay: '1.1s' },
  { left: '16%', top: '38%', size: 2, delay: '1.9s' },
  { left: '82%', top: '34%', size: 3.5, delay: '0.7s' },
  { left: '52%', top: '24%', size: 2, delay: '2.5s' },
  { left: '31%', top: '42%', size: 2, delay: '1.3s' },
  { left: '71%', top: '44%', size: 2, delay: '0.2s' },
  { left: '9%', top: '56%', size: 2.5, delay: '2.0s' },
  { left: '91%', top: '48%', size: 2, delay: '1.6s' },
  { left: '44%', top: '32%', size: 1.5, delay: '2.8s' },
];

export function Starfield({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {STARS.map((s, i) => (
        <span
          key={i}
          className="anim-twinkle absolute rounded-full bg-white"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            boxShadow: '0 0 8px rgba(255,255,255,0.85)',
          }}
        />
      ))}
    </div>
  );
}

export function FloatingChatIcon({
  className = '',
  fill = 'rgba(255,255,255,0.18)',
  stroke = 'rgba(255,255,255,0.35)',
  dots = true,
}: {
  className?: string;
  fill?: string;
  stroke?: string;
  dots?: boolean;
}) {
  return (
    <svg viewBox="0 0 64 52" fill="none" aria-hidden="true" className={className}>
      <path
        d="M14 6h36c6.627 0 12 5.373 12 12v14c0 6.627-5.373 12-12 12H24l-11 6.5c-1.4.8-3-.2-3-1.8V42.5C5.2 40.3 2 36.4 2 32V18C2 11.373 7.373 6 14 6Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.5"
      />
      {dots && (
        <>
          <circle cx="21" cy="25" r="3" fill="rgba(255,255,255,0.85)" />
          <circle cx="32" cy="25" r="3" fill="rgba(255,255,255,0.85)" />
          <circle cx="43" cy="25" r="3" fill="rgba(255,255,255,0.85)" />
        </>
      )}
    </svg>
  );
}
