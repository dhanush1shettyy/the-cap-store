'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/currency';
import styles from './CartDrawer.module.css';

export const CartDrawer: React.FC = () => {
  const {
    cartItems,
    subtotal,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const router = useRouter();

  const handleCheckout = () => {
    setIsCartDrawerOpen(false);
    router.push('/checkout/summary');
  };

  if (!isCartDrawerOpen) return null;

  return (
    <div className={styles.overlay} onClick={() => setIsCartDrawerOpen(false)}>
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <ShoppingBag size={20} className={styles.titleIcon} />
            <h2>Your Cart</h2>
          </div>
          <button 
            onClick={() => setIsCartDrawerOpen(false)} 
            className={styles.closeBtn}
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {cartItems.length === 0 ? (
            <div className={styles.emptyState}>
              <ShoppingBag size={48} className={styles.emptyIcon} />
              <h3>Your cart is empty</h3>
              <p>Looks like you haven't added any premium streetwear caps to your vault yet.</p>
              <button 
                onClick={() => setIsCartDrawerOpen(false)} 
                className="streetwear-btn"
                style={{ marginTop: '1.5rem', width: '100%' }}
              >
                Shop All Caps
              </button>
            </div>
          ) : (
            <>
              {/* Items List */}
              <div className={styles.itemsList}>
                {cartItems.map((item) => (
                  <div key={item.id} className={styles.cartItem}>
                    {/* Image */}
                    <div className={styles.itemImageContainer}>
                      {item.product.image_url ? (
                        <Image
                          src={item.product.image_url}
                          alt={item.product.name}
                          fill
                          sizes="80px"
                          style={{ objectFit: 'cover' }}
                        />
                      ) : (
                        <div className={styles.imagePlaceholder}>CAP</div>
                      )}
                    </div>

                    {/* Details */}
                    <div className={styles.itemDetails}>
                      <span className={styles.itemBrand}>{item.product.brand}</span>
                      <h4 className={styles.itemName}>{item.product.name}</h4>
                      
                      <div className={styles.itemControls}>
                        {/* Quantity Counter */}
                        <div className={styles.quantityCounter}>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className={styles.qtyBtn}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className={styles.qtyVal}>{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className={styles.qtyBtn}
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Price & Delete */}
                        <div className={styles.priceRow}>
                          <span className={styles.itemPrice}>
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className={styles.deleteBtn}
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Checkout Panel */}
              <div className={styles.checkoutPanel}>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span className={styles.summaryPrice}>{formatPrice(subtotal)}</span>
                </div>
                <div className={styles.summaryRow} style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  <span>Shipping</span>
                  <span style={{ color: 'var(--primary-red)', fontWeight: 'bold' }}>FREE</span>
                </div>
                
                <div className={styles.divider}></div>

                <button
                  onClick={handleCheckout}
                  className="streetwear-btn"
                  style={{ width: '100%', padding: '1rem' }}
                >
                  BUY NOW / CHECKOUT
                </button>
                
                <p className={styles.checkoutDisclaimer}>
                  Simulated transaction. Premium shopping guaranteed.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
