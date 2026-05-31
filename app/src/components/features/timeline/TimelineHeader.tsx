import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TimelineHeaderProps {
  onCreatePost: () => void;
}

const TimelineHeader = ({ onCreatePost }: TimelineHeaderProps) => {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-2xl font-semibold">Timeline</p>
        <p className="text-sm text-muted-foreground">Catch up on the latest stories and activity.</p>
      </div>
      <Button onClick={onCreatePost} className="h-11 px-4">
        <Plus size={16} className="mr-2" /> New Post
      </Button>
    </div>
  );
};

export default TimelineHeader;
