import { useMemo, useState } from 'react';

import { useNavigate } from 'react-router-dom';
import { BadgeCheck, ChevronLeft, QrCode, Share2, Copy } from 'lucide-react';

import { useProfile } from '@/hooks/useProfile';
import { useFriends } from '@/hooks/useFriends';
import { useModeration } from '@/hooks/useModeration';
import { useContactSync } from '@/hooks/useContactSync';
import EditProfileModal from '@/components/profile/EditProfileModal';
import { Button } from '@/components/ui/button';
import { useUsersMap } from '@/hooks/useUsersMap';
import { QRCodeCanvas } from 'qrcode.react';

function BlockReportButtons({ profileId }: { profileId: string }) {


  const { blockedUsers, blockUser, unblockUser } = useFriends();
  const { reportAbuse } = useModeration();

  const isBlocked = blockedUsers.includes(profileId);

  const handleBlockToggle = () => {
    if (isBlocked) unblockUser(profileId);
    else blockUser(profileId);
  };

  const handleReport = async () => {
    const reason = prompt('Please describe the issue for reporting (spam/abuse):') || 'No reason provided';
    await reportAbuse(profileId, reason);
    alert('Thank you — report submitted.');
  };

  return (
    <>
      <Button variant="destructive" onClick={handleBlockToggle} className="w-full">
        {isBlocked ? 'Unblock' : 'Block'}
      </Button>
      <Button variant="outline" onClick={handleReport} className="w-full">
        Report
      </Button>
    </>
  );
}

export default function ProfilePage() {
  const navigate = useNavigate();


  const { profile, loading, updateProfileData } = useProfile();

  const [editOpen, setEditOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  const qrContent = useMemo(() => {
    return profile?.id ? `gagachat:${profile.id}` : '';
  }, [profile?.id]);

  const { blockedUsers, unblockUser } = useFriends();
  const { lastSynced, syncContacts, synced } = useContactSync();
  const { usersMap } = useUsersMap();


  const isOnline = profile?.status === 'online';
  const displayedAbout = profile.about || profile.statusMessage || 'No status set.';

  const copyId = async () => {
    if (!qrContent) return;
    await navigator.clipboard.writeText(qrContent);
  };

  if (loading) {
    return <div className="flex h-full items-center justify-center bg-black text-white">Loading...</div>;
  }

  if (!profile) {
    return <div className="flex h-full items-center justify-center bg-black text-white">No profile available.</div>;
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex items-center justify-between gap-4 px-4 pt-12 pb-4">
        <button type="button" onClick={() => navigate(-1)} className="rounded-full bg-white/5 p-2 hover:bg-white/10">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Profile</h1>
        <div className="w-10" />
      </div>

      <div className="space-y-6 px-6 pb-12">
        <div className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden shadow-xl shadow-black/20">
          <div className="relative h-56 bg-slate-900">
            {profile.coverImage ? (
              <img src={profile.coverImage} alt="Cover" className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800" />
            )}
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute left-6 bottom-4 flex items-center gap-3">
              <div className="relative">
                <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-black bg-slate-950">
                  <img src={profile.avatar} alt={profile.name} className="h-full w-full object-cover" />
                </div>
                {isOnline && (
                  <span className="absolute right-0 bottom-0 block h-4 w-4 rounded-full border-2 border-black bg-emerald-400" />
                )}
              </div>
              <div className="text-left text-white">
                <div className="flex items-center gap-2 text-2xl font-semibold">
                  <span>{profile.displayName ?? profile.name}</span>
                  {profile.verified && <BadgeCheck className="h-5 w-5 text-cyan-300" />}
                </div>
                {profile.username && <p className="text-sm text-white/70">@{profile.username}</p>}
                <p className="text-sm text-white/50">{isOnline ? 'Online now' : profile.lastSeen ? `Last seen ${profile.lastSeen.toLocaleString()}` : 'Offline'}</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xl font-semibold text-white">{profile.displayName ?? profile.name}</p>
                <p className="text-sm text-white/50">{displayedAbout}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => setEditOpen(true)}>Edit Profile</Button>
                <Button variant="secondary" onClick={() => setQrOpen(true)}>
                  <QrCode size={16} className="mr-2" /> Share Profile
                </Button>
              </div>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm text-white/50">Status</p>
                <p className="mt-2 text-white">{profile.statusMessage || 'No status message set.'}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm text-white/50">Contact sync</p>
                <p className="mt-2 text-white/70">{synced ? `Last synced ${lastSynced?.toLocaleString()}` : 'Contacts are not synced yet.'}</p>
                <Button className="mt-4" onClick={syncContacts}>Sync contacts</Button>
              </div>
            </div>
            <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/70 p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-white/50">Profile QR</p>
                  <p className="mt-2 text-white/70">Share your profile using a secure QR token.</p>
                </div>
                <Button variant="secondary" onClick={copyId}>
                  <Copy size={16} className="mr-2" /> Copy Link
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-lg font-semibold">Blocked Users</p>
            <p className="text-sm text-white/50">{blockedUsers.length} blocked</p>
          </div>
          {blockedUsers.length === 0 ? (
            <p className="text-sm text-white/50">No blocked users.</p>
          ) : (
            <div className="space-y-3">
              {blockedUsers.map((id) => {
                const u = usersMap?.[id];
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between gap-3 rounded-3xl border border-white/10 p-4 bg-slate-950/80"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={u?.avatar ?? '/avatar-placeholder.png'}
                        alt={u?.displayName ?? id}
                        className="h-10 w-10 rounded-full object-cover border border-white/10 bg-slate-900/60"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{u?.displayName ?? u?.name ?? id}</p>
                        {u?.username ? <p className="text-xs text-white/60 truncate">@{u.username}</p> : null}
                      </div>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => unblockUser(id)}>
                      Unblock
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-white/50">GaGa ID</p>
            <p className="mt-2 font-mono text-white">{profile.id}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-white/50">Email</p>
            <p className="mt-2 text-white">{profile.email || 'Not set'}</p>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 space-y-3">
          <p className="text-sm text-white/50">Privacy</p>
          <div className="space-y-2 text-sm text-white/70">
            <p>Show status: {profile.privacy?.showStatus ? 'Yes' : 'No'}</p>
            <p>Show last seen: {profile.privacy?.showLastSeen ? 'Yes' : 'No'}</p>
            <p>Find by ID: {profile.privacy?.allowFindById ? 'Yes' : 'No'}</p>
          </div>
          <div className="grid gap-2">
            <Button variant="secondary" onClick={copyId} className="w-full">
            <Copy size={16} className="mr-2" /> Copy ID
          </Button>
            <Button variant="outline" className="w-full" onClick={() => navigator.share?.({ title: 'My GaGa Profile', text: `My GaGa ID: ${qrContent}` })}>
              <Share2 size={16} className="mr-2" /> Share Profile
            </Button>

            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="ghost"
                onClick={() => updateProfileData({ privacy: { ...profile.privacy, showStatus: !profile.privacy?.showStatus } })}
              >
                {profile.privacy?.showStatus ? 'Hide status' : 'Show status'}
              </Button>
              <Button
                variant="ghost"
                onClick={() => updateProfileData({ privacy: { ...profile.privacy, showLastSeen: !profile.privacy?.showLastSeen } })}
              >
                {profile.privacy?.showLastSeen ? 'Hide last seen' : 'Show last seen'}
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <BlockReportButtons profileId={profile.id} />
            </div>
          </div>
        </div>
      </div>

      {qrOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-950 p-6 text-center">
            <div className="mx-auto mb-4 w-56 h-56 rounded-xl bg-white/5 flex items-center justify-center">
              <QRCodeCanvas
                value={qrContent || 'gagachat:unknown'}
                size={224}
                bgColor="#0b1220"
                fgColor="#ffffff"
                level="M"
                includeMargin={false}
              />
            </div>


            <p className="text-sm text-white/70">Share this ID with your contacts.</p>
            <div className="mt-6 flex gap-3 justify-center">
              <Button onClick={() => setQrOpen(false)}>Close</Button>
              <Button variant="secondary" onClick={copyId}>Copy ID</Button>
            </div>
          </div>
        </div>
      )}

      <EditProfileModal isOpen={editOpen} onClose={() => setEditOpen(false)} profile={profile} onUpdate={updateProfileData} />
    </div>
  );
}
