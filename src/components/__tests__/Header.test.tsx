import React from 'react';
import { render, screen } from '@testing-library/react';
import { Header } from '../Header';

// Mock Next.js navigation hooks
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
  useSearchParams: () => ({
    get: jest.fn(() => ''),
  }),
}));

// Mock Auth Context
jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    user: null,
    logout: jest.fn(),
  }),
}));

// Mock Cart Context
jest.mock('../../context/CartContext', () => ({
  useCart: () => ({
    totalItems: 0,
    setIsCartDrawerOpen: jest.fn(),
  }),
}));

describe('Header Component', () => {
  it('renders the branding logo correctly', () => {
    render(<Header />);
    const logoElement = screen.getByText(/THE CAP/i);
    expect(logoElement).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<Header />);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About Us')).toBeInTheDocument();
    expect(screen.getByText('Contact Us')).toBeInTheDocument();
  });
});
