import { domAnimation, LazyMotion, MotionConfig, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import MascotFigure, { WAVE_DURATION_MS } from './MascotFigure';

export default function ContactMascot() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'all' });
  const [hasWaved, setHasWaved] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    const timeout = setTimeout(() => setHasWaved(true), WAVE_DURATION_MS);
    return () => clearTimeout(timeout);
  }, [isInView]);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div ref={ref} className="w-fit">
          <MascotFigure
            expression={isInView && !hasWaved ? 'waving' : 'smiling'}
            className="h-20"
          />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
