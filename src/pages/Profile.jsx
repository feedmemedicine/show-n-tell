import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getAvatar } from '../utils/defaultAvatar';
import { useShop } from '../context/ShopContext';
import { usePosts } from '../context/PostsContext';
import { useFollows } from '../context/FollowsContext';
import { formatNumber } from '../utils/formatNumber';
import PostCard from '../components/PostCard';
import FriendsList from '../components/FriendsList';
import VerificationBadge from '../components/VerificationBadge';
import Shop from '../components/Shop';
import MonthlyGoals from '../components/MonthlyGoals';

export default function Profile() {
  const { id } = useParams();
  const { currentUser, allUsers, updateProfile } = useAuth();
  const { getEquipped, shopItems, getRankForUser } = useShop();
  const { getPostsByUser } = usePosts();
  const { getFollowerIds, getFollowingIds, isFollowing, follow, unfollow } = useFollows();

  const equippedItem = shopItems.find((i) => i.id === getEquipped(id));
  const user = allUsers.find((u) => u.id === id);
  const userPosts = getPostsByUser(id);

  const followerIds = useMemo(() => getFollowerIds(id), [getFollowerIds, id]);
  const followingIds = useMemo(() => getFollowingIds(id), [getFollowingIds, id]);
  const amIFollowing = currentUser && id !== currentUser.id && isFollowing(currentUser.id, id);
  const followsMe = currentUser && id !== currentUser.id && followerIds.includes(currentUser.id);
  const [avatarUrl, setAvatarUrl] = useState('');
  const [showAvatarForm, setShowAvatarForm] = useState(false);

  const isOwnProfile = currentUser?.id === id;
  const isRegisteredUser = id?.startsWith?.('new-');

  if (!user) {
    return (
      <div className="profile-page">
        <p>User not found.</p>
        <Link to="/profiles">Back to Profiles</Link>
      </div>
    );
  }

  const totalLikes = userPosts.reduce((sum, p) => sum + p.likes, 0);
  const totalDislikes = userPosts.reduce((sum, p) => sum + p.dislikes, 0);
  const score = totalLikes - totalDislikes;
  const rank = getRankForUser(id, allUsers);

  const handleAvatarSubmit = (e) => {
    e.preventDefault();
    const url = avatarUrl.trim();
    if (url && updateProfile(id, { avatar: url })) {
      setAvatarUrl('');
      setShowAvatarForm(false);
    }
  };

  const handleFollowClick = () => {
    if (!currentUser || id === currentUser.id) return;
    if (amIFollowing) {
      unfollow(currentUser.id, id);
    } else {
      follow(currentUser.id, id);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-hero">
        <div
          className={`profile-avatar-wrap ${equippedItem ? 'has-frame' : ''} ${equippedItem?.rgbClass || ''}`}
          style={equippedItem?.style || undefined}
        >
          <img src={getAvatar(user)} alt={user.displayName} className="profile-avatar" />
          <VerificationBadge rank={rank} className="verified-badge-lg" />
        </div>
        <div className="profile-details">
          <div className="profile-name-row">
            <h1 className="profile-name">{user.displayName}</h1>
            {equippedItem && (
              <span className="profile-badge" title={equippedItem.name}>
                {equippedItem.icon} {equippedItem.name}
              </span>
            )}
            {currentUser && currentUser.id !== user.id && (
              <div className="profile-actions-row">
                <button
                  className={`profile-follow-btn ${amIFollowing ? 'following' : ''}`}
                  onClick={handleFollowClick}
                  type="button"
                >
                  {amIFollowing ? 'Unfollow' : followsMe ? 'Follow back' : 'Follow'}
                </button>
                <Link to={`/messages/${user.id}`} className="profile-message-btn">
                  Message
                </Link>
              </div>
            )}
          </div>
          <p className="profile-username">@{user.username}</p>
          <p className="profile-bio">{user.bio}</p>
          <div className="profile-stats">
            <span className="profile-rank">Rank #{rank}</span>
            <span>{userPosts.length} posts</span>
            <span className="profile-score">+{formatNumber(score)} score</span>
            <span>{followerIds.length} followers</span>
            <span>{followingIds.length} following</span>
          </div>
        </div>
      </div>
      {isOwnProfile && isRegisteredUser && (
        <div className="profile-avatar-edit">
          {showAvatarForm ? (
            <form onSubmit={handleAvatarSubmit} className="avatar-edit-form">
              <input
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="Enter image URL..."
                className="avatar-edit-input"
              />
              <div className="avatar-edit-actions">
                <button type="submit" className="avatar-edit-btn" disabled={!avatarUrl.trim()}>
                  Set photo
                </button>
                <button type="button" className="avatar-edit-cancel" onClick={() => setShowAvatarForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              className="avatar-edit-trigger"
              onClick={() => setShowAvatarForm(true)}
            >
              {user.avatar ? 'Change profile photo' : 'Set profile photo'}
            </button>
          )}
        </div>
      )}
      {currentUser && currentUser.id === user.id && (
        <div className="profile-three-col">
          <div className="profile-col">
            <Shop />
          </div>
          <div className="profile-col">
            <MonthlyGoals />
          </div>
        </div>
      )}
      <FriendsList
        followerIds={followerIds}
        followingIds={followingIds}
        allUsers={allUsers}
      />
      <h2 className="section-title">Posts</h2>
      <div className="profile-posts">
        {userPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
