import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Feed from './Feed';

describe('Feed Component', () => {
  const mockUsers = [
    { id: '1', name: 'Alice Wonderland', avatar: 'alice.jpg' }
  ];

  it('renders feed post properly', () => {
    render(<Feed users={mockUsers} />);
    expect(screen.getAllByText('Alice Wonderland').length).toBeGreaterThan(0);
    expect(screen.getByText('End of feed')).toBeInTheDocument();
  });
});
