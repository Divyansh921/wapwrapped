import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface CountUpProps {
  value: number;
  duration?: number;
  delay?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  formatLocale?: boolean;
}

export function CountUp({
  value,
  duration = 1300,
  delay = 180,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
  formatLocale = true,
}: CountUpProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;
    const timeoutId = window.setTimeout(() => {
      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        // Smooth easeOutExpo curve for snappy dramatic landing
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        setDisplayValue(value * eased);
        if (t < 1) {
          frameId = requestAnimationFrame(tick);
        }
      };
      frameId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(frameId);
    };
  }, [value, duration, delay, prefersReducedMotion]);

  const rounded =
    decimals > 0 ? Number(displayValue.toFixed(decimals)) : Math.round(displayValue);

  const formatted = formatLocale
    ? rounded.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : String(rounded);

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
