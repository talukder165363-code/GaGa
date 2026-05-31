import { useMemo } from 'react';
import { ArrowLeft, Info, Phone, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Chat } from '@/types';

interface ChatHeaderProps {
  chat: Chat;
  onBack?: () => void;
  onShowInfo?: () => void;
  onStartCall?: (type: 'voice' | 'video') => void;
}

const ChatHeader = ({ chat, onBack, onShowInfo, onStartCall }: ChatHeaderProps) => {
  const title = useMemo(() => chat.name ?? 'Chat', [chat.name]);

  return (
    <div className="flex items-center justify-between gap-3 p-4 border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-3">
        {onBack && (
          <Button variant="ghost" size="icon" onClick={onBack} aria-label="Back">
            <ArrowLeft size={18} />
          </Button>
        )}
        <div>
          <p className="text-lg font-semibold">{title}</p>
          <p className="text-sm text-muted-foreground">{chat.type === 'group' ? 'Group chat' : 'Direct message'}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={() => onStartCall?.('voice')} aria-label="Voice call">
          <Phone size={16} />
        </Button>
        <Button variant="outline" size="icon" onClick={() => onStartCall?.('video')} aria-label="Video call">
          <Video size={16} />
        </Button>
        {onShowInfo && (
          <Button variant="ghost" size="icon" onClick={onShowInfo} aria-label="Show chat info">
            <Info size={18} />
          </Button>
        )}
      </div>
    </div>
  );
};

export default ChatHeader;
