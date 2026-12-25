import type { MotionValue } from 'motion/react';
import * as m from 'motion/react-m';
import { EASE_IN_OUT } from '@/styles/motion';

export const WAVE_DURATION_MS = 1400;

export type MascotExpression = 'smiling' | 'waving' | 'typing';

interface MascotFigureProps {
  expression: MascotExpression;
  className: string;
  gaze?: { x: MotionValue<number>; y: MotionValue<number> };
}

const mouths = {
  smiling: (
    <path
      className="stroke-canvas"
      fill="none"
      strokeWidth="4"
      strokeLinecap="round"
      d="M54 57 Q62 64 70 57"
    />
  ),
  waving: <path className="fill-canvas" d="M52 56 H72 A10 10 0 0 1 52 56 Z" />,
  typing: <circle className="fill-canvas" cx="62" cy="60" r="4.5" />,
};

export default function MascotFigure({ expression, className, gaze }: MascotFigureProps) {
  return (
    <svg
      viewBox="0 0 128 104"
      aria-hidden="true"
      className={`block w-auto overflow-visible ${className}`}
    >
      <g className="stroke-accent" fill="none" strokeWidth="8" strokeLinecap="round">
        <path d="M20 56 L8 68" />
        <m.path
          d="M104 56 L118 68"
          style={{ originX: 0, originY: 0, transformBox: 'fill-box' }}
          animate={{
            rotate: expression === 'waving' ? [0, -105, -75, -105, -75, -105, 0] : 0,
          }}
          transition={{ duration: 1.3, ease: EASE_IN_OUT }}
        />
      </g>
      <path
        className="fill-accent"
        d="M38 12 H86 A22 22 0 0 1 108 34 V58 A22 22 0 0 1 86 80 H56 L38 96 V80 A22 22 0 0 1 16 58 V34 A22 22 0 0 1 38 12 Z"
      />
      <m.g className="fill-canvas" style={gaze ?? {}}>
        <g className="origin-center [transform-box:fill-box] motion-safe:animate-blink">
          <rect x="42" y="31" width="10" height="17" rx="5" />
          <rect x="72" y="31" width="10" height="17" rx="5" />
        </g>
      </m.g>
      {mouths[expression]}
    </svg>
  );
}
