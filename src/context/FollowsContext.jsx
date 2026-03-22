import { createContext, useContext, useState, useCallback } from 'react';
import { follows as seedFollows } from '../data/mockData';

const FOLLOWS_KEY = 'showntell_follows';

function loadFollows() {
  try {
    const stored = localStorage.getItem(FOLLOWS_KEY);
    if (stored != null) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return seedFollows;
}

const FollowsContext = createContext(null);

export function FollowsProvider({ children }) {
  const [follows, setFollows] = useState(loadFollows);

  const follow = useCallback((followerId, followingId) => {
    setFollows((prev) => {
      const exists = prev.some(
        (f) => f.followerId === followerId && f.followingId === followingId
      );
      if (exists) return prev;
      const next = [...prev, { followerId, followingId }];
      localStorage.setItem(FOLLOWS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const unfollow = useCallback((followerId, followingId) => {
    setFollows((prev) => {
      const next = prev.filter(
        (f) => !(f.followerId === followerId && f.followingId === followingId)
      );
      localStorage.setItem(FOLLOWS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isFollowing = useCallback(
    (followerId, followingId) =>
      follows.some(
        (f) => f.followerId === followerId && f.followingId === followingId
      ),
    [follows]
  );

  const getFollowerIds = useCallback(
    (followingId) =>
      follows.filter((f) => f.followingId === followingId).map((f) => f.followerId),
    [follows]
  );

  const getFollowingIds = useCallback(
    (followerId) =>
      follows.filter((f) => f.followerId === followerId).map((f) => f.followingId),
    [follows]
  );

  return (
    <FollowsContext.Provider
      value={{
        follows,
        follow,
        unfollow,
        isFollowing,
        getFollowerIds,
        getFollowingIds,
      }}
    >
      {children}
    </FollowsContext.Provider>
  );
}

export function useFollows() {
  const ctx = useContext(FollowsContext);
  if (!ctx) throw new Error('useFollows must be used within FollowsProvider');
  return ctx;
}
