import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { User } from '@/types';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: User;
  onUpdate: (updates: Partial<User>) => void;
}

const EditProfileModal = ({ isOpen, onClose, profile, onUpdate }: EditProfileModalProps) => {
  const [name, setName] = useState(profile.name);
  const [displayName, setDisplayName] = useState(profile.displayName ?? profile.name);
  const [username, setUsername] = useState(profile.username ?? '');
  const [statusMessage, setStatusMessage] = useState(profile.statusMessage ?? '');
  const [about, setAbout] = useState(profile.about ?? '');
  const [avatar, setAvatar] = useState(profile.avatar);
  const [coverImage, setCoverImage] = useState(profile.coverImage ?? '');

  const handleSave = () => {
    onUpdate({ name, displayName, username, statusMessage, about, avatar, coverImage });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>Update your name and status.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Display name" />
          <Input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Username (unique)" />
          <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Full name" />
          <Input value={avatar} onChange={(event) => setAvatar(event.target.value)} placeholder="Avatar image URL" />
          <Input value={coverImage} onChange={(event) => setCoverImage(event.target.value)} placeholder="Cover image URL" />
          <Textarea value={statusMessage} onChange={(event) => setStatusMessage(event.target.value)} placeholder="Status message" className="min-h-[120px]" />
          <Textarea value={about} onChange={(event) => setAbout(event.target.value)} placeholder="About / bio" className="min-h-[120px]" />
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfileModal;
