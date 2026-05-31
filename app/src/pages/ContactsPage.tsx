import { useNavigate } from 'react-router-dom';
import { Check, X } from 'lucide-react';

import type { User } from '@/types';
import { useFriends } from '@/hooks/useFriends';

import { Button } from '@/components/ui/button';


const ContactsPage = () => {
  const navigate = useNavigate();
  const { requests, favourites, friends } = useFriends();

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex items-center justify-between gap-4 px-4 pt-12 pb-4">
        <button type="button" onClick={() => navigate(-1)} className="rounded-full bg-white/5 p-2 hover:bg-white/10">
          Back
        </button>
        <h1 className="text-xl font-bold">Contacts</h1>
        <div className="w-10" />
      </div>

      <div className="space-y-6 px-5 pb-24">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-lg font-semibold">Friend Requests</p>
            <Button variant="secondary" size="sm">View all</Button>
          </div>
          <div className="space-y-3">
            {requests.length === 0 ? (
              <p className="text-sm text-white/50">No pending requests.</p>
            ) : requests.map((request) => (
              <div key={request.id} className="flex items-center justify-between gap-3 rounded-3xl border border-white/10 p-4">
                <div>
                  <p className="font-semibold">{request.name}</p>
                  <p className="text-sm text-white/50">{request.statusMessage}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" onClick={() => null}><Check size={14} /></Button>
                  <Button size="sm" variant="secondary" onClick={() => null}><X size={14} /></Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-lg font-semibold">Favorites</p>
            <Button variant="secondary" size="sm">Message</Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {favourites.map((friend: User) => (
              <div key={friend.id} className="rounded-3xl border border-white/10 p-4">
                <p className="font-semibold">{friend.name}</p>
                <p className="text-sm text-white/50">{friend.statusMessage}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-lg font-semibold">All Contacts</p>
            <Button variant="secondary" size="sm">Add Friend</Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {friends.map((friend) => (
              <div key={friend.id} className="rounded-3xl border border-white/10 p-4">
                <p className="font-semibold">{friend.name}</p>
                <p className="text-sm text-white/50">{friend.statusMessage}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactsPage;
