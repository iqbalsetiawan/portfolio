import * as m from 'motion/react-m';
import type { ReactNode } from 'react';
import { BUBBLE_ENTER } from '@/styles/motion';

interface MessageBubbleProps {
  isOwn: boolean;
  children: ReactNode;
}

export default function MessageBubble({ isOwn, children }: MessageBubbleProps) {
  return (
    <m.div
      {...BUBBLE_ENTER}
      className={`max-w-[85%] rounded-2xl px-3.5 py-2 wrap-anywhere ${
        isOwn
          ? 'self-end rounded-br-sm bg-accent text-canvas'
          : 'self-start rounded-bl-sm bg-line text-ink'
      }`}
    >
      {children}
    </m.div>
  );
}
