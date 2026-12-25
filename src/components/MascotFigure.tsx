import type { MotionValue } from 'motion/react';
import * as m from 'motion/react-m';
import { EASE_IN_OUT } from '@/styles/motion';

export const WAVE_DURATION_MS = 1400;

export type MascotExpression =
  'smiling' | 'waving' | 'typing' | 'confused' | 'laughing' | 'winking';

interface MascotFigureProps {
  expression: MascotExpression;
  className: string;
  gaze?: { x: MotionValue<number>; y: MotionValue<number> };
}

const smile = (
  <path
    className="stroke-canvas"
    fill="none"
    strokeWidth="4"
    strokeLinecap="round"
    d="M54 57 Q62 64 70 57"
  />
);

const openEyes = {
  left: <rect x="42" y="31" width="10" height="17" rx="5" />,
  right: <rect x="72" y="31" width="10" height="17" rx="5" />,
};

const closedEye = (d: string) => (
  <path className="stroke-canvas" fill="none" strokeWidth="5" strokeLinecap="round" d={d} />
);

const happyLeftEye = closedEye('M41 43 Q47 32 53 43');
const happyRightEye = closedEye('M71 43 Q77 32 83 43');

const mouths = {
  smiling: smile,
  winking: smile,
  laughing: <path className="fill-canvas" d="M48 54 H76 A14 14 0 0 1 48 54 Z" />,
  waving: <path className="fill-canvas" d="M52 56 H72 A10 10 0 0 1 52 56 Z" />,
  typing: <circle className="fill-canvas" cx="62" cy="60" r="4.5" />,
  confused: (
    <path
      className="stroke-canvas"
      fill="none"
      strokeWidth="4"
      strokeLinecap="round"
      d="M51 61 Q56.5 55 62 60 T73 59"
    />
  ),
};

export default function MascotFigure({ expression, className, gaze }: MascotFigureProps) {
  const isConfused = expression === 'confused';
  const isLaughing = expression === 'laughing';
  const hasClosedEye = isLaughing || expression === 'winking';

  return (
    <svg
      viewBox="0 0 128 104"
      aria-hidden="true"
      className={`block w-auto overflow-visible ${className}`}
    >
      <g className="stroke-accent" fill="none" strokeWidth="8" strokeLinecap="round">
        <path d="M20 56 L8 68" />
        {!isConfused && (
          <m.path
            d="M104 56 L118 68"
            style={{ originX: 0, originY: 0, transformBox: 'fill-box' }}
            animate={{
              rotate: expression === 'waving' ? [0, -105, -75, -105, -75, -105, 0] : 0,
            }}
            transition={{ duration: 1.3, ease: EASE_IN_OUT }}
          />
        )}
      </g>
      <path
        className="fill-accent"
        d="M38 12 H86 A22 22 0 0 1 108 34 V58 A22 22 0 0 1 86 80 H56 L38 96 V80 A22 22 0 0 1 16 58 V34 A22 22 0 0 1 38 12 Z"
      />
      <g className={isConfused ? 'motion-safe:animate-peek' : undefined}>
        <m.g className="fill-canvas" style={gaze ?? {}}>
          <g
            className={
              hasClosedEye
                ? undefined
                : 'origin-center [transform-box:fill-box] motion-safe:animate-blink'
            }
          >
            {isLaughing ? happyLeftEye : openEyes.left}
            {hasClosedEye ? happyRightEye : openEyes.right}
          </g>
        </m.g>
        {mouths[expression]}
        {isConfused && (
          <path
            className="stroke-canvas"
            fill="none"
            strokeWidth="3.5"
            strokeLinecap="round"
            d="M41 27 L53 26 M71 23 Q77 18 84 22"
          />
        )}
      </g>
      {isConfused && (
        <>
          <g className="[transform-origin:104px_54px] motion-safe:animate-scratch" fill="none">
            <path
              className="stroke-canvas"
              strokeWidth="15"
              strokeLinecap="round"
              d="M119.6 34.4 Q120 22.4 98 13"
            />
            <path
              className="stroke-accent"
              strokeWidth="8"
              strokeLinecap="round"
              d="M104 56 Q138 30 98 13"
            />
            <circle className="fill-accent stroke-canvas" cx="98" cy="13" r="7" strokeWidth="3" />
          </g>
          <g transform="rotate(12 62 -12)">
            <path
              className="stroke-accent"
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              d="M55 -20 C55 -30 70 -30 70 -20 C70 -14 62 -15 62 -9"
            />
            <circle className="fill-accent" cx="62" cy="0" r="3.2" />
          </g>
        </>
      )}
    </svg>
  );
}
