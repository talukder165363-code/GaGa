import { useState } from 'react';
import type { User } from '@/types';

const pendingRequests: User[] = [
  { id: 'user-4', name: 'Sol Ray', displayName: 'Sol', avatar: '/avatar-4.png', email: 'sol@example.com', statusMessage: 'Always shining', status: 'online' },
];

const favoriteUsers: User[] = [
  { id: 'user-2', name: 'Mila Rush', displayName: 'Mila', avatar: '/avatar-2.png', email: 'mila@example.com', statusMessage: 'On the go', status: 'online' },
];

const allFriends: User[] = [
  { id: 'user-2', name: 'Mila Rush', displayName: 'Mila', avatar: '/avatar-2.png', email: 'mila@example.com', statusMessage: 'On the go', status: 'online' },
  { id: 'user-3', name: 'Leo Wave', displayName: 'Leo', avatar: '/avatar-3.png', email: 'leo@example.com', statusMessage: 'Offline mode', status: 'offline' },
];

const savedPosts: string[] = ['post-1'];
const initialBlockedUsers: string[] = ['user-4'];

export function useFriends() {
  const [requests] = useState<User[]>(pendingRequests);
  const [favourites] = useState<User[]>(favoriteUsers);
  const [friends] = useState<User[]>(allFriends);
  const [saved] = useState<string[]>(savedPosts);
  const [blocked, setBlocked] = useState<string[]>(initialBlockedUsers);

  const blockUser = (id: string) => setBlocked((curr) => Array.from(new Set([...curr, id])));
  const unblockUser = (id: string) => setBlocked((curr) => curr.filter((u) => u !== id));

  return {
    requests,
    favourites,
    friends,
    savedPosts: saved,
    blockedUsers: blocked,
    acceptFriendRequest: () => undefined,
    rejectFriendRequest: () => undefined,
    removeFriend: () => undefined,
    startChatWithFriend: () => undefined,



    blockUser,
    unblockUser,
  };
}
