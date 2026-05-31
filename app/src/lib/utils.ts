import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Chat, User } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getChatName(chat: Chat, usersMap: Record<string, User>, currentUserId: string) {
  if (chat.type === 'group') return chat.name ?? 'Group chat';
  const otherId = chat.participants.find((id) => id !== currentUserId);
  return otherId ? usersMap[otherId]?.name ?? 'Conversation' : 'Conversation';
}

export function getChatAvatar(chat: Chat, usersMap: Record<string, User>, currentUserId: string) {
  if (chat.type === 'group') return '/logo.jpg';
  const otherId = chat.participants.find((id) => id !== currentUserId);
  return otherId ? usersMap[otherId]?.avatar ?? '/logo.jpg' : '/logo.jpg';
}

export function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function getDefaultAvatar(id: string) {
  return `/avatar-${id.slice(-1)}.png`;
}
