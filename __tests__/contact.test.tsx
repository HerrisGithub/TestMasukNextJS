import { render, screen } from '@testing-library/react';
import Contact from '@/app/contact/contact';

describe('Contact', () => {
  it('renders the heading', () => {
    render(<Contact />);
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument();
  });
});
