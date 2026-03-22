import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import VerificationBadge from './VerificationBadge';
import { getAvatar } from '../utils/defaultAvatar';
import './UserProfileSection.css';

export default function UserProfileSection() {
  const [open, setOpen] = useState(false);
  const { currentUser, logout, allUsers } = useAuth();
  const { getRankForUser } = useShop();
  const navigate = useNavigate();

  if (!currentUser) return null;

  const user = currentUser;
  const rank = getRankForUser(user.id, allUsers);

  const handleLogout = () => {
    setOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <div className="user-profile-section">
      <button
        className="user-profile-trigger"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <span className="user-avatar-wrap">
          <img src={getAvatar(user)} alt={user.displayName} className="user-avatar" />
          <VerificationBadge rank={rank} className="verified-badge-sm" />
        </span>
        <span className="user-name">{user.displayName}</span>
        <span className="dropdown-arrow">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <>
          <div className="dropdown-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="user-profile-dropdown">
            <div className="dropdown-header">
              <span className="dropdown-avatar-wrap">
                <img src={getAvatar(user)} alt="" className="dropdown-avatar" />
                <VerificationBadge rank={rank} className="verified-badge-sm" />
              </span>
              <div>
                <p className="dropdown-display-name">{user.displayName}</p>
                <p className="dropdown-username">@{user.username}</p>
              </div>
            </div>
            <nav className="dropdown-nav">
              <Link to={`/profile/${user.id}`} className="dropdown-link" onClick={() => setOpen(false)}>
                View Profile
              </Link>
              <Link to="/messages" className="dropdown-link" onClick={() => setOpen(false)}>
                Messages
              </Link>
              <Link to={`/profile/${user.id}`} className="dropdown-link" onClick={() => setOpen(false)}>
                Search Friends
              </Link>
              <Link to="/profiles" className="dropdown-link" onClick={() => setOpen(false)}>
                Explore Profiles
              </Link>
              <button type="button" className="dropdown-link dropdown-logout" onClick={handleLogout}>
                Log out
              </button>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
