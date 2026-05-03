import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import StoryViewer from './StoryViewer';

describe('StoryViewer Component', () => {
  const mockUsers = [
    { 
      id: '1', 
      name: 'Alice', 
      avatar: 'alice.jpg',
      stories: [{ id: 's1', imageUrl: 's1.jpg' }, { id: 's2', imageUrl: 's2.jpg' }]
    },
    { 
      id: '2', 
      name: 'Bob', 
      avatar: 'bob.jpg',
      stories: [{ id: 's3', imageUrl: 's3.jpg' }]
    }
  ];

  it('renders the initial user and their first story', () => {
    render(<StoryViewer users={mockUsers} initialUserIndex={0} onClose={() => {}} onUserViewed={() => {}} />);
    
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByAltText('story')).toHaveAttribute('src', 's1.jpg');
  });

  it('navigates to next user when current user stories are exhausted', () => {
    render(<StoryViewer users={mockUsers} initialUserIndex={0} onClose={() => {}} onUserViewed={() => {}} />);
    
    // The tap zones don't have text, but we can query them by class
    const rightZone = screen.getByText((content, element) => element.className.includes('tap-zone right'));
    
    fireEvent.click(rightZone); // Goes to Alice s2
    expect(screen.getByAltText('story')).toHaveAttribute('src', 's2.jpg');
    
    fireEvent.click(rightZone); // Goes to Bob s3
    expect(screen.getByText('Bob')).toBeInTheDocument();
    expect(screen.getByAltText('story')).toHaveAttribute('src', 's3.jpg');
  });

  it('calls onClose when close button is clicked', () => {
    const handleClose = vi.fn();
    render(<StoryViewer users={mockUsers} initialUserIndex={0} onClose={handleClose} onUserViewed={() => {}} />);
    
    const closeBtn = screen.getByText('✕');
    fireEvent.click(closeBtn);
    
    expect(handleClose).toHaveBeenCalledOnce();
  });
});
