import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getAvatar } from '../utils/defaultAvatar';
import './FriendsList.css';

export default function FriendsList({ followerIds, followingIds, allUsers }) {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('followers');
  const list = tab === 'followers' ? followerIds : followingIds;
  const friendUsers = (allUsers || []).filter((u) => list.includes(u.id));
  const filtered = friendUsers.filter(
    (u) =>
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.displayName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="friends-list">
      <div className="friends-header">
        <div className="friends-tabs">
          <button
            className={`friends-tab ${tab === 'followers' ? 'active' : ''}`}
            onClick={() => setTab('followers')}
          >
            Followers <span className="count">{followerIds.length}</span>
          </button>
          <button
            className={`friends-tab ${tab === 'following' ? 'active' : ''}`}
            onClick={() => setTab('following')}
          >
            Following <span className="count">{followingIds.length}</span>
          </button>
        </div>
        <div className="friends-search">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search friends..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
      </div>
      <div className="friends-items">
        {filtered.length === 0 ? (
          <p className="friends-empty">
            {search ? 'No friends match your search.' : `No ${tab} yet.`}
          </p>
        ) : (
          filtered.map((user) => (
            <Link key={user.id} to={`/profile/${user.id}`} className="friend-item">
              <img src={getAvatar(user)} alt="" className="friend-avatar" />
              <div className="friend-info">
                <span className="friend-name">{user.displayName}</span>
                <span className="friend-username">@{user.username}</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
