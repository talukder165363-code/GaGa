import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { conversations as initialConversations, type Conversation, type Message } from '@/data/mockData';
import type { ReplyPreview } from '@/types';

interface ChatContextType {
  conversations: Conversation[];
  archivedConversations: Conversation[];
  activeConversationId: string | null;
  setActiveConversation: (id: string) => void;
  activeConversation: Conversation | null;
  sendMessage: (content: string, type?: Message['type'], replyTo?: ReplyPreview) => void;
  editMessage: (chatId: string, messageId: string, newContent: string) => void;
  markRead: (chatId: string) => void;
  markAllRead: () => void;
  archiveConversation: (chatId: string) => void;
  restoreConversation: (chatId: string) => void;
  isTyping: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeConversationId, setActiveConversationId] = useState<string | null>('1');
  const [archivedConversationIds, setArchivedConversationIds] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const activeConversation = useMemo(
    () => conversations.find((c) => c.id === activeConversationId) || null,
    [activeConversationId, conversations],
  );

  const archivedConversations = useMemo(
    () => conversations.filter((c) => archivedConversationIds.includes(c.id)),
    [archivedConversationIds, conversations],
  );

  const setActiveConversation = useCallback((id: string) => {
    setActiveConversationId(id);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)),
    );
  }, []);

  const markAllRead = useCallback(() => {
    setConversations((prev) => prev.map((c) => ({ ...c, unread: 0 })));
  }, []);

  const markRead = useCallback((chatId: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, unread: 0 } : c)),
    );
  }, []);

  const archiveConversation = useCallback((chatId: string) => {
    setArchivedConversationIds((prev) => (prev.includes(chatId) ? prev : [...prev, chatId]));
  }, []);

  const restoreConversation = useCallback((chatId: string) => {
    setArchivedConversationIds((prev) => prev.filter((id) => id !== chatId));
  }, []);

  const editMessage = useCallback((chatId: string, messageId: string, newContent: string) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== chatId) return c;
        const updatedMessages = c.messages.map((message) =>
          message.id === messageId ? { ...message, content: newContent } : message,
        );
        const isLastMessageEdited = c.messages[c.messages.length - 1]?.id === messageId;
        return {
          ...c,
          messages: updatedMessages,
          lastMessage: isLastMessageEdited ? newContent : c.lastMessage,
        };
      }),
    );
  }, []);

  const sendMessage = useCallback(
    (content: string, type: Message['type'] = 'text', replyTo?: ReplyPreview) => {
      if (!activeConversationId || !content.trim()) return;

      const body = replyTo
        ? `Replying to ${replyTo.senderId}: ${content.trim()}`
        : content.trim();

      const newMessage: Message = {
        id: `m-${Date.now()}`,
        senderId: 'me',
        content: body,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type,
      };

      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConversationId
            ? {
                ...c,
                messages: [...c.messages, newMessage],
                lastMessage: body,
                timestamp: 'Just now',
              }
            : c,
        ),
      );

      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const replies = [
          'That sounds great! 👍',
          'I agree with you.',
          'Thanks for letting me know!',
          'Interesting point!',
          'Let me think about that...',
          'Absolutely! 🎯',
          'Could you explain more?',
          'Perfect!',
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        const replyMessage: Message = {
          id: `m-${Date.now() + 1}`,
          senderId: activeConversation?.user.id || '',
          content: randomReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: 'text',
        };
        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeConversationId
              ? {
                  ...c,
                  messages: [...c.messages, replyMessage],
                  lastMessage: randomReply,
                  timestamp: 'Just now',
                }
              : c,
          ),
        );
      }, 2000);
    },
    [activeConversationId, activeConversation?.user.id],
  );

  return (
    <ChatContext.Provider
      value={{
        conversations,
        archivedConversations,
        activeConversationId,
        setActiveConversation,
        activeConversation,
        sendMessage,
        editMessage,
        markRead,
        markAllRead,
        archiveConversation,
        restoreConversation,
        isTyping,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
