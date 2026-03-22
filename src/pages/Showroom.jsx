import { useState } from 'react';
import PostCard from '../components/PostCard';
import { usePosts } from '../context/PostsContext';
import './Showroom.css';

export default function Showroom() {
  const [tab, setTab] = useState('show');
  const { posts } = usePosts();

  const filtered = [...posts].filter((p) => {
    const type = p.type || 'photo';
    if (tab === 'show') return type === 'photo';
    if (tab === 'tell') return type === 'video';
    return true;
  });

  const displayPosts = [...filtered].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <div className="showroom">
      <h1 className="page-title">Showroom</h1>
      <p className="showroom-subtitle">Discover from everyone</p>
      <div className="showroom-tabs">
        <button
          className={`showroom-tab ${tab === 'show' ? 'active' : ''}`}
          onClick={() => setTab('show')}
        >
          📷 Show
        </button>
        <button
          className={`showroom-tab ${tab === 'tell' ? 'active' : ''}`}
          onClick={() => setTab('tell')}
        >
          🎬 Tell
        </button>
      </div>
      <div className="showroom-grid">
        {displayPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      {displayPosts.length === 0 && (
        <p className="showroom-empty">No {tab === 'show' ? 'photos' : 'videos'} yet.</p>
      )}
    </div>
  );
}
