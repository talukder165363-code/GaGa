import { useMemo } from 'react';

export function usePresence() {
  const onlineUsers = useMemo(() => new Set(['user-1', 'user-2', 'user-3']), []);
  return { onlineUsers };
}
