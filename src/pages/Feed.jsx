import PostCard from '../components/PostCard';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostsContext';
import { useFollows } from '../context/FollowsContext';

export default function Feed() {
  const { currentUser } = useAuth();
  const { getPostsByFollowing } = usePosts();
  const { getFollowingIds } = useFollows();

  const followingIds = getFollowingIds(currentUser?.id ?? '');
  const friendsPosts = getPostsByFollowing(followingIds);

  return (
    <div className="feed">
      <h1 className="page-title">Feed</h1>
      <p className="feed-subtitle">Posts from people you follow</p>
      {friendsPosts.length === 0 ? (
        <div className="feed-empty">
          <p>No posts from people you follow yet.</p>
          <p>
            <Link to={`/profile/${currentUser?.id}`}>Find friends</Link> or check out the{' '}
            <Link to="/showroom">Showroom</Link> to see everyone's posts.
          </p>
        </div>
      ) : (
        <div className="feed-grid">
          {friendsPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
