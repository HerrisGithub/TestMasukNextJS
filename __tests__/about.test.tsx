import { render, screen } from '@testing-library/react';
import About from '@/app/about/about';

describe('About', () => {
  it('renders the heading', () => {
    render(<About />);
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();
  });
});
