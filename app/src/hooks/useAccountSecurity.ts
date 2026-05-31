import { useState } from 'react';

type Session = {
  id: string;
  device: string;
  lastActive: string;
  current?: boolean;
};

export function useAccountSecurity() {
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [pinSet, setPinSet] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [sessions, setSessions] = useState<Session[]>([
    { id: 's-1', device: 'Chrome on Linux', lastActive: new Date().toISOString(), current: true },
    { id: 's-2', device: 'iPhone (iOS)', lastActive: new Date(Date.now()-1000*60*60*24).toISOString() },
  ]);

  // 2FA flows (placeholders)
  const startEnable2FA = async () => {
    // would request a server challenge/QR in a real impl
    await new Promise((r) => setTimeout(r, 300));
    return { otpSent: true };
  };

  const verify2FA = async (code: string) => {
    await new Promise((r) => setTimeout(r, 300));
    if (code === '000000') {
      setTwoFAEnabled(true);
      return { success: true };
    }
    return { success: false };
  };

  // PIN flows (client-only placeholder)
  const setupPin = async () => {
    await new Promise((r) => setTimeout(r, 200));

    setPinSet(true);
    return { success: true };
  };

  const verifyPin = async (pin: string) => {
    await new Promise((r) => setTimeout(r, 200));
    return pin === '1234';
  };

  const toggleBiometric = () => setBiometricEnabled((v) => !v);

  const signOutSession = (id: string) => setSessions((s) => s.filter((x) => x.id !== id));

  const signOutAllOther = () => setSessions((s) => s.filter((x) => x.current));

  return {
    twoFAEnabled,
    startEnable2FA,
    verify2FA,
    pinSet,
    setupPin,
    verifyPin,
    biometricEnabled,
    toggleBiometric,
    sessions,
    signOutSession,
    signOutAllOther,
  };
}

export type { Session };
