export interface UserPrivacy {
  showStatus?: boolean;
  showLastSeen?: boolean;
  allowFindById?: boolean;
  showEmail?: boolean;
  hideProfilePicture?: boolean;
}

export interface User {
  id: string;
  name: string;
  username?: string;
  avatar: string;
  coverImage?: string;
  statusMessage?: string;
  about?: string;
  displayName?: string;
  email?: string;
  verified?: boolean;
  privacy?: UserPrivacy;
  lastSeen?: Date;
  status?: 'online' | 'offline' | 'busy';
  coins?: number;
}

export interface ChatMessage {
  id: string;
  type: 'text' | 'image' | 'file' | 'sticker' | 'voice';
  content: string;
  senderId: string;
  timestamp: Date;
  reactions?: Record<string, string[]>;
}

export interface ReplyPreview {
  messageId: string;
  senderId: string;
  type: ChatMessage['type'];
  preview: string;
}

export interface Chat {
  id: string;
  type: 'direct' | 'group';
  participants: string[];
  name?: string;
  admins?: string[];
  isPinned?: boolean;
  isMuted?: boolean;
  unreadCount?: number;
  lastMessage?: {
    content: string;
    timestamp: Date;
    senderId: string;
  };
  pinnedMessage?: {
    messageId: string;
    content: string;
    senderId: string;
  } | null;
}

export interface TimelineComment {
  id: string;
  userId: string;
  content: string;
  timestamp: Date;
  likes: string[];
}

export interface TimelinePost {
  id: string;
  userId: string;
  content: string;
  images: string[];
  likes: string[];
  imageCaptions: string[];
  comments: TimelineComment[];
  timestamp: Date;
  visibility: 'public' | 'friends' | 'private';
}
