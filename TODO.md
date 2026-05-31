# TODO - Firebase Rebuild (Realtime)

## Plan gates

- [x] Inspect current auth/chat/presence/typing implementations
- [ ] Implement Firebase env + remove hardcoded config
- [ ] Create Firestore schema + rules (at least minimal for chat)

## Step 1 — Firebase Auth

- [ ] Update `app/src/context/AuthContext.tsx` to use `firebase/auth`
- [ ] Ensure `useAuth` provides `user.uid` and basic profile fields

## Step 2 — Realtime Chat

- [ ] Replace `app/src/context/ChatContext.tsx` to read/write Firestore:
  - conversations list for current user
  - active conversation messages realtime
  - send/edit messages
  - mark read + unread counters
  - archive/restore
- [ ] Remove `mockData` usage

## Step 3 — Realtime Typing

- [ ] Replace `app/src/hooks/useTyping.ts` with Firestore-based typing heartbeats

## Step 4 — Realtime Presence

- [ ] Replace `app/src/hooks/usePresence.ts` with Firestore presence listener

## Step 5 — Users lookup

- [ ] Fix `app/src/hooks/useUsers.ts` so `useUsersMap` works from Firestore

## Step 6 — Pages wiring

- [ ] Ensure `ChatsPage.tsx` shows realtime unread/online
- [ ] Ensure `ChatRoomPage.tsx` message rendering uses realtime data

## Step 7 — Other features

- [ ] Update `ProfilePage`, `ContactsPage`, `QRScannerPage` to remove mock behavior

## Step 8 — Testing

- [ ] Multi-tab realtime test (send/edit/typing/read)
- [ ] Firestore rules sanity check
