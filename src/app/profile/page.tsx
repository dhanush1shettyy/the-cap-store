'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, LogOut, Package, MapPin, Calendar, CreditCard, ExternalLink } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ProfilePage() {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div style={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-secondary)',
        fontFamily: 'var(--font-heading)',
        fontWeight: '800',
        textTransform: 'uppercase',
        fontSize: '0.9rem',
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '3px solid #111',
          borderTopColor: 'var(--primary-red)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginBottom: '1rem',
        }}></div>
        <p>Syncing vault credentials...</p>
        <style jsx global>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const mockOrders = [
    {
      id: 'CS-9284',
      date: 'June 01, 2026',
      items: 'Supreme Classic Logo Red Snapback x 1',
      total: 95.00,
      status: 'IN DISPATCH',
      statusClass: 'dispatch',
    },
    {
      id: 'CS-8472',
      date: 'May 12, 2026',
      items: 'BAPE Color Camo Shark Panel Cap x 1, Stüssy Script Trucker Hat x 2',
      total: 215.00,
      status: 'SECURED & DELIVERED',
      statusClass: 'delivered',
    }
  ];

  return (
    <div style={{
      padding: '4rem 0 6rem 0',
      backgroundColor: '#050505',
      minHeight: '100vh',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem',
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '2.5rem',
          marginBottom: '3rem',
          flexWrap: 'wrap',
          gap: '1.5rem',
        }}>
          <div>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.8rem',
              fontWeight: 900,
              color: 'var(--primary-red)',
              letterSpacing: '0.15em',
              display: 'block',
              marginBottom: '0.4rem',
            }}>VAULT MEMBERSHIP</span>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
            }}>{user.full_name || 'Recruit Agent'}</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
              Vault Access ID: <span style={{ color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 'bold' }}>#ID-{user.id * 892}</span>
            </p>
          </div>

          <button onClick={logout} className="streetwear-btn-outline" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.6rem 1.5rem',
          }}>
            <LogOut size={16} /> <span>LOGOUT FROM VAULT</span>
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 2.2fr',
          gap: '3rem',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              padding: '2rem',
            }}>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: 800,
                borderBottom: '1px solid var(--border-color)',
                paddingBottom: '0.8rem',
                marginBottom: '1.5rem',
              }}>Recruit Dossier</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-secondary)' }}>
                  <User size={16} style={{ color: 'var(--primary-red)', flexShrink: 0 }} />
                  <div>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase' }}>Full Name</span>
                    <span style={{ color: 'white', fontWeight: 'bold' }}>{user.full_name || 'Anonymous'}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-secondary)' }}>
                  <Package size={16} style={{ color: 'var(--primary-red)', flexShrink: 0 }} />
                  <div>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase' }}>Credentials Email</span>
                    <span style={{ color: 'white', fontWeight: 'bold' }}>{user.email}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-secondary)' }}>
                  <Calendar size={16} style={{ color: 'var(--primary-red)', flexShrink: 0 }} />
                  <div>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase' }}>Recruited On</span>
                    <span style={{ color: 'white', fontWeight: 'bold' }}>
                      {new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              padding: '2rem',
            }}>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: 800,
                borderBottom: '1px solid var(--border-color)',
                paddingBottom: '0.8rem',
                marginBottom: '1.5rem',
              }}>Dispatched Shipping</h3>
              
              <div style={{ display: 'flex', gap: '0.8rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <MapPin size={16} style={{ color: 'var(--primary-red)', flexShrink: 0 }} />
                <div>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase' }}>Primary Vault Delivery Address</span>
                  <span style={{ color: 'white', fontWeight: 'bold', display: 'block', marginTop: '0.2rem' }}>Travis Scott</span>
                  <span>132 Streetwear Blvd, Vault 4</span>
                  <span style={{ display: 'block' }}>New York, NY 10001</span>
                  <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>US Territory / Secure Dropzone</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            padding: '2.5rem',
          }}>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: 800,
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '1rem',
              marginBottom: '2rem',
            }}>Vault Drops & Shipments</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {mockOrders.map((order) => (
                <div key={order.id} style={{
                  border: '1px solid var(--border-color)',
                  backgroundColor: '#050505',
                  padding: '1.5rem',
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1px solid var(--border-color)',
                    paddingBottom: '0.8rem',
                    marginBottom: '1rem',
                    flexWrap: 'wrap',
                    gap: '0.8rem',
                  }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1rem', color: 'white' }}>
                      ORDER: {order.id}
                    </span>
                    <span style={{
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 900,
                      letterSpacing: '0.05em',
                      padding: '0.3rem 0.8rem',
                      border: '1px solid',
                      borderColor: order.statusClass === 'dispatch' ? 'var(--primary-red)' : '#00e676',
                      color: order.statusClass === 'dispatch' ? 'var(--primary-red)' : '#00e676',
                      boxShadow: order.statusClass === 'dispatch' 
                        ? '0 0 10px rgba(255, 0, 60, 0.15)' 
                        : '0 0 10px rgba(0, 230, 118, 0.15)',
                    }}>
                      {order.status}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <div style={{ marginBottom: '0.6rem' }}>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'block', textTransform: 'uppercase', fontWeight: 'bold' }}>Secured Stock</span>
                      <span style={{ color: 'white', fontWeight: 'bold' }}>{order.items}</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', flexWrap: 'wrap', gap: '0.6rem' }}>
                      <div>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'block', textTransform: 'uppercase', fontWeight: 'bold' }}>Drop Date</span>
                        <span style={{ color: 'white' }}>{order.date}</span>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'block', textTransform: 'uppercase', fontWeight: 'bold' }}>Total Value</span>
                        <span style={{ color: 'white', fontWeight: 'bold', fontFamily: 'var(--font-heading)' }}>${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @media (max-width: 991px) {
          div[style*="gridTemplateColumns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}


