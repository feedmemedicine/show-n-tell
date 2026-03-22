import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFollows } from '../context/FollowsContext';
import { getAvatar } from '../utils/defaultAvatar';
import './SearchFriendsSection.css';

export default function SearchFriendsSection({ currentUser, allUsers }) {
  const [query, setQuery] = useState('');
  const { getFollowingIds, isFollowing, follow, unfollow } = useFollows();

  const others = allUsers.filter((u) => u.id !== currentUser?.id);
  const filtered = query.trim()
    ? others.filter(
        (u) =>
          u.username.toLowerCase().includes(query.toLowerCase()) ||
          u.displayName.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="search-friends-section">
      <h2 className="section-title">Search Friends</h2>
      <div className="search-friends-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search by name or username..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-friends-input"
        />
      </div>
      {query.trim() && (
        <div className="search-friends-results">
          {filtered.length === 0 ? (
            <p className="search-friends-empty">No users match your search.</p>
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
                    <button
                      type="button"
                      className={`search-friend-follow-btn ${amIFollowing ? 'following' : ''}`}
                      onClick={() => amIFollowing ? unfollow(currentUser.id, user.id) : follow(currentUser.id, user.id)}
                    >
                      {amIFollowing ? 'Unfollow' : 'Follow'}
                    </button>
                    <Link to={`/messages/${user.id}`} className="search-friend-message-btn">
                      Message
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
