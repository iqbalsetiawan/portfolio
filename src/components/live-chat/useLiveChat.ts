import { useEffect, useState } from 'react';
import { chatTopics, greetingReply } from '@/data/chat';
import type { Link } from '@/data/types';

export interface ChatMessage {
  id: number;
  sender: 'visitor' | 'agent';
  text: string;
  link?: Link;
}

export const REPLY_TYPING_MS = 1600;
const READ_DELAY_MS = 700;
const SUGGESTION_COUNT = 3;

export function useLiveChat(isActive: boolean) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isReplying, setIsReplying] = useState(false);

  const questions = messages.filter(({ sender }) => sender === 'visitor');
  const replyCount = messages.length - questions.length;
  const nextQuestion = questions[replyCount - 1];
  const nextReply =
    replyCount === 0
      ? greetingReply
      : chatTopics.find(({ question }) => question === nextQuestion?.text);
  const readCount = isReplying ? replyCount : replyCount - 1;

  const countAsked = (question: string) => questions.filter(({ text }) => text === question).length;
  const suggestions = chatTopics
    .map(({ question }) => question)
    .toSorted((first, second) => countAsked(first) - countAsked(second))
    .slice(0, SUGGESTION_COUNT);

  useEffect(() => {
    if (!isActive || !nextReply) return;

    const { answer, link } = nextReply;
    const readTimeout = setTimeout(() => setIsReplying(true), READ_DELAY_MS);
    const sendTimeout = setTimeout(() => {
      setMessages((current) => {
        const reply: ChatMessage = {
          id: current.length,
          sender: 'agent',
          text: answer,
          ...(link && { link }),
        };
        return replyCount === 0 ? [reply, ...current] : [...current, reply];
      });
      setIsReplying(false);
    }, READ_DELAY_MS + REPLY_TYPING_MS);

    return () => {
      clearTimeout(readTimeout);
      clearTimeout(sendTimeout);
    };
  }, [isActive, nextReply, replyCount]);

  const send = (text: string) =>
    setMessages((current) => [...current, { id: current.length, sender: 'visitor', text }]);

  return {
    messages,
    send,
    suggestions,
    replyInProgress: isReplying && nextReply ? nextReply.answer : null,
    isLastQuestionRead: questions.length <= readCount,
  };
}
