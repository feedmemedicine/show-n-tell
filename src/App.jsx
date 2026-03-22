import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MessagesProvider } from './context/MessagesContext';
import { ShopProvider } from './context/ShopContext';
import { PostsProvider } from './context/PostsContext';
import { CommentsProvider } from './context/CommentsContext';
import { FollowsProvider } from './context/FollowsContext';
import ErrorBoundary from './components/ErrorBoundary';
import Header from './components/Header';
import Feed from './pages/Feed';
import SearchFriends from './pages/SearchFriends';
import Showroom from './pages/Showroom';
import Profiles from './pages/Profiles';
import Profile from './pages/Profile';
import LeaderboardPage from './pages/LeaderboardPage';
import Messages from './pages/Messages';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import './App.css';

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" replace />;
  return children;
}

function AppContent() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Feed />
              </ProtectedRoute>
            }
          />
          <Route
            path="/showroom"
            element={
              <ProtectedRoute>
                <Showroom />
              </ProtectedRoute>
            }
          />
          <Route
            path="/leaderboard"
            element={
              <ProtectedRoute>
                <LeaderboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profiles"
            element={
              <ProtectedRoute>
                <Profiles />
              </ProtectedRoute>
            }
          />
          <Route
            path="/search"
            element={
              <ProtectedRoute>
                <SearchFriends />
              </ProtectedRoute>
            }
          />
          <Route
            path="/messages"
            element={
              <ProtectedRoute>
                <Messages />
              </ProtectedRoute>
            }
          />
          <Route
            path="/messages/:userId"
            element={
              <ProtectedRoute>
                <Messages />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile/:id"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <MessagesProvider>
            <FollowsProvider>
              <PostsProvider>
                <CommentsProvider>
                  <ShopProvider>
                    <AppContent />
                  </ShopProvider>
                </CommentsProvider>
              </PostsProvider>
            </FollowsProvider>
          </MessagesProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
