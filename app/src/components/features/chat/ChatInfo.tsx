import { ShieldCheck, Phone, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Chat } from '@/types';

interface ChatInfoProps {
  chat: Chat;
  onClose: () => void;
}

const ChatInfo = ({ chat, onClose }: ChatInfoProps) => {
  return (
    <div className="space-y-4 rounded-3xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-800 dark:bg-slate-950">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-lg font-semibold">Chat Info</p>
          <p className="text-sm text-muted-foreground">{chat.name ?? 'Private conversation'}</p>
        </div>
        <Button variant="outline" size="sm" onClick={onClose}>Close</Button>
      </div>
      <div className="grid gap-3 text-sm">
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
          <p className="font-medium">Participants</p>
          <p className="mt-2 text-muted-foreground">{chat.participants.length} member(s)</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
          <p className="font-medium">Privacy</p>
          <p className="mt-2 text-muted-foreground">This chat is private and secure.</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="secondary" size="sm" className="h-11">
            <Phone size={16} className="mr-2" /> Voice
          </Button>
          <Button variant="secondary" size="sm" className="h-11">
            <Video size={16} className="mr-2" /> Video
          </Button>
        </div>
      </div>
      <div className="rounded-2xl bg-slate-50 p-4 text-sm dark:bg-slate-900">
        <ShieldCheck size={18} className="inline-block mr-2" />
        <span>End-to-end encryption is enabled.</span>
      </div>
    </div>
  );
};

export default ChatInfo;
