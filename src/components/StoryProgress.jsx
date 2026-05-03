import React from 'react';
import './StoryProgress.css';

const StoryProgress = ({ storiesCount, currentIndex, duration, isLoaded }) => {
  return (
    <div className="story-progress-container">
      {Array.from({ length: storiesCount }).map((_, index) => {
        let status = 'pending';
        if (index < currentIndex) status = 'completed';
        if (index === currentIndex) status = 'active';

        return (
          <div key={index} className="story-progress-segment">
            <div 
              className={`story-progress-fill ${status}`}
              style={{
                animationDuration: status === 'active' ? `${duration}ms` : '0ms',
                animationPlayState: (status === 'active' && !isLoaded) ? 'paused' : 'running'
              }}
            ></div>
          </div>
        );
      })}
    </div>
  );
};

export default StoryProgress;
