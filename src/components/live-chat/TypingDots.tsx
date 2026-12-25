import * as m from 'motion/react-m';
import { BUBBLE_ENTER } from '@/styles/motion';

export default function TypingDots() {
  return (
    <m.div
      {...BUBBLE_ENTER}
      aria-hidden="true"
      className="flex w-fit shrink-0 gap-1 rounded-2xl rounded-bl-sm bg-line px-3.5 py-3.5"
    >
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          style={{ animationDelay: `${delay}ms` }}
          className="size-1.5 rounded-full bg-muted motion-safe:animate-typing"
        />
      ))}
    </m.div>
  );
}
