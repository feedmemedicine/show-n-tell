import { Link, useSearchParams } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';
import { getAvatar } from '../utils/defaultAvatar';
import { formatNumber } from '../utils/formatNumber';

const FALLBACK_THUMB = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"%3E%3Crect fill="%23333" width="80" height="80"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-size="32"%3E📝%3C/text%3E%3C/svg%3E';
import './Leaderboard.css';

function getCurrentMonthRange() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
  return { start, end };
}

function isInCurrentMonth(dateStr) {
  const date = new Date(dateStr);
  const { start, end } = getCurrentMonthRange();
  return date >= start && date <= end;
}

function Leaderboard({ users }) {
  const [searchParams] = useSearchParams();
  const type = searchParams.get('type') || 'posts';
  const { posts } = usePosts();

  const monthlyPosts = posts.filter((p) => isInCurrentMonth(p.createdAt));
  const now = new Date();
  const monthName = now.toLocaleString('default', { month: 'long', year: 'numeric' });
  const resetDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  const sortedPosts = [...monthlyPosts]
    .map((p) => ({ ...p, score: p.likes - p.dislikes }))
    .sort((a, b) => b.score - a.score);

  const userScores = users.map((user) => {
    const userPosts = monthlyPosts.filter((p) => p.userId === user.id);
    const totalLikes = userPosts.reduce((sum, p) => sum + p.likes, 0);
    const totalDislikes = userPosts.reduce((sum, p) => sum + p.dislikes, 0);
    return { ...user, score: totalLikes - totalDislikes, postCount: userPosts.length };
  });

  const sortedUsers = [...userScores].sort((a, b) => b.score - a.score);

  const list = type === 'posts' ? sortedPosts : sortedUsers;
  const topPost = type === 'posts' && sortedPosts.length > 0 ? sortedPosts[0] : null;
  const topPostUser = topPost ? users.find((u) => u.id === topPost.userId) : null;

  return (
    <div className="leaderboard">
      {topPost && topPostUser && (
        <div className="leaderboard-top-post">
          <span className="top-post-badge">🥇 TOP POST</span>
          <Link to={`/profile/${topPostUser.id}`} className="top-post-card">
            <img src={topPost.image || topPost.thumbnail || FALLBACK_THUMB} alt="" className="top-post-image" />
            <div className="top-post-info">
              <span className="top-post-author">{topPostUser.displayName}</span>
              <span className="top-post-caption">{topPost.caption}</span>
              <span className="top-post-score">+{formatNumber(topPost.score)}</span>
            </div>
          </Link>
        </div>
      )}
      <p className="leaderboard-month">
        {monthName} · Resets {resetDate.toLocaleDateString('default', { month: 'short', day: 'numeric', year: 'numeric' })}
      </p>
      <div className="leaderboard-tabs">
        <Link to="/leaderboard" className={`tab ${type === 'posts' ? 'active' : ''}`}>
          Top Posts
        </Link>
        <Link to="/leaderboard?type=users" className={`tab ${type === 'users' ? 'active' : ''}`}>
          Top Users
        </Link>
      </div>
      <ol className="leaderboard-list">
        {list.map((item, i) => {
          const isTopPostSpotlight = type === 'posts' && i === 0 && topPost && item.id === topPost.id;
          if (isTopPostSpotlight) return null;
          const rank = i + 1;
          const isPost = type === 'posts';
          const user = isPost ? users.find((u) => u.id === item.userId) : item;
          const isTopThree = rank <= 3;
          const medals = ['🥇', '🥈', '🥉'];
          return (
            <li key={item.id} className={`leaderboard-item rank-${Math.min(rank, 3)} ${isTopThree ? 'podium' : ''}`}>
              <span className="rank">
                {isTopThree ? medals[rank - 1] : rank}
              </span>
              {isPost ? (
                <>
                  <img src={item.image || item.thumbnail || FALLBACK_THUMB} alt="" className="item-thumb" />
                  <div className="item-info">
                    <Link to={`/profile/${user.id}`} className="item-author">
                      {user.displayName}
                    </Link>
                    <span className="item-caption">{item.caption}</span>
                    <span className="item-score">+{formatNumber(item.score)}</span>
                  </div>
                </>
              ) : (
                <>
                  <Link to={`/profile/${item.id}`} className="user-entry">
                    <img src={getAvatar(item)} alt="" className="item-avatar" />
                    <span className="item-name">{item.displayName}</span>
                  </Link>
                  <span className="item-score">+{formatNumber(item.score)}</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default Leaderboard;
