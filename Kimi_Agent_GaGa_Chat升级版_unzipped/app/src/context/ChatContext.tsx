import React, { createContext, useContext, useState, useCallback } from 'react';
import { conversations as initialConversations, type Conversation, type Message } from '@/data/mockData';

interface ChatContextType {
  conversations: Conversation[];
  activeConversationId: string | null;
  setActiveConversation: (id: string) => void;
  activeConversation: Conversation | null;
  sendMessage: (content: string) => void;
  isTyping: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeConversationId, setActiveConversationId] = useState<string | null>('1');
  const [isTyping, setIsTyping] = useState(false);

  const activeConversation = conversations.find(c => c.id === activeConversationId) || null;

  const setActiveConversation = useCallback((id: string) => {
    setActiveConversationId(id);
    setConversations(prev =>
      prev.map(c =>
        c.id === id ? { ...c, unread: 0 } : c
      )
    );
  }, []);

  const sendMessage = useCallback((content: string) => {
    if (!activeConversationId || !content.trim()) return;

    const newMessage: Message = {
      id: `m-${Date.now()}`,
      senderId: 'me',
      content: content.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text',
    };

    setConversations(prev =>
      prev.map(c =>
        c.id === activeConversationId
          ? {
              ...c,
              messages: [...c.messages, newMessage],
              lastMessage: content.trim(),
              timestamp: 'Just now',
            }
          : c
      )
    );

    // Simulate typing indicator
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      // Simulate reply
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
      setConversations(prev =>
        prev.map(c =>
          c.id === activeConversationId
            ? {
                ...c,
                messages: [...c.messages, replyMessage],
                lastMessage: randomReply,
                timestamp: 'Just now',
              }
            : c
        )
      );
    }, 2000);
  }, [activeConversationId, activeConversation?.user.id]);

  return (
    <ChatContext.Provider
      value={{
        conversations,
        activeConversationId,
        setActiveConversation,
        activeConversation,
        sendMessage,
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
