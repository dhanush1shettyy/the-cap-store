'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Calendar, LogOut, Package } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Link from 'next/link';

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
        minHeight: '70vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', flexDirection: 'column',
        fontFamily: 'var(--font-heading)', color: 'var(--text-secondary)',
        textTransform: 'uppercase', fontSize: '0.9rem',
      }}>
        <div style={{
          width: 40, height: 40, border: '3px solid #111',
          borderTopColor: 'var(--primary-red)', borderRadius: '50%',
          animation: 'spin 1s linear infinite', marginBottom: '1rem',
        }} />
        <p>Loading profile...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#050505', padding: '5rem 0 8rem' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 2rem' }}>

        {/* Page Title */}
        <div style={{ marginBottom: '3rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem' }}>
          <span style={{
            fontFamily: 'var(--font-heading)', fontSize: '0.75rem', fontWeight: 900,
            color: 'var(--primary-red)', letterSpacing: '0.15em', display: 'block', marginBottom: '0.5rem',
          }}>MY ACCOUNT</span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
            Profile
          </h1>
        </div>

        {/* Avatar + Name */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '1.5rem',
          backgroundColor: '#0d0d0d', border: '1px solid var(--border-color)',
          padding: '2rem', marginBottom: '1.5rem',
        }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            backgroundColor: 'var(--primary-red)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <User size={36} color="white" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: 0 }}>
              {user.full_name || 'Anonymous'}
            </h2>
            <p style={{ color: 'var(--text-secondary)', margin: '0.3rem 0 0', fontSize: '0.9rem' }}>
              Member since {new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })}
            </p>
          </div>
        </div>

        {/* Info Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', marginBottom: '2rem' }}>
          {/* Name */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            backgroundColor: '#0d0d0d', border: '1px solid var(--border-color)',
            padding: '1.5rem 2rem',
          }}>
            <User size={18} color="var(--primary-red)" style={{ flexShrink: 0 }} />
            <div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block' }}>Full Name</span>
              <span style={{ fontWeight: 700, fontSize: '1rem', color: 'white' }}>{user.full_name || 'Not set'}</span>
            </div>
          </div>

          {/* Email */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            backgroundColor: '#0d0d0d', border: '1px solid var(--border-color)',
            borderTop: 'none', padding: '1.5rem 2rem',
          }}>
            <Mail size={18} color="var(--primary-red)" style={{ flexShrink: 0 }} />
            <div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block' }}>Email Address</span>
              <span style={{ fontWeight: 700, fontSize: '1rem', color: 'white' }}>{user.email}</span>
            </div>
          </div>

          {/* Member Since */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            backgroundColor: '#0d0d0d', border: '1px solid var(--border-color)',
            borderTop: 'none', padding: '1.5rem 2rem',
          }}>
            <Calendar size={18} color="var(--primary-red)" style={{ flexShrink: 0 }} />
            <div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-heading)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block' }}>Member Since</span>
              <span style={{ fontWeight: 700, fontSize: '1rem', color: 'white' }}>
                {new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <Link href="/orders" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          backgroundColor: '#0d0d0d', border: '1px solid var(--border-color)',
          padding: '1.5rem 2rem', marginBottom: '2rem', textDecoration: 'none',
          color: 'white', transition: 'border-color 0.2s',
        }}
          onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--primary-red)')}
          onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-color)')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Package size={18} color="var(--primary-red)" />
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.95rem' }}>View My Orders</span>
          </div>
          <span style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>→</span>
        </Link>

        {/* Logout */}
        <button
          onClick={logout}
          style={{
            width: '100%', padding: '1rem', background: 'transparent',
            border: '1px solid var(--border-color)', color: 'var(--text-secondary)',
            fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem',
            textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#ff1a40'; e.currentTarget.style.color = '#ff1a40'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
        >
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </div>
  );
}
