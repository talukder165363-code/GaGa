import { useMemo } from 'react';
import type { User } from '@/types';

const users: User[] = [
  { id: 'user-1', name: 'Ava Nova', displayName: 'Ava', avatar: '/avatar-1.png', email: 'ava@example.com', statusMessage: 'Exploring the beat', status: 'online' },
  { id: 'user-2', name: 'Mila Rush', displayName: 'Mila', avatar: '/avatar-2.png', email: 'mila@example.com', statusMessage: 'On the go', status: 'online' },
  { id: 'user-3', name: 'Leo Wave', displayName: 'Leo', avatar: '/avatar-3.png', email: 'leo@example.com', statusMessage: 'Offline mode', status: 'offline' },
];

export function useUsers() {
  const usersMap = useMemo(() => {
    return users.reduce<Record<string, User>>((acc, user) => {
      acc[user.id] = user;
      return acc;
    }, {});
  }, []);

  return { usersMap, users };
}
