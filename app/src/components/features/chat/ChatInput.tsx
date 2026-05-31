import { Send, Paperclip, Smile } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import type { ReplyPreview } from '@/types';

interface ChatInputProps {
  input: string;
  setInput: (value: string) => void;
  onSend: () => void;
  onTyping: () => void;
  onStopTyping: () => void;
  replyTo?: ReplyPreview | null;
  setReplyTo?: (value: ReplyPreview | null) => void;
  onImagePick?: () => void;
  onFileAttach?: () => void;
  onPollClick?: () => void;
}

const ChatInput = ({
  input,
  setInput,
  onSend,
  onTyping,
  onStopTyping,
  replyTo,
  setReplyTo,
  onImagePick,
  onPollClick,
}: ChatInputProps) => {
  return (
    <div className="p-4 border-t border-gray-200 dark:border-gray-800">
      {replyTo && setReplyTo && (
        <div className="mb-3 rounded-2xl bg-slate-100 p-3 text-sm dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold">Replying to</span>
            <button type="button" className="text-sm text-muted-foreground" onClick={() => setReplyTo(null)}>
              Cancel
            </button>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{replyTo.preview}</p>
        </div>
      )}
      <div className="flex items-end gap-2">
        <button type="button" onClick={() => onImagePick?.()} className="rounded-xl p-2 text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800">
          <Paperclip size={18} />
        </button>
        <div className="flex-1">
          <Textarea
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              onTyping();
            }}
            onBlur={onStopTyping}
            placeholder="Write a message..."
            className="min-h-[48px] resize-none"
          />
        </div>
        <button type="button" onClick={() => onPollClick?.()} className="rounded-xl p-2 text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800">
          <Smile size={18} />
        </button>
        <Button type="button" onClick={onSend}>
          <Send size={16} />
        </Button>
      </div>
    </div>
  );
};

export default ChatInput;
