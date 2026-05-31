import { Bell, Clock3 } from 'lucide-react';
import type { Chat } from '@/types';
import type { User } from '@/types';

interface ChatListItemProps {
  chat: Chat;
  user: User;
  onSelect: () => void;
  selected?: boolean;
}

const ChatListItem = ({ chat, user, onSelect, selected }: ChatListItemProps) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center gap-4 rounded-3xl border p-4 text-left transition ${
        selected ? 'border-primary bg-primary/10' : 'border-transparent hover:border-slate-200 dark:hover:border-slate-700'
      }`}
    >
      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="font-semibold">{chat.name ?? user.name}</p>
          <span className="text-xs text-muted-foreground">{chat.lastMessage ? 'Now' : '—'}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground truncate">{chat.lastMessage?.content ?? 'No messages yet'}</p>
      </div>
      {chat.isPinned && <Clock3 size={18} className="text-muted-foreground" />}
      {chat.unreadCount ? <Bell size={18} className="text-primary" /> : null}
    </button>
  );
};

export default ChatListItem;
