import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Video, MoreVertical, Shield } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';

export default function ChatMessages() {
  const { activeConversation, isTyping } = useChat();
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.messages, isTyping]);

  if (!activeConversation) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 rounded-full bg-[#00ff88]/10 flex items-center justify-center mx-auto mb-4">
            <Shield className="w-10 h-10 text-[#00ff88]" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Select a conversation</h3>
          <p className="text-sm text-white/50">Choose a chat to start messaging</p>
        </motion.div>
      </div>
    );
  }

  const getInitials = (name: string) =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Chat Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center justify-between p-4 border-b border-white/10 glass"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="w-10 h-10">
              {activeConversation.user.avatar ? (
                <img
                  src={activeConversation.user.avatar}
                  alt={activeConversation.user.name}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <AvatarFallback className="bg-gradient-to-br from-[#00ff88]/30 to-[#00cc6a]/30 text-white">
                  {getInitials(activeConversation.user.name)}
                </AvatarFallback>
              )}
            </Avatar>
            {activeConversation.user.online && (
              <>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#00ff88] border-2 border-[#1a1a1a]" />
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#00ff88] animate-pulse-ring" />
              </>
            )}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{activeConversation.user.name}</p>
            <p className="text-xs text-[#00ff88]">
              {activeConversation.user.online ? 'Online' : activeConversation.user.status}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="text-white/50 hover:text-[#00ff88] hover:bg-[#00ff88]/10 rounded-full"
          >
            <Phone className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white/50 hover:text-[#00ff88] hover:bg-[#00ff88]/10 rounded-full"
          >
            <Video className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white/50 hover:text-white hover:bg-white/10 rounded-full"
          >
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </motion.div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-3">
          <AnimatePresence>
            {activeConversation.messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                content={msg.content}
                timestamp={msg.timestamp}
                isSent={msg.senderId === 'me'}
                isRead={true}
              />
            ))}
          </AnimatePresence>
          {isTyping && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>
    </div>
  );
}
