import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostsContext';
import './CreatePostModal.css';

export default function CreatePostModal({ isOpen, onClose }) {
  const [type, setType] = useState('photo');
  const [imageUrl, setImageUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [caption, setCaption] = useState('');
  const { currentUser } = useAuth();
  const { addPost } = usePosts();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) return;
    if (type === 'photo' && imageUrl.trim()) {
      addPost({
        userId: currentUser.id,
        type: 'photo',
        image: imageUrl.trim(),
        caption: caption.trim() || null,
      });
    } else if (type === 'video' && videoUrl.trim()) {
      addPost({
        userId: currentUser.id,
        type: 'video',
        video: videoUrl.trim(),
        thumbnail: thumbnailUrl.trim() || videoUrl.trim(),
        caption: caption.trim() || null,
      });
    }
    setImageUrl('');
    setVideoUrl('');
    setThumbnailUrl('');
    setCaption('');
    onClose();
  };

  const handleClose = () => {
    setImageUrl('');
    setVideoUrl('');
    setThumbnailUrl('');
    setCaption('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="create-post-overlay" onClick={handleClose}>
      <div className="create-post-modal" onClick={(e) => e.stopPropagation()}>
        <div className="create-post-header">
          <h2>Create Post</h2>
          <button type="button" className="create-post-close" onClick={handleClose} aria-label="Close">
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="create-post-form">
          <div className="create-post-tabs">
            <button
              type="button"
              className={`create-post-tab ${type === 'photo' ? 'active' : ''}`}
              onClick={() => setType('photo')}
            >
              📷 Show (Photo)
            </button>
            <button
              type="button"
              className={`create-post-tab ${type === 'video' ? 'active' : ''}`}
              onClick={() => setType('video')}
            >
              🎬 Tell (Video)
            </button>
          </div>
          {type === 'photo' && (
            <div className="create-post-field">
              <label htmlFor="image-url">Image URL</label>
              <input
                id="image-url"
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                required
              />
            </div>
          )}
          {type === 'video' && (
            <>
              <div className="create-post-field">
                <label htmlFor="video-url">Video URL</label>
                <input
                  id="video-url"
                  type="url"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://..."
                  required
                />
              </div>
              <div className="create-post-field">
                <label htmlFor="thumbnail-url">Thumbnail URL (optional)</label>
                <input
                  id="thumbnail-url"
                  type="url"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  placeholder="https://..."
                />
              </div>
            </>
          )}
          <div className="create-post-field">
            <label htmlFor="caption">Caption</label>
            <input
              id="caption"
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Add a caption..."
            />
          </div>
          <div className="create-post-actions">
            <button type="button" className="create-post-cancel" onClick={handleClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="create-post-submit"
              disabled={type === 'photo' ? !imageUrl.trim() : !videoUrl.trim()}
            >
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
