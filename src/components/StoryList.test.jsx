import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import StoryList from './StoryList';

describe('StoryList Component', () => {
  const mockUsers = [
    { id: '1', name: 'Alice Wonderland', avatar: 'alice.jpg' },
    { id: '2', name: 'Bob Builder', avatar: 'bob.jpg' }
  ];

  it('renders a list of users', () => {
    // Note: User component splits by space to get first name.
    render(<StoryList users={mockUsers} viewedUserIds={new Set()} onUserClick={() => {}} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });

  it('calls onUserClick when an avatar is clicked', () => {
    const handleUserClick = vi.fn();
    render(<StoryList users={mockUsers} viewedUserIds={new Set()} onUserClick={handleUserClick} />);
    
    const aliceItem = screen.getByText('Alice').closest('.story-item');
    fireEvent.click(aliceItem);
    
    expect(handleUserClick).toHaveBeenCalledWith('1');
  });

  it('applies the viewed class to viewed users', () => {
    const viewedUserIds = new Set(['1']);
    render(<StoryList users={mockUsers} viewedUserIds={viewedUserIds} onUserClick={() => {}} />);
    
    const aliceItem = screen.getByText('Alice').closest('.story-item');
    const bobItem = screen.getByText('Bob').closest('.story-item');
    
    expect(aliceItem).toHaveClass('viewed');
    expect(bobItem).not.toHaveClass('viewed');
  });
});
