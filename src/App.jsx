import React, { useState, useEffect } from 'react';
import StoryList from './components/StoryList';
import StoryViewer from './components/StoryViewer';
import Feed from './components/Feed';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [viewedUserIds, setViewedUserIds] = useState(new Set());
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [viewerUsersSnapshot, setViewerUsersSnapshot] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  useEffect(() => {
    fetch('/stories.json')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("Failed to load stories", err));
  }, []);

  const sortedUsers = React.useMemo(() => {
    return [...users].sort((a, b) => {
      const aViewed = viewedUserIds.has(a.id);
      const bViewed = viewedUserIds.has(b.id);
      if (aViewed && !bViewed) return 1;
      if (!aViewed && bViewed) return -1;
      return 0;
    });
  }, [users, viewedUserIds]);

  const handleUserClick = (userId) => {
    const userToView = sortedUsers.find(u => u.id === userId);
    if (userToView?.stories?.length > 0) {
      setViewerUsersSnapshot(sortedUsers);
      setSelectedUserId(userId);
    }
  };

  const handleUserViewed = (userId) => {
    setViewedUserIds(prev => {
      const next = new Set(prev);
      next.add(userId);
      return next;
    });
  };

  const closeViewer = () => {
    setSelectedUserId(null);
    setViewerUsersSnapshot(null);
  };

  const selectedUserIndex = viewerUsersSnapshot?.findIndex(u => u.id === selectedUserId);

  return (
    <div className="app-container">
      <div className="header">
        <h2>Glimpse</h2>
        <button 
          className="theme-toggle" 
          onClick={() => setIsDarkMode(!isDarkMode)}
          aria-label="Toggle Dark Mode"
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>
      <StoryList users={sortedUsers} viewedUserIds={viewedUserIds} onUserClick={handleUserClick} />
      <Feed users={users} />
      
      {selectedUserId !== null && viewerUsersSnapshot && selectedUserIndex !== -1 && (
        <StoryViewer 
          users={viewerUsersSnapshot} 
          initialUserIndex={selectedUserIndex} 
          onClose={closeViewer} 
          onUserViewed={handleUserViewed}
        />
      )}
    </div>
  );
}

export default App;
