import { useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { type RefObject, useEffect, useRef, useState } from 'react';
import MascotFigure, { WAVE_DURATION_MS } from '../MascotFigure';

const GAZE_RANGE = { x: 6, y: 4 };
const GAZE_SPRING = { stiffness: 220, damping: 24 };
const GAZE_FALLOFF = 240;
const FOCUSED_GAZE_FALLOFF = 40;

interface AgentMascotProps {
  isTyping: boolean;
  focusRef: RefObject<HTMLElement | null> | null;
}

const getCenter = (element: HTMLElement) => {
  const { left, top, width, height } = element.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
};

export default function AgentMascot({ isTyping, focusRef }: AgentMascotProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isVisible = useInView(buttonRef);
  const [isWaving, setIsWaving] = useState(false);
  const gazeX = useMotionValue(0);
  const gazeY = useMotionValue(0);
  const eyesX = useSpring(gazeX, GAZE_SPRING);
  const eyesY = useSpring(gazeY, GAZE_SPRING);

  useEffect(() => {
    if (prefersReducedMotion || !isVisible) return;

    const lookAt = (x: number, y: number, falloff: number) => {
      if (!buttonRef.current) return;
      const center = getCenter(buttonRef.current);
      const distance = Math.hypot(x - center.x, y - center.y) + falloff;
      gazeX.set(((x - center.x) / distance) * GAZE_RANGE.x);
      gazeY.set(((y - center.y) / distance) * GAZE_RANGE.y);
    };

    if (focusRef?.current) {
      const { x, y } = getCenter(focusRef.current);
      lookAt(x, y, FOCUSED_GAZE_FALLOFF);
      return;
    }

    const followPointer = ({ clientX, clientY }: PointerEvent) =>
      lookAt(clientX, clientY, GAZE_FALLOFF);
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    window.addEventListener('pointermove', followPointer, options);
    window.addEventListener('pointerdown', followPointer, options);

    return () => controller.abort();
  }, [focusRef, gazeX, gazeY, isVisible, prefersReducedMotion]);

  useEffect(() => {
    if (!isWaving) return;

    const timeout = setTimeout(() => setIsWaving(false), WAVE_DURATION_MS);
    return () => clearTimeout(timeout);
  }, [isWaving]);

  const restingExpression = isWaving ? 'waving' : 'smiling';

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsWaving(true)}
        className="touch-target block cursor-pointer touch-manipulation rounded-lg transition-[scale] duration-150 ease-out active:scale-97"
      >
        <span className="sr-only">Say hi to the mascot</span>
        <MascotFigure
          expression={isTyping ? 'typing' : restingExpression}
          gaze={{ x: eyesX, y: eyesY }}
          className="h-10"
        />
      </button>
      <span role="status" className="sr-only">
        {isWaving && 'The mascot waves back.'}
      </span>
    </>
  );
}
