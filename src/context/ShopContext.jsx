import { createContext, useContext, useState, useEffect } from 'react';
import { usePosts } from './PostsContext';
import { shopItems } from '../data/shopData';
import { monthlyGoals } from '../data/goalsData';

const EQUIPPED_KEY = 'showntell_equipped';

const ShopContext = createContext(null);

export function isInCurrentMonth(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
  return date >= start && date <= end;
}

function getUserRank(userId, allUsers, posts) {
  if (!allUsers?.length || !posts?.length) return 999;
  const monthlyPosts = posts.filter((p) => isInCurrentMonth(p.createdAt));
  const userScores = allUsers.map((u) => {
    const userPosts = monthlyPosts.filter((p) => p.userId === u.id);
    const totalLikes = userPosts.reduce((sum, p) => sum + p.likes, 0);
    const totalDislikes = userPosts.reduce((sum, p) => sum + p.dislikes, 0);
    return { id: u.id, score: totalLikes - totalDislikes };
  });
  const sorted = [...userScores].sort((a, b) => b.score - a.score);
  const idx = sorted.findIndex((s) => s.id === userId);
  return idx >= 0 ? idx + 1 : 999;
}

function getMonthlyStats(userId, posts) {
  if (!posts?.length) return { score: 0, likes: 0, posts: 0, rank: 999 };
  const monthPosts = posts.filter((p) => p.userId === userId && isInCurrentMonth(p.createdAt));
  const totalLikes = monthPosts.reduce((sum, p) => sum + p.likes, 0);
  const totalDislikes = monthPosts.reduce((sum, p) => sum + p.dislikes, 0);
  const score = totalLikes - totalDislikes;
  const rank = 999; // Will be computed with allUsers
  return { score, likes: totalLikes, posts: monthPosts.length, rank };
}

function checkGoal(goal, userId, allUsers, posts) {
  const stats = getMonthlyStats(userId, posts);
  stats.rank = getUserRank(userId, allUsers, posts);

  const { type, value, maxRank } = goal.requirement;
  if (type === 'score') return stats.score >= value;
  if (type === 'rank') return stats.rank <= maxRank;
  if (type === 'likes') return stats.likes >= value;
  if (type === 'posts') return stats.posts >= value;
  return false;
}

export function ShopProvider({ children }) {
  const { posts } = usePosts();
  const [equipped, setEquipped] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(EQUIPPED_KEY) || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(EQUIPPED_KEY, JSON.stringify(equipped));
  }, [equipped]);

  const equip = (userId, itemId) => {
    setEquipped((prev) => ({ ...prev, [userId]: itemId }));
  };

  const unequip = (userId) => {
    setEquipped((prev) => {
      const next = { ...prev };
      delete next[userId];
      return next;
    });
  };

  const getEquipped = (userId) => equipped[userId] || null;

  const isUnlocked = () => true; // All unlocked for now (dev mode)

  const getMonthlyStatsForUser = (userId) => getMonthlyStats(userId, posts);

  const getRankForUser = (userId, allUsers) => getUserRank(userId, allUsers, posts);

  const isGoalAchieved = (goalId, userId, allUsers = []) => {
    const goal = monthlyGoals.find((g) => g.id === goalId);
    return goal ? checkGoal(goal, userId, allUsers, posts) : false;
  };

  return (
    <ShopContext.Provider
      value={{
        shopItems,
        equipped,
        equip,
        unequip,
        getEquipped,
        isUnlocked,
        getRankForUser,
        monthlyGoals,
        getMonthlyStatsForUser,
        isGoalAchieved,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}
