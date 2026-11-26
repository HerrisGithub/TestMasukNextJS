import { render, screen } from '@testing-library/react';
import Products from '@/app/products/products';

describe('Products', () => {
  it('renders the heading', () => {
    render(<Products />);
    expect(screen.getByRole('heading', { name: 'Products' })).toBeInTheDocument();
  });
});
