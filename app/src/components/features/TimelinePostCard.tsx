import { Heart, MessageCircle, Share2 } from 'lucide-react';
import type { TimelinePost, User } from '@/types';

interface TimelinePostCardProps {
  post: TimelinePost;
  author: User;
}

const TimelinePostCard = ({ post, author }: TimelinePostCardProps) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <img src={author.avatar} alt={author.name} className="h-12 w-12 rounded-full object-cover" />
        <div>
          <p className="font-semibold">{author.name}</p>
          <p className="text-sm text-muted-foreground">{post.timestamp.toLocaleDateString()}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-6">{post.content}</p>
      {post.images.length > 0 && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {post.images.map((image) => (
            <img key={image} src={image} alt="Post image" className="h-44 w-full rounded-3xl object-cover" />
          ))}
        </div>
      )}
      <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
        <span>{post.likes.length} likes</span>
        <div className="flex items-center gap-4">
          <button type="button" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary">
            <Heart size={16} /> Like
          </button>
          <button type="button" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary">
            <MessageCircle size={16} /> Comment
          </button>
          <button type="button" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary">
            <Share2 size={16} /> Share
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimelinePostCard;
