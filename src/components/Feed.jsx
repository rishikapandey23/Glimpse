import React from 'react';
import './Feed.css';

const Feed = ({ users }) => {
  if (!users || users.length === 0) return null;

  return (
    <div className="feed-container">
      {users.map((user) => (
        <div key={`post-${user.id}`} className="feed-post">
          <div className="post-header">
            <img src={user.avatar} alt="avatar" className="post-avatar" />
            <span className="post-username">{user.name}</span>
          </div>
          <img 
            src={user.postImageUrl || `https://picsum.photos/seed/${user.id}_post/400/500`} 
            alt="post" 
            className="post-image" 
          />
          <div className="post-actions">
            <span className="action-icon">♡</span>
            <span className="action-icon">○</span>
            <span className="action-icon">➦</span>
          </div>
          <div className="post-caption">
            <strong>{user.name}</strong> Embracing the minimal aesthetic today.
          </div>
        </div>
      ))}
      <div className="feed-end">End of feed</div>
    </div>
  );
};

export default Feed;
