'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, ChevronLeft } from 'lucide-react';
import { formatPrice } from '../../utils/currency';
import { ORDERS_KEY, SavedOrder, paymentModeLabels } from '../../utils/orderStorage';

export default function OrdersPage() {
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedOrders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]') as SavedOrder[];
      setOrders(savedOrders);
    } catch (error) {
      console.error('Failed to load orders:', error);
      setOrders([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (isLoading) {
    return (
      <div style={{
        minHeight: '70vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontFamily: 'var(--font-heading)',
        color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.9rem',
        flexDirection: 'column',
      }}>
        <div style={{
          width: 40, height: 40, border: '3px solid #111',
          borderTopColor: 'var(--primary-red)', borderRadius: '50%',
          animation: 'spin 1s linear infinite', marginBottom: '1rem',
        }} />
        Loading orders...
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#050505', padding: '5rem 0 8rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ marginBottom: '3rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem' }}>
          <Link href="/" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            color: 'var(--text-secondary)', textDecoration: 'none',
            fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.8rem',
            textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.2rem',
          }}>
            <ChevronLeft size={14} /> Back to Home
          </Link>
          <span style={{
            fontFamily: 'var(--font-heading)', fontSize: '0.75rem', fontWeight: 900,
            color: 'var(--primary-red)', letterSpacing: '0.15em', display: 'block', marginBottom: '0.5rem',
          }}>ORDER HISTORY</span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', margin: 0 }}>
            My Orders
          </h1>
        </div>

        {orders.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '5rem 2rem',
            backgroundColor: '#0d0d0d', border: '1px solid var(--border-color)',
          }}>
            <Package size={52} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800 }}>No orders yet</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Finalized orders will appear here after checkout.
            </p>
            <Link href="/shop" style={{
              display: 'inline-block', marginTop: '1.5rem', padding: '0.8rem 2rem',
              backgroundColor: 'var(--primary-red)', color: 'white', textDecoration: 'none',
              fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '0.9rem', textTransform: 'uppercase',
            }}>Shop Now</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {orders.map((order) => (
              <div key={order.id} style={{
                backgroundColor: '#0d0d0d', border: '1px solid var(--border-color)', overflow: 'hidden',
              }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '1.2rem 1.8rem', borderBottom: '1px solid var(--border-color)',
                  backgroundColor: '#080808', flexWrap: 'wrap', gap: '0.8rem',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Package size={18} style={{ color: 'var(--primary-red)' }} />
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1rem' }}>
                      ORDER #{order.id}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{order.date}</span>
                    <span style={{
                      fontSize: '0.72rem', fontFamily: 'var(--font-heading)', fontWeight: 900,
                      letterSpacing: '0.05em', padding: '0.3rem 0.9rem',
                      border: '1px solid #00e676', color: '#00e676',
                    }}>
                      {order.status}
                    </span>
                  </div>
                </div>

                <div style={{ padding: '1.5rem 1.8rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1.5rem' }}>
                    {order.items.map((item) => (
                      <div key={`${order.id}-${item.product.id}`} style={{
                        display: 'flex', justifyContent: 'space-between', gap: '1rem',
                        fontSize: '0.9rem', color: 'var(--text-secondary)',
                      }}>
                        <span>
                          <span style={{ color: 'white', fontWeight: 600 }}>{item.product.name}</span>
                          {' '}x {item.quantity}
                        </span>
                        <span style={{ color: 'white', fontWeight: 700, fontFamily: 'var(--font-heading)', whiteSpace: 'nowrap' }}>
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.85rem',
                    borderTop: '1px dashed var(--border-color)', paddingTop: '1rem',
                  }}>
                    <span><strong style={{ color: 'white' }}>Name:</strong> {order.customer.fullName}</span>
                    <span><strong style={{ color: 'white' }}>Phone:</strong> {order.customer.phone}</span>
                    <span><strong style={{ color: 'white' }}>Age:</strong> {order.customer.age}</span>
                    <span><strong style={{ color: 'white' }}>Payment:</strong> {paymentModeLabels[order.customer.paymentMode]}</span>
                    <span style={{ gridColumn: '1 / -1' }}>
                      <strong style={{ color: 'white' }}>Address:</strong> {order.customer.address}, {order.customer.city} - {order.customer.postalCode}
                    </span>
                  </div>

                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    borderTop: '1px dashed var(--border-color)', marginTop: '1rem', paddingTop: '1rem',
                  }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Order Total
                    </span>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1.2rem', color: 'white' }}>
                      {formatPrice(order.total)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
