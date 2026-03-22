import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useComments } from '../context/CommentsContext';
import { getAvatar } from '../utils/defaultAvatar';
import './CommentSection.css';

export default function CommentSection({ postId }) {
  const [newComment, setNewComment] = useState('');
  const { currentUser, allUsers } = useAuth();
  const { getCommentsForPost, addComment } = useComments();
  const comments = getCommentsForPost(postId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim() && currentUser) {
      addComment(postId, currentUser.id, newComment.trim());
      setNewComment('');
    }
  };

  const formatDate = (str) => {
    const d = new Date(str);
    const now = new Date();
    const diff = now - d;
    if (diff < 86400000) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return d.toLocaleDateString();
  };

  return (
    <div className="comment-section">
      {currentUser && (
        <form onSubmit={handleSubmit} className="comment-form">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="comment-input"
          />
          <button type="submit" className="comment-submit" disabled={!newComment.trim()}>
            Post
          </button>
        </form>
      )}
      <div className="comment-list">
        {comments.map((comment) => {
          const user = allUsers.find((u) => u.id === comment.userId);
          if (!user) return null;
          return (
            <div key={comment.id} className="comment">
              <Link to={`/profile/${user.id}`}>
                <img src={getAvatar(user)} alt="" className="comment-avatar" />
              </Link>
              <div className="comment-body">
                <div className="comment-meta">
                  <Link to={`/profile/${user.id}`} className="comment-author">
                    {user.displayName}
                  </Link>
                  <span className="comment-time">{formatDate(comment.createdAt)}</span>
                </div>
                <p className="comment-text">{comment.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
