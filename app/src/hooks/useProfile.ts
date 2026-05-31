import { useState } from 'react';
import type { User } from '@/types';

const defaultProfile: User = {
  id: 'user-1',
  name: 'Ava Nova',
  username: 'ava.nova',
  displayName: 'Ava',
  avatar: '/avatar-1.png',
  coverImage: '/cover-1.jpg',
  email: 'ava@example.com',
  statusMessage: 'Living in the rhythm',
  about: 'Designer, traveler, and music lover. Building delightful chat experiences.',
  verified: true,
  status: 'online',
  lastSeen: new Date(Date.now() - 1000 * 60 * 5),
  coins: 1200,
  privacy: {
    showStatus: true,
    showLastSeen: true,
    allowFindById: true,
    showEmail: false,
    hideProfilePicture: false,
  },
};

export function useProfile() {


  const [profile, setProfile] = useState<User>(defaultProfile);
  const [loading] = useState(false);
  const privacy = profile.privacy ?? defaultProfile.privacy;

  const updateProfileData = (values: Partial<User>) => {
    setProfile((current) => ({ ...current, ...values }));
  };

  return {
    profile,
    loading,
    privacy,
    updateProfileData,
    hasPassword: true,
  };
}
