import { useState } from 'react';

export function useUserSettings() {
  const [theme, setTheme] = useState<'system' | 'light' | 'dark'>('system');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [privacyEnabled, setPrivacyEnabled] = useState(true);
  const [appearanceEnabled, setAppearanceEnabled] = useState(true);
  // New privacy/security toggles
  const [readReceiptsEnabled, setReadReceiptsEnabled] = useState(true);
  const [hideProfilePicture, setHideProfilePicture] = useState(false);

  return {
    theme,
    notificationsEnabled,
    privacyEnabled,
    appearanceEnabled,
    readReceiptsEnabled,
    hideProfilePicture,
    toggleTheme: () => {
      setTheme((current) => {
        if (current === 'system') return 'dark';
        if (current === 'dark') return 'light';
        return 'system';
      });
    },
    toggleNotifications: () => setNotificationsEnabled((enabled) => !enabled),
    togglePrivacy: () => setPrivacyEnabled((enabled) => !enabled),
    toggleAppearance: () => setAppearanceEnabled((enabled) => !enabled),
    toggleReadReceipts: () => setReadReceiptsEnabled((v) => !v),
    toggleHideProfilePicture: () => setHideProfilePicture((v) => !v),
  };
}
