import { useState } from 'react';
import { Link } from 'react-router-dom';
import CommentSection from './CommentSection';
import VerificationBadge from './VerificationBadge';
import { useAuth } from '../context/AuthContext';
import { getAvatar } from '../utils/defaultAvatar';
import { useShop } from '../context/ShopContext';
import { usePosts } from '../context/PostsContext';
import { useComments } from '../context/CommentsContext';
import { formatNumber } from '../utils/formatNumber';
import './PostCard.css';

export default function PostCard({ post }) {
  const [showComments, setShowComments] = useState(false);
  const { allUsers } = useAuth();
  const { getEquipped, shopItems, getRankForUser } = useShop();
  const { like, dislike } = usePosts();
  const { getCommentsForPost } = useComments();
  const user = allUsers.find((u) => u.id === post.userId);
  const authorRank = getRankForUser(post.userId, allUsers);
  const postComments = getCommentsForPost(post.id);
  const equippedItem = shopItems.find((i) => i.id === getEquipped(post.userId));

  const score = post.likes - post.dislikes;

  return (
    <article
      className={`post-card ${equippedItem?.rgbClass || ''}`}
      style={equippedItem?.postCardStyle || undefined}
    >
      <div className="post-header">
        <Link to={`/profile/${user?.id}`} className="post-author">
          <span className="post-avatar-wrap">
            <img src={getAvatar(user)} alt={user?.displayName ?? ''} className="post-avatar" />
            <VerificationBadge rank={authorRank} className="verified-badge-sm" />
          </span>
          <div>
            <span className="post-display-name">{user?.displayName}</span>
            <span className="post-username">@{user?.username}</span>
          </div>
        </Link>
      </div>
      {post.type === 'tell' ? (
        <div className="post-tell-wrap">
          <p className="post-tell-text">{post.text}</p>
        </div>
      ) : (
        <div
          className={`post-image-wrap ${equippedItem?.rgbClass || ''}`}
          style={equippedItem?.photoFrameStyle || undefined}
        >
          {post.type === 'video' ? (
            <video
              src={post.video}
              poster={post.thumbnail}
              controls
              className="post-video"
              playsInline
              preload="metadata"
              disablePictureInPicture
            />
          ) : (
            <img src={post.image} alt={post.caption ?? ''} className="post-image" loading="lazy" />
          )}
        </div>
      )}
      {post.caption && <p className="post-caption">{post.caption}</p>}
      <div className="post-actions">
        <button
          className={`action-btn like ${post.userLiked ? 'active' : ''}`}
          onClick={() => like(post.id)}
          aria-label="Like"
          type="button"
        >
          <span className="action-icon">👍</span>
          <span>{formatNumber(post.likes)}</span>
        </button>
        <button
          className={`action-btn dislike ${post.userDisliked ? 'active' : ''}`}
          onClick={() => dislike(post.id)}
          aria-label="Dislike"
          type="button"
        >
          <span className="action-icon">👎</span>
          <span>{formatNumber(post.dislikes)}</span>
        </button>
        <span className="post-score">Score: {formatNumber(score)}</span>
        <button
          className={`action-btn comment ${showComments ? 'active' : ''}`}
          onClick={() => setShowComments(!showComments)}
          aria-label="Toggle comments"
          type="button"
        >
          <span className="action-icon">💬</span>
          <span>{postComments.length}</span>
        </button>
      </div>
      {showComments && (
        <CommentSection postId={post.id} />
      )}
    </article>
  );
}
