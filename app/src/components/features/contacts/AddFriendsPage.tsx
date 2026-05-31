import { UserPlus, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { User } from '@/types';

interface AddFriendsPageProps {
  requests: User[];
  favourites: User[];
  friends: User[];
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
}

const AddFriendsPage = ({ requests, favourites, friends, onAccept, onReject }: AddFriendsPageProps) => {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-slate-950">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold">Friend requests</p>
            <p className="text-sm text-muted-foreground">Manage incoming requests.</p>
          </div>
        </div>
        <div className="mt-4 space-y-3">
          {requests.length === 0 ? (
            <p className="text-sm text-muted-foreground">No pending requests.</p>
          ) : (
            requests.map((request) => (
              <div key={request.id} className="flex items-center justify-between gap-3 rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
                <div>
                  <p className="font-semibold">{request.name}</p>
                  <p className="text-sm text-muted-foreground">{request.statusMessage}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="secondary" onClick={() => onReject?.(request.id)}>
                    <X size={14} />
                  </Button>
                  <Button size="sm" onClick={() => onAccept?.(request.id)}>
                    <Check size={14} />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
      <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-slate-950">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-semibold">Friends & favorites</p>
            <p className="text-sm text-muted-foreground">Quick access to your favorite connections.</p>
          </div>
          <Button variant="outline" size="sm">
            <UserPlus size={16} /> Add
          </Button>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {favourites.map((friend) => (
            <div key={friend.id} className="rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="font-semibold">{friend.name}</p>
              <p className="text-sm text-muted-foreground">{friend.statusMessage}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-slate-950">
        <p className="text-lg font-semibold">All friends</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {friends.map((friend) => (
            <div key={friend.id} className="rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="font-semibold">{friend.name}</p>
              <p className="text-sm text-muted-foreground">{friend.statusMessage}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AddFriendsPage;
