import { motion } from 'framer-motion';

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="flex justify-start"
    >
      <div className="bg-white/5 border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/40 animate-typing-1" />
          <span className="w-2 h-2 rounded-full bg-white/40 animate-typing-2" />
          <span className="w-2 h-2 rounded-full bg-white/40 animate-typing-3" />
        </div>
      </div>
    </motion.div>
  );
}
