import type { RefObject } from 'react';
import MessageBubble from './MessageBubble';
import PanelHeader from './PanelHeader';
import TypedText from './TypedText';
import TypingDots from './TypingDots';
import { type ChatMessage, REPLY_TYPING_MS } from './useLiveChat';

interface AgentPanelProps {
  messages: ChatMessage[];
  visitorDraft: string;
  replyInProgress: string | null;
  composerRef: RefObject<HTMLDivElement | null>;
}

export default function AgentPanel({
  messages,
  visitorDraft,
  replyInProgress,
  composerRef,
}: AgentPanelProps) {
  return (
    <div
      aria-hidden="true"
      className="flex h-60 flex-col rounded-2xl border border-line bg-surface sm:h-112"
    >
      <PanelHeader
        title="Agent"
        status={visitorDraft ? 'Visitor is typing' : 'Visitor online'}
        hasAvatar
        isOnline
      />

      <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_1.5rem)] p-4 text-sm">
        {messages.map(({ id, sender, text }) => (
          <MessageBubble key={id} isOwn={sender === 'agent'}>
            {text}
          </MessageBubble>
        ))}
        {visitorDraft && <TypingDots />}
      </div>

      <div
        ref={composerRef}
        className="flex h-16 shrink-0 flex-col justify-center border-t border-line px-4 text-sm leading-6"
      >
        <div className="flex h-12 flex-col justify-end overflow-hidden">
          {replyInProgress ? (
            <p className="my-auto text-ink">
              <TypedText text={replyInProgress} durationMs={REPLY_TYPING_MS} />
            </p>
          ) : (
            <p className="my-auto">Waiting for a message</p>
          )}
        </div>
      </div>
    </div>
  );
}
