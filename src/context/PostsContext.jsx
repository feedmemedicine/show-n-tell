import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { posts as seedPosts } from '../data/mockData';

const POSTS_KEY = 'showntell_posts';

function loadPosts() {
  try {
    const stored = localStorage.getItem(POSTS_KEY);
    if (stored != null) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const merged = [...seedPosts, ...parsed];
        return merged.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
    }
  } catch {}
  return [...seedPosts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

const PostsContext = createContext(null);

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(loadPosts);

  const getPost = useCallback(
    (id) => posts.find((p) => p.id === id),
    [posts]
  );

  const like = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p))
    );
  }, []);

  const dislike = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, dislikes: p.dislikes + 1 } : p))
    );
  }, []);

  const getPostsByIds = useCallback(
    (ids) => ids.map((id) => posts.find((p) => p.id === id)).filter(Boolean),
    [posts]
  );

  const getPostsByUser = useCallback(
    (userId) =>
      posts
        .filter((p) => p.userId === userId)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [posts]
  );

  const getPostsByFollowing = useCallback(
    (followingIds) =>
      posts
        .filter((p) => followingIds.includes(p.userId))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [posts]
  );

  const addPost = useCallback((post) => {
    const newPost = {
      ...post,
      id: `post-${Date.now()}`,
      likes: 0,
      dislikes: 0,
      createdAt: new Date().toISOString().slice(0, 19),
    };
    setPosts((prev) => {
      const next = [newPost, ...prev];
      const userPosts = next.filter((p) => p.id.startsWith('post-'));
      localStorage.setItem(POSTS_KEY, JSON.stringify(userPosts));
      return next;
    });
  }, []);

  return (
    <PostsContext.Provider
      value={{
        posts,
        getPost,
        like,
        dislike,
        getPostsByIds,
        getPostsByUser,
        getPostsByFollowing,
        addPost,
      }}
    >
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error('usePosts must be used within PostsProvider');
  return ctx;
}
