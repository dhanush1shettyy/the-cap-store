'use client';
export const dynamic = 'force-dynamic';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../../../context/CartContext';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { formatPrice } from '../../../utils/currency';
import { PENDING_CHECKOUT_KEY } from '../../../utils/orderStorage';
import styles from '../checkout.module.css';

export default function OrderSummaryPage() {
  const router = useRouter();
  const { cartItems: cart, totalItems, subtotal: cartTotal } = useCart();
  
  useEffect(() => {
    localStorage.removeItem(PENDING_CHECKOUT_KEY);

    if (totalItems === 0) {
      router.push('/shop');
    }
  }, [totalItems, router]);

  if (totalItems === 0) return null;

  return (
    <div className={styles.checkoutPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>ORDER SUMMARY</h1>
          <p>Review your items before proceeding.</p>
        </div>

        <div className={styles.stepOneContainer}>
          <div className={styles.summaryBoxLarge}>
            <div className={styles.summaryHeader}>
              <ShoppingBag size={20} className={styles.shieldIcon} />
              <h3>YOUR ITEMS</h3>
            </div>
            
            <div className={styles.itemsListLarge}>
              {cart.map((item) => (
                <div key={item.product.id} className={styles.cartItemLarge}>
                  <div className={styles.itemImageWrapperLarge}>
                    {item.product.image_url ? (
                      <img src={item.product.image_url} alt={item.product.name} />
                    ) : (
                      <div className={styles.itemImagePlaceholder}>IMG</div>
                    )}
                    <span className={styles.itemQtyBadge}>{item.quantity}</span>
                  </div>
                  <div className={styles.itemDetailsLarge}>
                    <span className={styles.itemBrand}>{item.product.brand}</span>
                    <h4 className={styles.itemNameLarge}>{item.product.name}</h4>
                    <span className={styles.itemPriceLarge}>{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.totalsLarge}>
              <div className={styles.totalsRow}>
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className={styles.totalsRow}>
                <span>Shipping</span>
                <span>FREE</span>
              </div>
              <div className={`${styles.totalsRow} ${styles.grandTotalLarge}`}>
                <span>TOTAL TO PAY</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
            </div>

            <button onClick={() => router.push('/checkout/details')} className={styles.proceedBtn}>
              NEXT <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
