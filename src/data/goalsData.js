// Monthly goals — scaled for ~100k engagement (1000 likes, 100 dislikes, 900 score)

export const monthlyGoals = [
  {
    id: 'goal-score-5000',
    name: 'Score Hunter',
    description: 'Reach 5,000+ total score this month',
    icon: '🎯',
    requirement: { type: 'score', value: 5000 },
    reward: 'Exclusive Score Badge',
    rewardIcon: '⭐',
  },
  {
    id: 'goal-top-10',
    name: 'Top 10 Finisher',
    description: 'Finish in the top 10 on the leaderboard',
    icon: '🏆',
    requirement: { type: 'rank', maxRank: 10 },
    reward: 'Top 10 Frame (1 month)',
    rewardIcon: '✨',
  },
  {
    id: 'goal-likes-500',
    name: 'Crowd Favorite',
    description: 'Get 500+ total likes on your posts',
    icon: '❤️',
    requirement: { type: 'likes', value: 500 },
    reward: 'Popular Creator Badge',
    rewardIcon: '🔥',
  },
  {
    id: 'goal-posts-3',
    name: 'Active Creator',
    description: 'Post at least 3 times this month',
    icon: '📸',
    requirement: { type: 'posts', value: 3 },
    reward: 'Creator Badge',
    rewardIcon: '📷',
  },
  {
    id: 'goal-score-20000',
    name: 'Elite Scorer',
    description: 'Reach 20,000+ total score this month',
    icon: '💎',
    requirement: { type: 'score', value: 20000 },
    reward: 'Elite Frame + Badge',
    rewardIcon: '💫',
  },
];
