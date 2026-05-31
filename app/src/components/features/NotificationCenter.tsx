import { Bell, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NotificationCenterProps {
  unreadCount: number;
  onClear: () => void;
}

const NotificationCenter = ({ unreadCount, onClear }: NotificationCenterProps) => {
  return (
    <div className="space-y-4 rounded-3xl border border-gray-200 bg-white p-5 shadow-lg dark:border-gray-800 dark:bg-slate-950">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Bell size={18} />
          Notifications
        </div>
        <Button variant="ghost" size="sm" onClick={onClear}>
          <X size={16} />
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">You have {unreadCount} new notifications.</p>
      <div className="rounded-2xl bg-slate-50 p-4 text-sm dark:bg-slate-900">No urgent alerts at the moment.</div>
    </div>
  );
};

export default NotificationCenter;
