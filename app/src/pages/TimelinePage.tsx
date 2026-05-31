import { useMemo, useState } from 'react';
import { useUsersMap } from '@/hooks/useUsersMap';
import { useFriends } from '@/hooks/useFriends';
import TimelineHeader from '@/components/features/timeline/TimelineHeader';
import PostFilter from '@/components/features/timeline/PostFilter';
import CreatePostModal from '@/components/features/timeline/CreatePostModal';
import TimelinePostCard from '@/components/features/TimelinePostCard';
import type { TimelinePost } from '@/types';
import { auth } from '@/lib/firebase';

const initialPosts: TimelinePost[] = [
  {
    id: 'post-1',
    userId: 'user-2',
    content: 'Just released a new track — feel the neon beats!',
    images: ['/avatar-2.png'],
    likes: ['user-1'],
    imageCaptions: ['Late night vibes'],
    comments: [],
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    visibility: 'public',
  },
  {
    id: 'post-2',
    userId: 'user-3',
    content: 'Staying cozy during the weekend with some great tunes.',
    images: [],
    likes: [],
    imageCaptions: [],
    comments: [],
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
    visibility: 'friends',
  },
];

const TimelinePage = () => {
  const { usersMap } = useUsersMap();
  const { blockedUsers, savedPosts } = useFriends();
  const [posts, setPosts] = useState<TimelinePost[]>(initialPosts);
  const [showNewPost, setShowNewPost] = useState(false);
  const [filter, setFilter] = useState<'all' | 'mine' | 'saved'>('all');
  const [search, setSearch] = useState('');
  const currentUserId = auth.currentUser?.uid ?? 'user-1';

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      if (blockedUsers.includes(post.userId)) return false;
      if (filter === 'mine' && post.userId !== currentUserId) return false;
      if (filter === 'saved' && !savedPosts.includes(post.id)) return false;
      if (search && !post.content.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [posts, filter, search, currentUserId, blockedUsers, savedPosts]);

  const handleCreatePost = (content: string) => {
    const newPost: TimelinePost = {
      id: `post-${Date.now()}`,
      userId: currentUserId,
      content,
      images: [],
      likes: [],
      imageCaptions: [],
      comments: [],
      timestamp: new Date(),
      visibility: 'public',
    };
    setPosts((current) => [newPost, ...current]);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="px-5 pt-12 pb-4">
        <TimelineHeader onCreatePost={() => setShowNewPost(true)} />
      </div>

      <div className="px-5 pb-24">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <PostFilter selected={filter} onSelect={setFilter} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search timeline"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none sm:w-auto"
          />
        </div>

        <div className="space-y-6">
          {filteredPosts.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/60">
              No posts found.
            </div>
          ) : (
            filteredPosts.map((post) => {
              const author = usersMap[post.userId] ?? { id: post.userId, name: 'Unknown', avatar: '/logo.jpg' };
              return <TimelinePostCard key={post.id} post={post} author={author} />;
            })
          )}
        </div>
      </div>

      {showNewPost && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-slate-950 p-6 shadow-xl">
            <CreatePostModal isOpen={showNewPost} onClose={() => setShowNewPost(false)} onCreate={handleCreatePost} />
          </div>
        </div>
      )}
    </div>
  );
};

export default TimelinePage;
