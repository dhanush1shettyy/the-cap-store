'use client';
export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import styles from '../auth.module.css';

export default function RegisterPage() {
  const { register, user, isLoading } = useAuth();
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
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

    // Simple validations
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      await register(email, password, fullName);
      router.push('/profile');
    } catch (err: any) {
      setErrorMsg(err.message || 'Registration failed. Try a different email address.');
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
            <Sparkles size={12} className="glow-text" /> JOIN THE SQUAD
          </span>
          <h2>RECRUIT ACCOUNT</h2>
          <p>Register to unlock secure shipments and limited stock releases.</p>
        </div>

        {errorMsg && (
          <div className={styles.errorAlert}>
            <AlertCircle size={16} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="fullName">Full Name</label>
            <div className={styles.inputWrapper}>
              <User size={16} className={styles.inputIcon} />
              <input
                id="fullName"
                type="text"
                required
                placeholder="Travis Scott"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={styles.inputField}
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <div className={styles.inputWrapper}>
              <Mail size={16} className={styles.inputIcon} />
              <input
                id="email"
                type="email"
                required
                placeholder="travis@squad.com"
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
                placeholder="Min 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.inputField}
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className={styles.inputWrapper}>
              <Lock size={16} className={styles.inputIcon} />
              <input
                id="confirmPassword"
                type="password"
                required
                placeholder="Match password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={styles.inputField}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="streetwear-btn"
            style={{ width: '100%', padding: '1rem', marginTop: '1.5rem' }}
          >
            {isSubmitting ? 'Securing Identity...' : 'INITIATE CONTRACT'}
          </button>
        </form>

        <div className={styles.footerLink}>
          <span>Already registered?</span>
          <Link href="/login" className={styles.redLink}>
            Login to Vault
          </Link>
        </div>
      </div>
    </div>
  );
}



