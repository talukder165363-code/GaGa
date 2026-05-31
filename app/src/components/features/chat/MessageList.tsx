import { useMemo } from 'react';
import type { Message } from '@/data/mockData';
import type { User } from '@/types';

interface MessageListProps {
  messages: Message[];
  users: Record<string, User>;
  onReply?: (message: Message) => void;
  onEdit?: (message: Message) => void;
}

const MessageList = ({ messages, users, onReply, onEdit }: MessageListProps) => {
  const formattedMessages = useMemo(
    () => messages.slice(),
    [messages]
  );

  return (
    <div className="space-y-3 p-4 overflow-y-auto">
      {formattedMessages.map((message) => {
        const author = users[message.senderId];
        return (
          <div key={message.id} className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
              <span>{author?.name ?? 'Unknown'}</span>
              <span>{message.timestamp}</span>
            </div>
            <p className="mt-2 text-sm leading-6">{message.content}</p>
            <div className="mt-3 flex gap-2 text-xs text-muted-foreground">
              {onReply && (
                <button type="button" onClick={() => onReply(message)} className="hover:text-primary">
                  Reply
                </button>
              )}
              {onEdit && (
                <button type="button" onClick={() => onEdit(message)} className="hover:text-primary">
                  Edit
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MessageList;
