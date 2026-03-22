import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { formatNumber } from '../utils/formatNumber';
import './MonthlyGoals.css';

export default function MonthlyGoals() {
  const { currentUser, allUsers } = useAuth();
  const {
    monthlyGoals,
    getMonthlyStatsForUser,
    isGoalAchieved,
  } = useShop();

  if (!currentUser) return null;

  const stats = getMonthlyStatsForUser(currentUser.id);
  const now = new Date();
  const monthName = now.toLocaleString('default', { month: 'long', year: 'numeric' });
  const resetDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  return (
    <div className="monthly-goals">
      <h2 className="goals-title">🎯 Monthly Goals</h2>
      <p className="goals-month">
        {monthName} · Rewards at month end · Resets {resetDate.toLocaleDateString('default', { month: 'short', day: 'numeric' })}
      </p>
      <div className="goals-stats">
        <span>Your score: <strong>{formatNumber(stats.score)}</strong></span>
        <span>Likes: <strong>{formatNumber(stats.likes)}</strong></span>
        <span>Posts: <strong>{stats.posts}</strong></span>
      </div>
      <div className="goals-list">
        {monthlyGoals.map((goal) => {
          const achieved = isGoalAchieved(goal.id, currentUser.id, allUsers);
          return (
            <div
              key={goal.id}
              className={`goal-item ${achieved ? 'achieved' : ''}`}
            >
              <span className="goal-icon">{goal.icon}</span>
              <div className="goal-info">
                <span className="goal-name">{goal.name}</span>
                <span className="goal-desc">{goal.description}</span>
                <span className="goal-reward">
                  {achieved ? '✓ Claimed' : `Reward: ${goal.rewardIcon} ${goal.reward}`}
                </span>
              </div>
              {achieved && <span className="goal-check">✓</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
