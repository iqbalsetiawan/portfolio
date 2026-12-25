import { type RefObject, type SubmitEvent, useEffect, useRef } from 'react';
import { chatDemo } from '@/data/chat';
import MessageBubble from './MessageBubble';
import PanelHeader from './PanelHeader';
import TypingDots from './TypingDots';
import type { ChatMessage } from './useLiveChat';

interface VisitorPanelProps {
  messages: ChatMessage[];
  draft: string;
  suggestions: string[];
  isAgentTyping: boolean;
  isLastQuestionRead: boolean;
  composerRef: RefObject<HTMLFormElement | null>;
  onDraftChange: (draft: string) => void;
  onSend: (text: string) => void;
}

export default function VisitorPanel({
  messages,
  draft,
  suggestions,
  isAgentTyping,
  isLastQuestionRead,
  composerRef,
  onDraftChange,
  onSend,
}: VisitorPanelProps) {
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastQuestionIndex = messages.findLastIndex(({ sender }) => sender === 'visitor');

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, isAgentTyping]);

  const [nextQuestion = ''] = suggestions;

  const ask = (question: string) => {
    onSend(question);
    onDraftChange('');
  };

  const typeQuestion = (value: string) => {
    onDraftChange(nextQuestion.slice(0, Math.min(value.length, draft.length + 1)));
  };

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft) return;
    ask(nextQuestion);
    inputRef.current?.focus();
  };

  return (
    <div className="flex h-88 flex-col rounded-2xl border border-line bg-surface sm:h-112">
      <PanelHeader title="Visitor" status="You" />

      <div
        ref={logRef}
        tabIndex={0}
        role="log"
        aria-label="Conversation"
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4 text-sm *:first:mt-auto"
      >
        {messages.map(({ id, sender, text, link }, index) => (
          <div key={id} className="flex flex-col">
            <MessageBubble isOwn={sender === 'visitor'}>
              <span className="sr-only">{sender === 'visitor' ? 'You: ' : 'Agent: '}</span>
              {text}
              {link && (
                <a
                  href={link.href}
                  className="touch-target mt-2 block w-fit link hover:text-ink hover:decoration-accent active:text-ink"
                >
                  {link.label}
                </a>
              )}
            </MessageBubble>
            {index === lastQuestionIndex && (
              <span aria-hidden="true" className="mt-1 self-end text-xs">
                {isLastQuestionRead ? 'Read' : 'Sent'}
              </span>
            )}
          </div>
        ))}
        {isAgentTyping && <TypingDots />}
      </div>

      <div
        role="group"
        aria-label="Suggested questions"
        className="flex shrink-0 gap-2 overflow-x-auto overscroll-x-contain [mask-image:linear-gradient(to_right,transparent,black_1rem,black_calc(100%-1rem),transparent)] px-4 pt-1 pb-3 sm:flex-col sm:items-start sm:overflow-visible sm:[mask-image:none]"
      >
        {suggestions.map((question, index) => (
          <button
            key={index}
            type="button"
            onClick={() => ask(question)}
            className="touch-target shrink-0 cursor-pointer touch-manipulation rounded-full border border-line px-3 py-1.5 text-sm text-ink transition-[border-color,scale] duration-150 ease-out hover:border-accent focus-visible:-outline-offset-2 active:scale-97"
          >
            {question}
          </button>
        ))}
      </div>

      <form
        ref={composerRef}
        onSubmit={submit}
        className="flex h-16 shrink-0 items-center gap-2 border-t border-line px-2"
      >
        <input
          ref={inputRef}
          type="text"
          name="message"
          enterKeyHint="send"
          aria-label="Message"
          aria-describedby="chat-input-hint"
          placeholder="Type a message"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          value={draft}
          onChange={(event) => typeQuestion(event.target.value)}
          className="h-11 min-w-0 flex-1 rounded-lg bg-transparent px-2 text-sm text-ink placeholder:text-muted focus-visible:-outline-offset-2 pointer-coarse:text-base"
        />
        <span id="chat-input-hint" className="sr-only">
          {chatDemo.inputHint}
        </span>
        <button
          type="submit"
          aria-label="Send"
          aria-disabled={!draft}
          className="touch-target grid size-10 shrink-0 cursor-pointer touch-manipulation place-items-center rounded-full bg-accent text-canvas transition-[opacity,scale] duration-150 ease-out active:scale-97 aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:active:scale-100"
        >
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="size-4 fill-none stroke-current"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 13 V3 M3.5 7.5 L8 3 L12.5 7.5" />
          </svg>
        </button>
      </form>
    </div>
  );
}
