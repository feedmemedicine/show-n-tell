import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFollows } from '../context/FollowsContext';
import { getAvatar } from '../utils/defaultAvatar';
import './SearchFriends.css';

export default function SearchFriends() {
  const [query, setQuery] = useState('');
  const { currentUser, allUsers } = useAuth();
  const { getFollowingIds, isFollowing, follow, unfollow } = useFollows();
  const followingIds = getFollowingIds(currentUser?.id ?? '');

  const others = allUsers.filter((u) => u.id !== currentUser?.id);
  const filtered = query.trim()
    ? others.filter(
        (u) =>
          u.username.toLowerCase().includes(query.toLowerCase()) ||
          u.displayName.toLowerCase().includes(query.toLowerCase())
      )
    : others;

  return (
    <div className="search-friends-page">
      <h1 className="page-title">Search Friends</h1>
      <div className="search-friends-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search by name or username..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-friends-input"
          autoFocus
        />
      </div>
      <div className="search-friends-results">
        {filtered.length === 0 ? (
          <p className="search-friends-empty">
            {query ? 'No users match your search.' : 'No users to show.'}
          </p>
        ) : (
          filtered.map((user) => {
            const amIFollowing = isFollowing(currentUser?.id ?? '', user.id);
            return (
              <div key={user.id} className="search-friend-item">
                <Link to={`/profile/${user.id}`} className="search-friend-link">
                  <img src={getAvatar(user)} alt="" className="search-friend-avatar" />
                  <div className="search-friend-info">
                    <span className="search-friend-name">{user.displayName}</span>
                    <span className="search-friend-username">@{user.username}</span>
                  </div>
                </Link>
                <div className="search-friend-actions">
                  {currentUser?.id !== user.id && (
                    <button
                      type="button"
                      className={`search-friend-follow-btn ${amIFollowing ? 'following' : ''}`}
                      onClick={() => amIFollowing ? unfollow(currentUser.id, user.id) : follow(currentUser.id, user.id)}
                    >
                      {amIFollowing ? 'Unfollow' : 'Follow'}
                    </button>
                  )}
                  <Link to={`/messages/${user.id}`} className="search-friend-message-btn">
                    Message
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
