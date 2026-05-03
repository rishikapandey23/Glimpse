import React, { useState, useEffect, useCallback } from 'react';
import StoryProgress from './StoryProgress';
import './StoryViewer.css';

const STORY_DURATION = 5000;

const StoryViewer = ({ users, initialUserIndex, onClose, onUserViewed }) => {
  const [userIndex, setUserIndex] = useState(initialUserIndex);
  const [storyIndex, setStoryIndex] = useState(0);
  const [loadedStoryId, setLoadedStoryId] = useState(null);

  const currentUser = users[userIndex];
  const stories = currentUser?.stories || [];
  const currentStory = stories[storyIndex];

  const isLoaded = currentStory && loadedStoryId === currentStory.id;

  const handleNext = useCallback(() => {
    if (storyIndex < stories.length - 1) {
      setStoryIndex(prev => prev + 1);
    } else if (userIndex < users.length - 1) {
      setUserIndex(prev => prev + 1);
      setStoryIndex(0);
    } else {
      onClose();
    }
  }, [storyIndex, userIndex, stories.length, users.length, onClose]);

  const handlePrev = useCallback(() => {
    if (storyIndex > 0) {
      setStoryIndex(prev => prev - 1);
    } else if (userIndex > 0) {
      setUserIndex(prev => prev - 1);
      setStoryIndex(users[userIndex - 1].stories.length - 1);
    } else {
      onClose();
    }
  }, [storyIndex, userIndex, users, onClose]);

  useEffect(() => {
    if (storyIndex === stories.length - 1) {
      if (onUserViewed) onUserViewed(currentUser.id);
    }
  }, [storyIndex, stories.length, currentUser.id, onUserViewed]);

  useEffect(() => {
    if (!isLoaded) return;
    const timer = setTimeout(() => {
      handleNext();
    }, STORY_DURATION);

    return () => clearTimeout(timer);
  }, [storyIndex, userIndex, handleNext, isLoaded]);

  if (!currentStory) return null;

  return (
    <div className="story-viewer">
      <div className="story-viewer-content">
        {!isLoaded && <div className="loading-spinner"></div>}
        
        <img 
          key={currentStory.id} 
          src={currentStory.imageUrl} 
          alt="story" 
          className={`story-image ${isLoaded ? 'loaded' : ''}`}
          onLoad={() => setLoadedStoryId(currentStory.id)}
        />
        
        <div className="story-viewer-overlay">
          <StoryProgress 
            storiesCount={stories.length} 
            currentIndex={storyIndex} 
            duration={STORY_DURATION}
            isLoaded={isLoaded}
          />
          
          <div className="story-header" style={{zIndex: 20}}>
            <div className="story-user-info">
              <img src={currentUser.avatar} alt="avatar" className="story-user-avatar" />
              <div className="story-user-text">
                 <span className="story-username-viewer">{currentUser.name}</span>
                 <span className="story-time">2h</span>
              </div>
            </div>
            <button className="story-close-btn" onClick={onClose}>✕</button>
          </div>

          <div className="story-tap-zones">
            <div className="tap-zone left" onClick={handlePrev}></div>
            <div className="tap-zone right" onClick={handleNext}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryViewer;
