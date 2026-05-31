import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Settings, LogOut, MessageSquare } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useChat } from '@/context/ChatContext';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function ChatSidebar() {
  const [searchQuery, setSearchQuery] = useState('');
  const { user, logout } = useAuth();
  const { conversations, activeConversationId, setActiveConversation } = useChat();

  const filteredConversations = conversations.filter((c) =>
    c.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (name: string) =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

  return (
    <div className="w-full md:w-80 glass-strong border-r border-white/10 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10 border-2 border-[#00ff88]/50">
              <img src={user?.avatar || '/logo.jpg'} alt={user?.name} className="w-full h-full object-cover rounded-full" />
              <AvatarFallback className="bg-[#00ff88]/20 text-[#00ff88] text-sm">
                {getInitials(user?.name || 'User')}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-white">{user?.name || 'User'}</p>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#00ff88]" />
                <span className="text-xs text-white/50">Online</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="text-white/50 hover:text-white hover:bg-white/10 w-8 h-8"
            >
              <Settings className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white/50 hover:text-red-400 hover:bg-red-500/10 w-8 h-8"
              onClick={logout}
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00ff88]/50 focus:ring-[#00ff88]/20 rounded-full"
          />
        </div>
      </div>

      {/* Conversations List */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {filteredConversations.map((conv, index) => (
            <motion.button
              key={conv.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setActiveConversation(conv.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeConversationId === conv.id
                  ? 'bg-[#00ff88]/10 border-l-2 border-[#00ff88]'
                  : 'hover:bg-white/5 border-l-2 border-transparent'
              }`}
            >
              <div className="relative">
                <Avatar className="w-12 h-12">
                  {conv.user.avatar ? (
                    <img src={conv.user.avatar} alt={conv.user.name} className="w-full h-full object-cover rounded-full" />
                  ) : (
                    <AvatarFallback className="bg-gradient-to-br from-[#00ff88]/30 to-[#00cc6a]/30 text-white text-sm">
                      {getInitials(conv.user.name)}
                    </AvatarFallback>
                  )}
                </Avatar>
                {conv.user.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#00ff88] border-2 border-[#1a1a1a]" />
                )}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-white truncate">{conv.user.name}</p>
                  <span className="text-xs text-white/40 flex-shrink-0 ml-2">{conv.timestamp}</span>
                </div>
                <p className="text-xs text-white/50 truncate mt-0.5">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#00ff88] text-black text-xs font-semibold flex items-center justify-center">
                  {conv.unread}
                </span>
              )}
            </motion.button>
          ))}
        </div>
      </ScrollArea>

      {/* New Chat Button */}
      <div className="p-4 border-t border-white/10">
        <Button
          className="w-full bg-gradient-to-r from-[#00ff88] to-[#00cc6a] text-black font-semibold hover:opacity-90 rounded-full"
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          New Chat
        </Button>
      </div>
    </div>
  );
}
