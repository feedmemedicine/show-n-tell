import Leaderboard from '../components/Leaderboard';
import { useAuth } from '../context/AuthContext';

export default function LeaderboardPage() {
  const { allUsers } = useAuth();
  return (
    <div className="leaderboard-page">
      <h1 className="page-title">Leaderboard</h1>
      <p className="leaderboard-page-subtitle">Monthly rankings — resets at the start of each month</p>
      <Leaderboard users={allUsers} />
    </div>
  );
}
