import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Plus } from 'lucide-react';
import ChatListItem from '@/components/features/ChatListItem';
import StoryCircle from '@/components/features/StoryCircle';
import { usePresence } from '@/hooks/usePresence';
import { useUsersMap } from '@/hooks/useUsersMap';
import { useAuth } from '@/context/AuthContext';
import { useChat } from '@/context/ChatContext';
import type { Chat, User } from '@/types';
import { cn } from '@/lib/utils';

const ChatsPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showArchived, setShowArchived] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const { onlineUsers } = usePresence();
  const { users } = useUsersMap();
  const { user, isAuthenticated } = useAuth();
  const { conversations: chats, archivedConversations: archivedChats, activeConversationId, setActiveConversation, markAllRead } = useChat();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
    }
  }, [isAuthenticated, navigate]);

  const currentUserId = user?.id ?? 'me';
  const activeChats = chats.filter((chat) => !archivedChats.some((archived) => archived.id === chat.id));
  const displayChats = showArchived ? archivedChats : activeChats;

  const filteredChats = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return displayChats.filter((chat) => {
      if (!query) return true;
      if (chat.user.name.toLowerCase().includes(query)) return true;
      if (chat.lastMessage.toLowerCase().includes(query)) return true;
      return false;
    });
  }, [displayChats, searchQuery]);

  const emptyTitle = showArchived ? 'No archived conversations' : 'No conversations yet';
  const emptyMessage = showArchived
    ? 'Archive chats to keep your inbox clean. Archived conversations will appear here.'
    : 'Start a new chat or create a group to begin chatting.';

  return (
    <div className="flex h-full flex-col bg-black text-white">
      <div className="sticky top-0 z-20 border-b border-white/10 bg-black/90 px-5 py-4 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Chats</h1>
            <p className="text-sm text-white/50 mt-1">Stay in touch with your favorite people.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="relative rounded-full bg-white/5 p-2 text-white transition hover:bg-white/10"
              onClick={() => setShowNotifications(true)}
            >
              <Bell size={18} />
              <span className="absolute -right-1 -top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-black text-white">3</span>
            </button>
            <button
              type="button"
              className="rounded-full bg-white/5 p-2 text-white transition hover:bg-white/10"
              onClick={markAllRead}
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2">
            <Search size={16} className="text-white/60" />
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
              placeholder="Search chats"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowArchived(false)}
              className={cn('rounded-full px-4 py-2 text-sm transition', !showArchived ? 'bg-white text-black' : 'bg-white/5 text-white/60 hover:bg-white/10')}
            >
              Chats
            </button>
            <button
              type="button"
              onClick={() => setShowArchived(true)}
              className={cn('rounded-full px-4 py-2 text-sm transition', showArchived ? 'bg-white text-black' : 'bg-white/5 text-white/60 hover:bg-white/10')}
            >
              Archived
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-y-auto pb-24">
        <div className="grid gap-4 px-5 pt-5 sm:grid-cols-3">
          {users.slice(0, 3).map((user) => (
            <StoryCircle key={user.id} title={user.name} image={user.avatar} active={onlineUsers.has(user.id)} />
          ))}
        </div>

        <div className="mt-5 space-y-3 px-5">
          {filteredChats.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/60">
              <p className="font-semibold">{emptyTitle}</p>
              <p className="mt-2 text-sm">{emptyMessage}</p>
            </div>
          ) : (
            filteredChats.map((conversation) => {
              const chat: Chat = {
                id: conversation.id,
                type: 'direct',
                participants: [conversation.user.id, currentUserId],
                name: conversation.user.name,
                unreadCount: conversation.unread,
                lastMessage: {
                  content: conversation.lastMessage,
                  timestamp: new Date(),
                  senderId: conversation.user.id,
                },
              };
              const listUser: User = {
                id: conversation.user.id,
                name: conversation.user.name,
                avatar: conversation.user.avatar,
              };
              return (
                <ChatListItem
                  key={conversation.id}
                  chat={chat}
                  user={listUser}
                  onSelect={() => {
                    setActiveConversation(conversation.id);
                    navigate('/chat-room');
                  }}
                  selected={activeConversationId === conversation.id}
                />
              );
            })
          )}
        </div>
      </div>

      {showNotifications && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-slate-950 p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Notifications</h2>
              <button type="button" className="text-white/60 hover:text-white" onClick={() => setShowNotifications(false)}>
                Close
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <p>You have 3 unread notifications.</p>
              <p>New friend request from Sol Ray.</p>
              <p>Group Neon Crew has a new message.</p>
            </div>
            <div className="mt-6 flex justify-end">
              <button type="button" className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-black" onClick={() => setShowNotifications(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatsPage;
