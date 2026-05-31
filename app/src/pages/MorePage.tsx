import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, Palette, Lock, LogOut, UserCircle, EyeOff, Key, Smartphone } from 'lucide-react';
import TwoFAModal from '@/components/security/TwoFAModal';
import PinModal from '@/components/security/PinModal';
import SessionsModal from '@/components/security/SessionsModal';
import { useState } from 'react';
import { useAccountSecurity } from '@/hooks/useAccountSecurity';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { useUserSettings } from '@/hooks/useUserSettings';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const MorePage = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { profile } = useProfile();
  const {
    theme,
    notificationsEnabled,
    privacyEnabled,
    appearanceEnabled,
    readReceiptsEnabled,
    hideProfilePicture,
    toggleTheme,
    toggleNotifications,
    togglePrivacy,
    toggleAppearance,
    toggleReadReceipts,
    toggleHideProfilePicture,
  } = useUserSettings();

  const profileName = useMemo(() => profile?.displayName ?? profile?.name ?? 'Guest', [profile]);
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [showSessionsModal, setShowSessionsModal] = useState(false);
  const { biometricEnabled, toggleBiometric } = useAccountSecurity();

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex items-center justify-between gap-4 px-4 pt-12 pb-4">
        <button type="button" onClick={() => navigate(-1)} className="rounded-full bg-white/5 p-2 hover:bg-white/10">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">More</h1>
        <div className="w-10" />
      </div>

      <div className="space-y-6 px-5 pb-24">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center text-2xl text-white/80">
              <UserCircle />
            </div>
            <div>
              <p className="text-lg font-semibold">{profileName}</p>
              <p className="text-sm text-white/50">Account settings and preferences</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3">
            <button type="button" className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left hover:bg-white/10">
              <span className="font-semibold">Account</span>
            </button>
            <button type="button" className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left hover:bg-white/10">
              <span className="font-semibold">Help & support</span>
            </button>
            <button type="button" onClick={() => navigate('/wallet')} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left hover:bg-white/10">
              <span className="font-semibold">Wallet</span>
              <p className="text-sm text-white/50">View your coin balance</p>
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 space-y-4">
          <h2 className="text-sm uppercase tracking-[0.2em] text-white/50">Preferences</h2>
          <ToggleRow icon={<Bell size={18} />} label="Notifications" value={notificationsEnabled} onToggle={toggleNotifications} />
          <ToggleRow icon={<Lock size={18} />} label="Privacy mode" value={privacyEnabled} onToggle={togglePrivacy} />
          <ToggleRow icon={<EyeOff size={18} />} label="Read receipts" value={readReceiptsEnabled} onToggle={toggleReadReceipts} />
          <ToggleRow icon={<UserCircle size={18} />} label="Hide profile picture" value={hideProfilePicture} onToggle={toggleHideProfilePicture} />
          <ToggleRow icon={<Palette size={18} />} label="Appearance" value={appearanceEnabled} onToggle={toggleAppearance} />
          <button type="button" onClick={toggleTheme} className="w-full rounded-3xl bg-white/5 px-4 py-3 text-sm text-white transition hover:bg-white/10">
            Theme: {theme}
          </button>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 space-y-3">
          <h2 className="text-sm uppercase tracking-[0.2em] text-white/50">Support</h2>
          <button type="button" className="flex w-full items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-left hover:bg-white/10">
            <div>
              <p className="font-semibold">Contact support</p>
              <p className="text-sm text-white/50">Get help with your account</p>
            </div>
            <ChevronLeft className="rotate-180 text-white/30" />
          </button>
          <button type="button" className="flex w-full items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-left hover:bg-white/10">
            <div>
              <p className="font-semibold">Security center</p>
              <p className="text-sm text-white/50">Update your password and settings</p>
            </div>
            <ChevronLeft className="rotate-180 text-white/30" />
          </button>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 space-y-3">
          <h2 className="text-sm uppercase tracking-[0.2em] text-white/50">Account Security</h2>
          <div className="grid gap-3">
            <button type="button" onClick={() => setShow2FAModal(true)} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left hover:bg-white/10">
              <div className="flex items-center gap-3">
                <Key />
                <div>
                  <p className="font-semibold">Two-Factor Authentication (2FA)</p>
                  <p className="text-sm text-white/50">Add an extra verification step to your login</p>
                </div>
              </div>
            </button>

            <button type="button" onClick={() => setShowPinModal(true)} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left hover:bg-white/10">
              <div className="flex items-center gap-3">
                <Smartphone />
                <div>
                  <p className="font-semibold">PIN Lock</p>
                  <p className="text-sm text-white/50">Quickly lock the app with a PIN</p>
                </div>
              </div>
            </button>

            <button type="button" onClick={() => toggleBiometric()} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left hover:bg-white/10">
              <div className="flex items-center gap-3">
                <Smartphone />
                <div>
                  <p className="font-semibold">Biometric Unlock</p>
                  <p className="text-sm text-white/50">{biometricEnabled ? 'Enabled' : 'Disabled'}</p>
                </div>
              </div>
            </button>

            <button type="button" onClick={() => setShowSessionsModal(true)} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left hover:bg-white/10">
              <div className="flex items-center gap-3">
                <Key />
                <div>
                  <p className="font-semibold">Session Management</p>
                  <p className="text-sm text-white/50">View and sign out active sessions</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        <Button className="w-full rounded-3xl bg-red-500 text-black" onClick={signOut}>
          <LogOut size={18} className="mr-2" /> Sign out
        </Button>
      </div>
      {show2FAModal && <TwoFAModal isOpen={show2FAModal} onClose={() => setShow2FAModal(false)} />}
      {showPinModal && <PinModal isOpen={showPinModal} onClose={() => setShowPinModal(false)} />}
      {showSessionsModal && <SessionsModal isOpen={showSessionsModal} onClose={() => setShowSessionsModal(false)} />}
    </div>
  );
};

function ToggleRow({ icon, label, value, onToggle }: { icon: React.ReactNode; label: string; value: boolean; onToggle: () => void }) {
  return (
    <button type="button" onClick={onToggle} className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-4 hover:bg-white/10 transition">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-white/10 p-2 text-white/80">{icon}</div>
        <div className="text-left">
          <p className="font-semibold">{label}</p>
          <p className="text-sm text-white/50">{value ? 'Enabled' : 'Disabled'}</p>
        </div>
      </div>
      <div className={cn('h-6 w-11 rounded-full transition', value ? 'bg-[#00FF7F]' : 'bg-white/10')}>
        <span className={cn('block h-5 w-5 rounded-full bg-white transition-transform', value ? 'translate-x-5' : 'translate-x-1')} />
      </div>
    </button>
  );
}

export default MorePage;
