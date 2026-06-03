import React from 'react';
import { render, screen } from '@testing-library/react';
import { ProductCard } from '../ProductCard';
import { Product } from '../../types';

// Mock Cart context
const mockAddToCart = jest.fn();
jest.mock('../../context/CartContext', () => ({
  useCart: () => ({
    addToCart: mockAddToCart,
  }),
}));

const mockProduct: Product = {
  id: 1,
  name: 'Retro Streetwear Cap',
  brand: 'Supreme',
  price: 85.00,
  description: 'Limited edition cotton snapback.',
  image_url: 'https://images.unsplash.com/photo-1576871337622-98d48d4aa53e',
  popularity: 9.8,
  category: 'Snapbacks',
  stock: 12,
  created_at: new Date().toISOString(),
};

describe('ProductCard Component', () => {
  it('renders the product card details correctly', () => {
    render(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('Supreme')).toBeInTheDocument();
    expect(screen.getByText('Retro Streetwear Cap')).toBeInTheDocument();
    expect(screen.getByText('$85.00')).toBeInTheDocument();
    expect(screen.getByText('Snapbacks')).toBeInTheDocument();
  });
});
