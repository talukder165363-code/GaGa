export interface User {
  id: string;
  name: string;
  avatar: string;
  status: string;
  online: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'file';
}

export interface Conversation {
  id: string;
  user: User;
  lastMessage: string;
  timestamp: string;
  unread: number;
  messages: Message[];
}

export const currentUser: User = {
  id: 'me',
  name: 'You',
  avatar: '/logo.jpg',
  status: 'Online',
  online: true,
};

export const conversations: Conversation[] = [
  {
    id: '1',
    user: {
      id: 'u1',
      name: 'Sarah Kim',
      avatar: '',
      status: 'Online',
      online: true,
    },
    lastMessage: 'Hey! Are we still on for the meeting?',
    timestamp: '2 min ago',
    unread: 3,
    messages: [
      { id: 'm1', senderId: 'u1', content: 'Hey there! 👋', timestamp: '10:30 AM', type: 'text' },
      { id: 'm2', senderId: 'me', content: 'Hi Sarah! How are you?', timestamp: '10:31 AM', type: 'text' },
      { id: 'm3', senderId: 'u1', content: 'I\'m doing great! Just finished the new designs.', timestamp: '10:32 AM', type: 'text' },
      { id: 'm4', senderId: 'u1', content: 'Want to check them out?', timestamp: '10:32 AM', type: 'text' },
      { id: 'm5', senderId: 'me', content: 'Absolutely! Send them over.', timestamp: '10:33 AM', type: 'text' },
      { id: 'm6', senderId: 'u1', content: 'Here they are! 📎', timestamp: '10:35 AM', type: 'text' },
      { id: 'm7', senderId: 'u1', content: 'What do you think of the color scheme?', timestamp: '10:36 AM', type: 'text' },
      { id: 'm8', senderId: 'me', content: 'Looks amazing! The green really pops.', timestamp: '10:38 AM', type: 'text' },
      { id: 'm9', senderId: 'u1', content: 'Thanks! I spent a lot of time on it.', timestamp: '10:40 AM', type: 'text' },
      { id: 'm10', senderId: 'u1', content: 'Hey! Are we still on for the meeting?', timestamp: '11:00 AM', type: 'text' },
    ],
  },
  {
    id: '2',
    user: {
      id: 'u2',
      name: 'Alex Chen',
      avatar: '',
      status: 'Last seen 5m ago',
      online: false,
    },
    lastMessage: 'The code review is complete ✅',
    timestamp: '15 min ago',
    unread: 1,
    messages: [
      { id: 'm1', senderId: 'u2', content: 'Just pushed the latest changes', timestamp: '9:00 AM', type: 'text' },
      { id: 'm2', senderId: 'me', content: 'Great, I\'ll review them now', timestamp: '9:05 AM', type: 'text' },
      { id: 'm3', senderId: 'u2', content: 'The code review is complete ✅', timestamp: '10:45 AM', type: 'text' },
    ],
  },
  {
    id: '3',
    user: {
      id: 'u3',
      name: 'Emily Davis',
      avatar: '',
      status: 'Online',
      online: true,
    },
    lastMessage: 'Thanks for the help! 🙏',
    timestamp: '1 hr ago',
    unread: 0,
    messages: [
      { id: 'm1', senderId: 'u3', content: 'Can you help me with the API integration?', timestamp: '8:00 AM', type: 'text' },
      { id: 'm2', senderId: 'me', content: 'Sure thing! What do you need?', timestamp: '8:05 AM', type: 'text' },
      { id: 'm3', senderId: 'u3', content: 'I\'m getting a 404 error on the endpoints', timestamp: '8:06 AM', type: 'text' },
      { id: 'm4', senderId: 'me', content: 'Check the base URL - it should be /api/v2/', timestamp: '8:10 AM', type: 'text' },
      { id: 'm5', senderId: 'u3', content: 'That fixed it! Thanks for the help! 🙏', timestamp: '9:30 AM', type: 'text' },
    ],
  },
  {
    id: '4',
    user: {
      id: 'u4',
      name: 'Marcus Johnson',
      avatar: '',
      status: 'In a meeting',
      online: true,
    },
    lastMessage: 'Let\'s discuss this tomorrow',
    timestamp: '2 hrs ago',
    unread: 0,
    messages: [
      { id: 'm1', senderId: 'u4', content: 'The project timeline needs adjustment', timestamp: '7:00 AM', type: 'text' },
      { id: 'm2', senderId: 'me', content: 'What changes are needed?', timestamp: '7:30 AM', type: 'text' },
      { id: 'm3', senderId: 'u4', content: 'Let\'s discuss this tomorrow', timestamp: '8:00 AM', type: 'text' },
    ],
  },
  {
    id: '5',
    user: {
      id: 'u5',
      name: 'Lisa Wang',
      avatar: '',
      status: 'Last seen 1h ago',
      online: false,
    },
    lastMessage: 'Happy birthday! 🎉',
    timestamp: '3 hrs ago',
    unread: 0,
    messages: [
      { id: 'm1', senderId: 'u5', content: 'Happy birthday! 🎉', timestamp: '7:00 AM', type: 'text' },
      { id: 'm2', senderId: 'me', content: 'Thank you so much Lisa! 🎂', timestamp: '7:30 AM', type: 'text' },
    ],
  },
  {
    id: '6',
    user: {
      id: 'u6',
      name: 'James Wilson',
      avatar: '',
      status: 'Online',
      online: true,
    },
    lastMessage: 'The server is back up',
    timestamp: '4 hrs ago',
    unread: 0,
    messages: [
      { id: 'm1', senderId: 'u6', content: 'Server downtime reported', timestamp: '5:00 AM', type: 'text' },
      { id: 'm2', senderId: 'me', content: 'I\'m checking it now', timestamp: '5:05 AM', type: 'text' },
      { id: 'm3', senderId: 'u6', content: 'The server is back up', timestamp: '6:00 AM', type: 'text' },
    ],
  },
  {
    id: '7',
    user: {
      id: 'u7',
      name: 'Team GaGa',
      avatar: '',
      status: '24 members',
      online: false,
    },
    lastMessage: 'New update rolling out today!',
    timestamp: '5 hrs ago',
    unread: 12,
    messages: [
      { id: 'm1', senderId: 'u7', content: 'Welcome to Team GaGa! 🚀', timestamp: 'Yesterday', type: 'text' },
      { id: 'm2', senderId: 'u6', content: 'Excited to be here!', timestamp: 'Yesterday', type: 'text' },
      { id: 'm3', senderId: 'u1', content: 'New update rolling out today!', timestamp: '6:00 AM', type: 'text' },
    ],
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Alex M.',
    role: 'Product Designer',
    content: 'GaGa Chat completely replaced my old messaging app. The speed and design are unmatched.',
    avatar: '',
  },
  {
    id: 2,
    name: 'Sarah K.',
    role: 'Remote Engineer',
    content: 'The video call quality is incredible. I use it daily for work and personal calls.',
    avatar: '',
  },
  {
    id: 3,
    name: 'James T.',
    role: 'Security Researcher',
    content: 'Finally a messaging app that takes privacy seriously without sacrificing features.',
    avatar: '',
  },
];

export const features = [
  {
    id: 1,
    icon: 'MessageCircle',
    title: 'Real-time Messaging',
    description: 'Instant delivery with read receipts and typing indicators.',
  },
  {
    id: 2,
    icon: 'Video',
    title: 'HD Video Calls',
    description: 'Crystal-clear P2P video and voice calls.',
  },
  {
    id: 3,
    icon: 'Clock',
    title: 'Stories & Timeline',
    description: 'Share moments with your network in real time.',
  },
  {
    id: 4,
    icon: 'Sticker',
    title: 'Stickers & Themes',
    description: 'Express yourself with thousands of stickers and custom themes.',
  },
  {
    id: 5,
    icon: 'Shield',
    title: 'Privacy First',
    description: 'End-to-end encryption and zero data selling.',
  },
  {
    id: 6,
    icon: 'WifiOff',
    title: 'Offline Support',
    description: 'Messages sync when you reconnect. Never miss a thing.',
  },
];

export const stats = [
  { label: 'Active Users', value: '50K+', suffix: '' },
  { label: 'Uptime', value: '99.9', suffix: '%' },
  { label: 'Encryption', value: '256-bit', suffix: '' },
  { label: 'Latency', value: '< 100', suffix: 'ms' },
];
