import { createContext, useContext, useState, useEffect } from 'react';
import { users as seedUsers } from '../data/mockData';

const STORAGE_KEY = 'showntell_user';
const SIGNUPS_KEY = 'showntell_signups';

const AuthContext = createContext(null);

function loadSignups() {
  try {
    return JSON.parse(localStorage.getItem(SIGNUPS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState(loadSignups);

  const allUsers = [...seedUsers, ...registeredUsers];

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const { userId } = JSON.parse(stored);
        const all = [...seedUsers, ...loadSignups()];
        const user = all.find((u) => u.id === userId);
        if (user) setCurrentUser(user);
      } catch (_) {}
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ userId: currentUser.id }));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(SIGNUPS_KEY, JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const login = (username, password) => {
    const user = allUsers.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );
    if (user) {
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, error: 'Username not found' };
  };

  const signUp = (displayName, username, email, password) => {
    const exists = allUsers.some(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );
    if (exists) return { success: false, error: 'Username already taken' };
    const id = `new-${Date.now()}`;
    const user = {
      id,
      username: username.trim(),
      displayName: displayName.trim(),
      email: email.trim(),
      avatar: null,
      bio: 'New member! Say hi 👋',
    };
    setRegisteredUsers((prev) => [...prev, user]);
    setCurrentUser(user);
    return { success: true };
  };

  const updateProfile = (userId, updates) => {
    const isRegistered = registeredUsers.some((u) => u.id === userId);
    if (!isRegistered) return false;
    setRegisteredUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, ...updates } : u))
    );
    if (currentUser?.id === userId) {
      setCurrentUser((u) => (u.id === userId ? { ...u, ...updates } : u));
    }
    return true;
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider
      value={{ currentUser, login, logout, signUp, updateProfile, allUsers }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
