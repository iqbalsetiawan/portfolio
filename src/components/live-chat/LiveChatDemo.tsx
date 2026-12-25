import { domAnimation, LazyMotion, MotionConfig, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { chatDemo } from '@/data/chat';
import AgentMascot from './AgentMascot';
import AgentPanel from './AgentPanel';
import { useLiveChat } from './useLiveChat';
import VisitorPanel from './VisitorPanel';

export default function LiveChatDemo() {
  const demoRef = useRef<HTMLDivElement>(null);
  const visitorComposerRef = useRef<HTMLFormElement>(null);
  const agentComposerRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState('');
  const isInView = useInView(demoRef, { once: true });
  const { messages, send, suggestions, replyInProgress, isLastQuestionRead } =
    useLiveChat(isInView);

  const isAgentTyping = replyInProgress !== null;
  const visitorFocusRef = draft ? visitorComposerRef : null;

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div
          ref={demoRef}
          role="group"
          aria-labelledby="chat-demo-title"
          className="flex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-x-4 sm:gap-y-0"
        >
          <div className="pb-2 sm:col-span-2 sm:pb-5">
            <h2
              id="chat-demo-title"
              className="text-lg leading-snug font-medium text-balance text-ink"
            >
              {chatDemo.title}
            </h2>
            <p className="mt-1 text-sm text-pretty">{chatDemo.description}</p>
          </div>
          <div className="order-2 sm:order-none">
            <VisitorPanel
              messages={messages}
              draft={draft}
              suggestions={suggestions}
              isAgentTyping={isAgentTyping}
              isLastQuestionRead={isLastQuestionRead}
              composerRef={visitorComposerRef}
              onDraftChange={setDraft}
              onSend={send}
            />
          </div>
          <div className="relative order-1 sm:order-none">
            <AgentPanel
              messages={messages}
              visitorDraft={draft}
              replyInProgress={replyInProgress}
              composerRef={agentComposerRef}
            />
            <div className="absolute top-2 left-3">
              <AgentMascot
                isTyping={isAgentTyping}
                focusRef={isAgentTyping ? agentComposerRef : visitorFocusRef}
              />
            </div>
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
