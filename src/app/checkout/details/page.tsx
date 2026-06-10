'use client';
export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../../../context/CartContext';
import { ShieldCheck, Truck, CreditCard, ArrowLeft, Package } from 'lucide-react';
import { formatPrice } from '../../../utils/currency';
import {
  CheckoutItem,
  ORDERS_KEY,
  PENDING_CHECKOUT_KEY,
  PaymentMode,
  SavedOrder,
  cartItemsToCheckoutItems,
  createOrderId,
  getCheckoutTotal,
  paymentModeLabels,
} from '../../../utils/orderStorage';
import styles from '../checkout.module.css';

export default function CheckoutDetailsPage() {
  const router = useRouter();
  const { cartItems, totalItems, isLoadingCart, clearCart } = useCart();
  const [checkoutItems, setCheckoutItems] = useState<CheckoutItem[]>([]);
  const [checkoutSource, setCheckoutSource] = useState<'buy_now' | 'cart'>('cart');
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    age: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMode: 'google_pay' as PaymentMode,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const pendingCheckout = localStorage.getItem(PENDING_CHECKOUT_KEY);

    if (pendingCheckout) {
      try {
        const parsed = JSON.parse(pendingCheckout) as {
          items?: CheckoutItem[];
          source?: 'buy_now' | 'cart';
        };

        if (parsed.items?.length) {
          setCheckoutItems(parsed.items);
          setCheckoutSource(parsed.source || 'buy_now');
          return;
        }
      } catch (error) {
        console.error('Failed to read pending checkout:', error);
        localStorage.removeItem(PENDING_CHECKOUT_KEY);
      }
    }

    if (!isLoadingCart && totalItems > 0) {
      setCheckoutItems(cartItemsToCheckoutItems(cartItems));
      setCheckoutSource('cart');
      return;
    }

    if (!isLoadingCart && totalItems === 0) {
      router.push('/shop');
    }
  }, [cartItems, isLoadingCart, totalItems, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutItems.length === 0) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const existingOrders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]') as SavedOrder[];
      const finalizedOrder: SavedOrder = {
        id: createOrderId(),
        date: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        items: checkoutItems,
        total: getCheckoutTotal(checkoutItems),
        customer: formData,
        status: 'FINALIZED',
      };

      localStorage.setItem(ORDERS_KEY, JSON.stringify([finalizedOrder, ...existingOrders]));
      localStorage.removeItem(PENDING_CHECKOUT_KEY);

      if (checkoutSource === 'cart') {
        clearCart();
      }

      setIsSubmitting(false);
      router.push('/orders');
    }, 600);
  };

  if (isLoadingCart || checkoutItems.length === 0) return null;

  const checkoutTotal = getCheckoutTotal(checkoutItems);

  return (
    <div className={styles.checkoutPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>PAYMENT DETAILS</h1>
          <p>Finalize your order details and payment mode.</p>
        </div>

        <div className={styles.stepOneContainer}>
          <div className={styles.formSection}>
            <button
              type="button"
              className={styles.backBtn}
              onClick={() => {
                if (checkoutSource === 'buy_now') {
                  router.back();
                } else {
                  router.push('/checkout/summary');
                }
              }}
            >
              <ArrowLeft size={16} /> {checkoutSource === 'buy_now' ? 'Back' : 'Back to Summary'}
            </button>
            
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.sectionTitle}>
                <Truck size={18} />
                <h3>User Information</h3>
              </div>
              
              <div className={styles.inputGroup}>
                <label>Name</label>
                <input 
                  type="text" 
                  name="fullName"
                  required 
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name" 
                />
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required 
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="9876543210" 
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Age</label>
                  <input 
                    type="number" 
                    name="age"
                    min="1"
                    required 
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="21" 
                  />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label>Address</label>
                <input 
                  type="text" 
                  name="address"
                  required 
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="House number, street, area" 
                />
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>City</label>
                  <input 
                    type="text" 
                    name="city"
                    required 
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Bengaluru" 
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>Postal Code</label>
                  <input 
                    type="text" 
                    name="postalCode"
                    required 
                    value={formData.postalCode}
                    onChange={handleChange}
                    placeholder="560001" 
                  />
                </div>
              </div>

              <div className={styles.sectionTitle} style={{ marginTop: '2rem' }}>
                <CreditCard size={18} />
                <h3>Payment Method</h3>
              </div>

              <div className={styles.paymentOptions}>
                {(Object.keys(paymentModeLabels) as PaymentMode[]).map((mode) => (
                  <label key={mode} className={`${styles.paymentOption} ${formData.paymentMode === mode ? styles.selected : ''}`}>
                    <input 
                      type="radio" 
                      name="paymentMode" 
                      value={mode} 
                      checked={formData.paymentMode === mode}
                      onChange={handleChange}
                    />
                    <span>{paymentModeLabels[mode]}</span>
                  </label>
                ))}
              </div>

              <div className={styles.finalSummary}>
                <div className={styles.summaryHeaderCompact}>
                  <Package size={18} />
                  <span>Order Total</span>
                </div>
                {checkoutItems.map((item) => (
                  <div key={item.product.id} className={styles.finalSummaryRow}>
                    <span>{item.product.name} x {item.quantity}</span>
                    <strong>{formatPrice(item.product.price * item.quantity)}</strong>
                  </div>
                ))}
                <div className={styles.finalTotalRow}>
                  <span>Total</span>
                  <strong>{formatPrice(checkoutTotal)}</strong>
                </div>
              </div>

              <button type="submit" disabled={isSubmitting} className={styles.submitBtn}>
                {isSubmitting ? 'FINALIZING...' : 'FINALIZE'}
                {!isSubmitting && <ShieldCheck size={18} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
