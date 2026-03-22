import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import UserProfileSection from './UserProfileSection';
import CreatePostModal from './CreatePostModal';
import './Header.css';

export default function Header() {
  const { currentUser } = useAuth();
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <header className="header">
      <Link to="/" className="logo">
        <span className="logo-icon">📸</span>
        <span className="logo-text">Show n Tell</span>
      </Link>
      <nav className="nav">
        {currentUser ? (
          <>
            <button
              type="button"
              className="nav-link nav-link-create"
              onClick={() => setCreateOpen(true)}
              aria-label="Create post"
            >
              + Create
            </button>
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>Feed</NavLink>
            <NavLink to="/showroom" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Showroom</NavLink>
            <NavLink to="/search" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Search</NavLink>
            <NavLink to="/leaderboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Leaderboard</NavLink>
            <NavLink to="/messages" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Messages</NavLink>
            <NavLink to={`/profile/${currentUser.id}`} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Profile</NavLink>
            <UserProfileSection />
            <CreatePostModal isOpen={createOpen} onClose={() => setCreateOpen(false)} />
          </>
        ) : (
          <>
            <NavLink to="/login" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Log in</NavLink>
            <NavLink to="/signup" className="nav-link nav-link-cta">Sign up</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
