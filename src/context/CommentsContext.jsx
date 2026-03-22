import { createContext, useContext, useState, useCallback } from 'react';
import { comments as seedComments } from '../data/mockData';

const COMMENTS_KEY = 'showntell_comments';

function loadComments() {
  try {
    const stored = localStorage.getItem(COMMENTS_KEY);
    if (stored != null) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        const seedIds = new Set(seedComments.map((c) => c.id));
        const userComments = parsed.filter((c) => !seedIds.has(c.id));
        return [...seedComments, ...userComments];
      }
    }
  } catch {}
  return seedComments;
}

const CommentsContext = createContext(null);

export function CommentsProvider({ children }) {
  const [comments, setComments] = useState(loadComments);

  const addComment = useCallback((postId, userId, text) => {
    const newComment = {
      id: `comment-${Date.now()}`,
      postId,
      userId,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };
    setComments((prev) => {
      const next = [...prev, newComment];
      const seedIds = new Set(seedComments.map((s) => s.id));
      const userComments = next.filter((c) => !seedIds.has(c.id));
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(userComments));
      return next;
    });
  }, []);

  const getCommentsForPost = useCallback(
    (postId) =>
      comments
        .filter((c) => c.postId === postId)
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    [comments]
  );

  return (
    <CommentsContext.Provider value={{ comments, addComment, getCommentsForPost }}>
      {children}
    </CommentsContext.Provider>
  );
}

export function useComments() {
  const ctx = useContext(CommentsContext);
  if (!ctx) throw new Error('useComments must be used within CommentsProvider');
  return ctx;
}
