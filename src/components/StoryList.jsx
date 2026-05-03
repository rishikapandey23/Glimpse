import React from 'react';
import './StoryList.css';

const StoryList = ({ users, viewedUserIds, onUserClick }) => {
  return (
    <div className="story-list-container">
      <div className="story-list">
        {users.map((user) => {
          const isViewed = viewedUserIds.has(user.id);
          return (
            <div 
              key={user.id} 
              className={`story-item ${isViewed ? 'viewed' : ''}`}
              onClick={() => onUserClick(user.id)}
            >
              <div className="story-avatar-container">
                <img src={user.avatar} alt={user.name} className="story-avatar" />
              </div>
              <span className="story-username">{user.name.split(' ')[0]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StoryList;
