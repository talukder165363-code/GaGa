import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ChatHeader from '@/components/features/chat/ChatHeader';
import ChatInput from '@/components/features/chat/ChatInput';
import MessageList from '@/components/features/chat/MessageList';
import ChatInfo from '@/components/features/chat/ChatInfo';
import TypingIndicator from '@/components/features/TypingIndicator';
import { useTyping } from '@/hooks/useTyping';
import { useUsersMap } from '@/hooks/useUsersMap';
import { useAuth } from '@/context/AuthContext';
import { useChat } from '@/context/ChatContext';
import { toast } from 'sonner';
import type { Message } from '@/data/mockData';
import type { ReplyPreview } from '@/types';

const ChatRoomPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { activeConversation: conversation, archivedConversations, sendMessage, editMessage, markRead, archiveConversation, restoreConversation } = useChat();
  const [input, setInput] = useState('');
  const [showInfo, setShowInfo] = useState(false);
  const [replyTo, setReplyTo] = useState<ReplyPreview | null>(null);
  const [editingMessage, setEditingMessage] = useState<Message | null>(null);
  const [activeCall, setActiveCall] = useState<'voice' | 'video' | null>(null);
  const messages = conversation?.messages ?? [];
  const chat = useMemo(() => {
    if (!conversation) return null;
    return {
      id: conversation.id,
      type: 'direct' as const,
      participants: [conversation.user.id, 'me'],
      name: conversation.user.name,
      unreadCount: conversation.unread,
      lastMessage: {
        content: conversation.lastMessage,
        timestamp: new Date(),
        senderId: conversation.user.id,
      },
    };
  }, [conversation]);
  const { typingUsers, sendTyping, stopTyping } = useTyping();

  const { usersMap } = useUsersMap();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (isAuthenticated && !conversation) {
      navigate('/chats');
    }
  }, [isAuthenticated, conversation, navigate]);

  useEffect(() => {
    if (chat) {
      markRead(chat.id);
    }
  }, [chat, markRead]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || !chat) return;
    if (editingMessage) {
      editMessage(chat.id, editingMessage.id, trimmed);
      setEditingMessage(null);
    } else {
      sendMessage(trimmed, 'text', replyTo ? {
        messageId: replyTo.messageId,
        senderId: replyTo.senderId,
        type: replyTo.type,
        preview: replyTo.preview,
      } : undefined);
    }
    setInput('');
    setReplyTo(null);
    stopTyping();
  };

  const handleStartCall = (type: 'voice' | 'video') => {
    setActiveCall(type);
  };

  const handleTyping = () => sendTyping('You');

  if (!conversation || !chat) {
    return (
      <div className="flex h-full items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <p className="text-lg font-semibold">No active conversation selected.</p>
          <button
            type="button"
            className="mt-4 rounded-full bg-white px-5 py-2 text-sm font-semibold text-black"
            onClick={() => navigate('/chats')}
          >
            Back to Chats
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-slate-950 text-white">
      <ChatHeader
        chat={chat}
        onBack={() => navigate('/chats')}
        onShowInfo={() => setShowInfo(true)}
        onStartCall={handleStartCall}
      />

      {activeCall && (
        <div className="bg-[#07160a] border-b border-[#00ff88]/20 px-4 py-3 text-sm text-white/80">
          {activeCall === 'voice' ? 'Voice call' : 'Video call'} in progress.
          <button
            type="button"
            onClick={() => setActiveCall(null)}
            className="ml-4 font-semibold text-[#00ff88] hover:text-white"
          >
            End call
          </button>
        </div>
      )}

      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto">
          <div className="p-4">
            <TypingIndicator users={typingUsers} />
            <MessageList
              messages={messages}
              users={usersMap}
              onReply={(message) => setReplyTo({ messageId: message.id, senderId: message.senderId, type: message.type, preview: message.content })}
              onEdit={(message) => {
                setEditingMessage(message);
                setInput(message.content);
              }}
            />
          </div>
        </div>
      </div>

      {replyTo && (
        <div className="border-t border-white/10 bg-slate-900 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase text-white/40">Replying to</p>
              <p className="text-sm">{replyTo.preview}</p>
            </div>
            <button type="button" className="text-white/60 hover:text-white" onClick={() => setReplyTo(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <ChatInput
        input={input}
        setInput={setInput}
        onSend={handleSend}
        onTyping={handleTyping}
        onStopTyping={stopTyping}
        replyTo={replyTo ? { messageId: replyTo.messageId, senderId: replyTo.senderId, type: replyTo.type, preview: replyTo.preview } : null}
        setReplyTo={(value) => { if (value === null) setReplyTo(null); }}
      />

      {showInfo && (
        <div className="fixed inset-0 z-40 bg-black/70 p-4">
          <div className="mx-auto h-full max-w-2xl overflow-y-auto rounded-3xl bg-slate-950 p-5 shadow-2xl">
            <ChatInfo chat={chat} onClose={() => setShowInfo(false)} />
            <div className="mt-4 flex gap-2">
              {archivedConversations.some((archived) => archived.id === conversation.id) ? (
                <Button className="w-full" onClick={() => {
                  restoreConversation(conversation.id);
                  toast.success('Chat restored');
                  setShowInfo(false);
                }}>
                  Restore Chat
                </Button>
              ) : (
                <Button className="w-full" onClick={() => {
                  archiveConversation(chat.id);
                  toast.success('Chat archived');
                  setShowInfo(false);
                }}>
                  Archive Chat
                </Button>
              )}
              <Button variant="secondary" className="w-full" onClick={() => setShowInfo(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatRoomPage;
