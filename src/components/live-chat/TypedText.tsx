import { useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

const TICK_MS = 40;

interface TypedTextProps {
  text: string;
  durationMs: number;
}

export default function TypedText({ text, durationMs }: TypedTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [length, setLength] = useState(0);

  useEffect(() => {
    const step = Math.ceil((text.length * TICK_MS) / durationMs);
    const interval = setInterval(() => setLength((current) => current + step), TICK_MS);
    return () => clearInterval(interval);
  }, [text, durationMs]);

  return prefersReducedMotion ? text : text.slice(0, length);
}
