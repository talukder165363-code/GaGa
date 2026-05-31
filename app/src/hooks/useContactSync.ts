import { useState } from 'react';

export function useContactSync() {
  const [synced, setSynced] = useState(false);
  const [lastSynced, setLastSynced] = useState<Date | null>(null);
  const [syncing, setSyncing] = useState(false);

  const syncContacts = async () => {
    setSyncing(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSynced(true);
    setLastSynced(new Date());
    setSyncing(false);
    return { success: true };
  };

  return {
    synced,
    lastSynced,
    syncContacts,
    syncing,
  };
}
