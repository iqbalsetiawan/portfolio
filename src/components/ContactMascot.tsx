import { domAnimation, LazyMotion, MotionConfig, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import MascotFigure, { WAVE_DURATION_MS } from './MascotFigure';

const REACTIONS = [
  { expression: 'laughing', className: 'motion-safe:animate-giggle', status: 'laughs' },
  { expression: 'winking', className: 'motion-safe:-rotate-8', status: 'winks' },
  { expression: 'waving', className: '', status: 'waves back' },
] as const;

export default function ContactMascot() {
  const ref = useRef<HTMLButtonElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'all' });
  const [hasWaved, setHasWaved] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [isReacting, setIsReacting] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    const timeout = setTimeout(() => setHasWaved(true), WAVE_DURATION_MS);
    return () => clearTimeout(timeout);
  }, [isInView]);

  useEffect(() => {
    if (!isReacting) return;

    const timeout = setTimeout(() => setIsReacting(false), WAVE_DURATION_MS);
    return () => clearTimeout(timeout);
  }, [isReacting, tapCount]);

  const reaction = isReacting ? REACTIONS[(tapCount - 1) % REACTIONS.length] : undefined;
  const restingExpression = isInView && !hasWaved ? 'waving' : 'smiling';

  const react = () => {
    setTapCount((count) => count + 1);
    setIsReacting(true);
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <button
          ref={ref}
          type="button"
          onClick={react}
          className="block w-fit cursor-pointer touch-manipulation rounded-lg transition-[scale] duration-150 ease-out active:scale-97"
        >
          <span className="sr-only">Say hi to the mascot</span>
          <MascotFigure
            expression={reaction?.expression ?? restingExpression}
            className={`h-20 transition-[rotate] duration-200 ease-out ${reaction?.className ?? ''}`}
          />
        </button>
        <span role="status" className="sr-only">
          {reaction && `The mascot ${reaction.status}.`}
        </span>
      </MotionConfig>
    </LazyMotion>
  );
}
