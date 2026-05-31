import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (content: string) => void;
}

const CreatePostModal = ({ isOpen, onClose, onCreate }: CreatePostModalProps) => {
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    if (!content.trim()) return;
    onCreate(content);
    setContent('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Timeline Post</DialogTitle>
          <DialogDescription>Share an update with your friends.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Input value={content} onChange={(event) => setContent(event.target.value)} placeholder="What’s on your mind?" />
          <Textarea value={content} onChange={(event) => setContent(event.target.value)} placeholder="Write your story..." className="min-h-[140px]" />
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit}>Post</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreatePostModal;
