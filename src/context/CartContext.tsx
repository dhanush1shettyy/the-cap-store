'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '../types';
import { useAuth, API_URL } from './AuthContext';

interface CartContextType {
  cartItems: CartItem[];
  subtotal: number;
  totalItems: number;
  isLoadingCart: boolean;
  addToCart: (product: Product, quantity?: number, openDrawer?: boolean) => Promise<void>;
  updateQuantity: (cartItemId: number, quantity: number) => Promise<void>;
  removeFromCart: (cartItemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token, user } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [subtotal, setSubtotal] = useState<number>(0);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [isLoadingCart, setIsLoadingCart] = useState<boolean>(true);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);

  // Load cart: either fetch from server if logged in, or localstorage if guest
  useEffect(() => {
    if (token) {
      fetchBackendCart(token);
    } else {
      loadGuestCart();
    }
  }, [token]);

  // Sync / merge guest cart upon login
  useEffect(() => {
    if (token && user) {
      const guestCart = localStorage.getItem('capstore_guest_cart');
      if (guestCart) {
        try {
          const items: CartItem[] = JSON.parse(guestCart);
          if (items.length > 0) {
            mergeGuestCart(items, token);
          } else {
            localStorage.removeItem('capstore_guest_cart');
          }
        } catch (e) {
          console.error('Failed to parse guest cart for merging:', e);
        }
      }
    }
  }, [token, user]);

  // Compute local cart totals whenever items change (only for guest, server calculates for auth)
  useEffect(() => {
    if (!token) {
      const total = cartItems.reduce((acc, item) => acc + item.quantity, 0);
      const sub = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
      setTotalItems(total);
      setSubtotal(sub);
      localStorage.setItem('capstore_guest_cart', JSON.stringify(cartItems));
    }
  }, [cartItems, token]);

  const loadGuestCart = () => {
    setIsLoadingCart(true);
    const guestCart = localStorage.getItem('capstore_guest_cart');
    if (guestCart) {
      try {
        setCartItems(JSON.parse(guestCart));
      } catch (e) {
        setCartItems([]);
      }
    } else {
      setCartItems([]);
    }
    setIsLoadingCart(false);
  };

  const fetchBackendCart = async (authToken: string) => {
    setIsLoadingCart(true);
    try {
      const res = await fetch(`${API_URL}/api/cart`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setCartItems(data.items);
        setSubtotal(data.subtotal);
        setTotalItems(data.total_items);
      }
    } catch (err) {
      console.error('Error fetching backend cart:', err);
    } finally {
      setIsLoadingCart(false);
    }
  };

  const mergeGuestCart = async (items: CartItem[], authToken: string) => {
    try {
      // Add each guest item to backend
      for (const item of items) {
        await fetch(`${API_URL}/api/cart`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({
            product_id: item.product_id,
            quantity: item.quantity,
          }),
        });
      }
      localStorage.removeItem('capstore_guest_cart');
      // Reload combined backend cart
      await fetchBackendCart(authToken);
    } catch (e) {
      console.error('Failed to merge guest cart with server:', e);
    }
  };

  const addToCart = async (product: Product, quantity = 1, openDrawer = true) => {
    if (token) {
      // Logged in: POST to server
      try {
        const res = await fetch(`${API_URL}/api/cart`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            product_id: product.id,
            quantity,
          }),
        });
        if (res.ok) {
          await fetchBackendCart(token);
          if (openDrawer) setIsCartDrawerOpen(true);
        }
      } catch (err) {
        console.error('Error adding item to backend cart:', err);
      }
    } else {
      // Guest: update local state
      setCartItems((prevItems) => {
        const existing = prevItems.find((item) => item.product_id === product.id);
        if (existing) {
          return prevItems.map((item) =>
            item.product_id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          const newGuestItem: CartItem = {
            id: Date.now(), // temporary client side ID
            product_id: product.id,
            quantity,
            product,
          };
          return [...prevItems, newGuestItem];
        }
      });
      if (openDrawer) setIsCartDrawerOpen(true);
    }
  };

  const updateQuantity = async (cartItemId: number, quantity: number) => {
    if (quantity < 1) return;

    if (token) {
      try {
        const res = await fetch(`${API_URL}/api/cart/${cartItemId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ quantity }),
        });
        if (res.ok) {
          await fetchBackendCart(token);
        }
      } catch (err) {
        console.error('Error updating cart quantity on backend:', err);
      }
    } else {
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === cartItemId ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeFromCart = async (cartItemId: number) => {
    if (token) {
      try {
        const res = await fetch(`${API_URL}/api/cart/${cartItemId}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          await fetchBackendCart(token);
        }
      } catch (err) {
        console.error('Error removing item from backend cart:', err);
      }
    } else {
      setCartItems((prevItems) => prevItems.filter((item) => item.id !== cartItemId));
    }
  };

  const clearCart = async () => {
    if (token) {
      try {
        const res = await fetch(`${API_URL}/api/cart/clear`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          await fetchBackendCart(token);
        }
      } catch (err) {
        console.error('Error clearing backend cart:', err);
      }
    } else {
      setCartItems([]);
      localStorage.removeItem('capstore_guest_cart');
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        subtotal,
        totalItems,
        isLoadingCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
