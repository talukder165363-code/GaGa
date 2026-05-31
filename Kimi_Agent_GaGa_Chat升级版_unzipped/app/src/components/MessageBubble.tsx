import { motion } from 'framer-motion';
import { Check, CheckCheck } from 'lucide-react';

interface MessageBubbleProps {
  content: string;
  timestamp: string;
  isSent: boolean;
  isRead?: boolean;
}

export default function MessageBubble({ content, timestamp, isSent, isRead = true }: MessageBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[70%] px-4 py-2.5 rounded-2xl ${
          isSent
            ? 'bg-[#1a1a1a] border-b-2 border-[#00ff88] rounded-br-sm'
            : 'bg-white/5 border border-white/10 rounded-bl-sm'
        }`}
      >
        <p className="text-sm text-white/90 leading-relaxed">{content}</p>
        <div className="flex items-center justify-end gap-1 mt-1">
          <span className="text-[10px] text-white/40">{timestamp}</span>
          {isSent && (
            isRead ? (
              <CheckCheck className="w-3 h-3 text-[#00ff88]" />
            ) : (
              <Check className="w-3 h-3 text-white/40" />
            )
          )}
        </div>
      </div>
    </motion.div>
  );
}
