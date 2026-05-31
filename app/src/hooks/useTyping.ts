import { useCallback, useEffect, useRef, useState } from 'react';

export function useTyping() {


  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTyping = useCallback(() => {
    setTypingUsers([]);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const sendTyping = useCallback((name = 'Someone') => {
    setTypingUsers((prev) => (prev.includes(name) ? prev : [...prev, name]));
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setTypingUsers([]);
      timeoutRef.current = null;
    }, 2500);
  }, []);

  const stopTyping = useCallback(() => {
    clearTyping();
  }, [clearTyping]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return {
    typingUsers,
    sendTyping,
    stopTyping,
  };
}
