'use client';
export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import styles from '../auth.module.css';

export default function LoginPage() {
  const { login, user, isLoading } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If already logged in, redirect to profile
  useEffect(() => {
    if (user && !isLoading) {
      router.push('/profile');
    }
  }, [user, isLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      await login(email, password);
      router.push('/profile');
    } catch (err: any) {
      setErrorMsg(err.message || 'Incorrect email or password. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.authPage}>
      <div className={styles.authBg}></div>
      <div className={styles.box}>
        <div className={styles.header}>
          <span className={styles.badge}>
            <Sparkles size={12} className="glow-text" /> SECURE SECURED
          </span>
          <h2>ACCESS VAULT</h2>
          <p>Login to synchronize your shopping cart and drop history.</p>
        </div>

        {errorMsg && (
          <div className={styles.errorAlert}>
            <AlertCircle size={16} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <div className={styles.inputWrapper}>
              <Mail size={16} className={styles.inputIcon} />
              <input
                id="email"
                type="email"
                required
                placeholder="you@streetwear.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.inputField}
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <div className={styles.inputWrapper}>
              <Lock size={16} className={styles.inputIcon} />
              <input
                id="password"
                type="password"
                required
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.inputField}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="streetwear-btn"
            style={{ width: '100%', padding: '1rem', marginTop: '1rem' }}
          >
            {isSubmitting ? 'Verifying Core...' : 'ENTER THE VAULT'}
          </button>
        </form>

        <div className={styles.footerLink}>
          <span>New recruit?</span>
          <Link href="/register" className={styles.redLink}>
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
}



