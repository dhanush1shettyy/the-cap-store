'use client';
export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../../../context/CartContext';
import { ShieldCheck, Truck, CreditCard, ArrowLeft } from 'lucide-react';
import styles from '../checkout.module.css';

export default function CheckoutDetailsPage() {
  const router = useRouter();
  const { totalItems, subtotal: cartTotal, clearCart } = useCart();
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    country: '',
    paymentMode: 'credit_card',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (totalItems === 0) {
      router.push('/shop');
    }
  }, [totalItems, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate order processing
    setTimeout(() => {
      clearCart();
      setIsSubmitting(false);
      router.push('/profile');
    }, 1500);
  };

  if (totalItems === 0) return null;

  return (
    <div className={styles.checkoutPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>SECURE CHECKOUT</h1>
          <p>Complete your transaction to secure your drops.</p>
        </div>

        <div className={styles.stepOneContainer}>
          <div className={styles.formSection}>
            <button className={styles.backBtn} onClick={() => router.push('/checkout/summary')}>
              <ArrowLeft size={16} /> Back to Summary
            </button>
            
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.sectionTitle}>
                <Truck size={18} />
                <h3>Delivery Information</h3>
              </div>
              
              <div className={styles.inputGroup}>
                <label>Full Name</label>
                <input 
                  type="text" 
                  name="fullName"
                  required 
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Travis Scott" 
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  required 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="travis@squad.com" 
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Street Address</label>
                <input 
                  type="text" 
                  name="address"
                  required 
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="132 Streetwear Blvd, Vault 4" 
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
                    placeholder="New York" 
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label>ZIP Code</label>
                  <input 
                    type="text" 
                    name="zip"
                    required 
                    value={formData.zip}
                    onChange={handleChange}
                    placeholder="10001" 
                  />
                </div>
              </div>

              <div className={styles.sectionTitle} style={{ marginTop: '2rem' }}>
                <CreditCard size={18} />
                <h3>Payment Method</h3>
              </div>

              <div className={styles.paymentOptions}>
                <label className={`${styles.paymentOption} ${formData.paymentMode === 'credit_card' ? styles.selected : ''}`}>
                  <input 
                    type="radio" 
                    name="paymentMode" 
                    value="credit_card" 
                    checked={formData.paymentMode === 'credit_card'}
                    onChange={handleChange}
                  />
                  <span>Credit / Debit Card</span>
                </label>
                <label className={`${styles.paymentOption} ${formData.paymentMode === 'paypal' ? styles.selected : ''}`}>
                  <input 
                    type="radio" 
                    name="paymentMode" 
                    value="paypal" 
                    checked={formData.paymentMode === 'paypal'}
                    onChange={handleChange}
                  />
                  <span>PayPal</span>
                </label>
                <label className={`${styles.paymentOption} ${formData.paymentMode === 'crypto' ? styles.selected : ''}`}>
                  <input 
                    type="radio" 
                    name="paymentMode" 
                    value="crypto" 
                    checked={formData.paymentMode === 'crypto'}
                    onChange={handleChange}
                  />
                  <span>Crypto (ETH / BTC)</span>
                </label>
              </div>

              <button type="submit" disabled={isSubmitting} className={styles.submitBtn}>
                {isSubmitting ? 'PROCESSING...' : `PAY $${cartTotal.toFixed(2)}`}
                {!isSubmitting && <ShieldCheck size={18} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
