import { useState } from 'react';

export function useNotificationCenter() {
  const [unreadCount] = useState(2);
  return {
    unreadCount,
    markAllRead: () => {
      // no-op for stubbed notification center
    },
  };
}
