import { Link } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import VerificationBadge from './VerificationBadge';
import { getAvatar } from '../utils/defaultAvatar';
import { formatNumber } from '../utils/formatNumber';
import './ProfileCard.css';

export default function ProfileCard({ user }) {
  const { allUsers } = useAuth();
  const { getPostsByUser } = usePosts();
  const { getRankForUser } = useShop();
  const userPosts = getPostsByUser(user.id);
  const rank = getRankForUser(user.id, allUsers);
  const totalLikes = userPosts.reduce((sum, p) => sum + p.likes, 0);
  const totalDislikes = userPosts.reduce((sum, p) => sum + p.dislikes, 0);
  const score = totalLikes - totalDislikes;

  return (
    <Link to={`/profile/${user.id}`} className="profile-card">
      <span className="profile-card-avatar-wrap">
        <img src={getAvatar(user)} alt={user.displayName} className="profile-card-avatar" />
        <VerificationBadge rank={rank} />
      </span>
      <div className="profile-card-info">
        <h3 className="profile-card-name">{user.displayName}</h3>
        <p className="profile-card-username">@{user.username}</p>
        <p className="profile-card-bio">{user.bio}</p>
        <div className="profile-card-stats">
          <span>{userPosts.length} posts</span>
          <span className="score">+{formatNumber(score)} score</span>
        </div>
      </div>
    </Link>
  );
}
