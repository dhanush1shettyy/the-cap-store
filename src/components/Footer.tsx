'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Send, Instagram, Twitter, Facebook, Sparkles } from 'lucide-react';
import styles from './Footer.module.css';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubsubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubsubscribed(true);
      setEmail('');
      setTimeout(() => setSubsubscribed(false), 4000);
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Main Grid */}
        <div className={styles.grid}>
          {/* Logo & Blurb */}
          <div className={styles.col}>
            <span className={styles.logoText}>
              THE CAP <span className={styles.logoRed}>STORE</span>
            </span>
            <p className={styles.blurb}>
              Premium streetwear aesthetics engineered for absolute character. We source the absolute crown in headwear from Supreme to BAPE. Define your signature look.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialIcon} aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Facebook">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Shop Categories */}
          <div className={styles.col}>
            <h3>Categories</h3>
            <ul className={styles.links}>
              <li><Link href="/shop?category=streetwear">Streetwear Caps</Link></li>
              <li><Link href="/shop?category=dad caps">Dad Caps</Link></li>
              <li><Link href="/shop?category=snapbacks">Snapbacks</Link></li>
              <li><Link href="/shop?category=truckers">Trucker Hats</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className={styles.col}>
            <h3>Quick Links</h3>
            <ul className={styles.links}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/shop">Shop All</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className={styles.col}>
            <h3>Store Vault</h3>
            <ul className={styles.contactInfo}>
              <li>
                <MapPin size={16} className={styles.contactIcon} />
                <span>132 Streetwear Blvd, Vault 4, NY</span>
              </li>
              <li>
                <Phone size={16} className={styles.contactIcon} />
                <span>+1 (800) 555-CAPS</span>
              </li>
              <li>
                <Mail size={16} className={styles.contactIcon} />
                <span>vault@thecapstore.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className={styles.newsletterSection}>
          <div className={styles.newsletterText}>
            <h3>Join the Rebellion</h3>
            <p>Subscribe for exclusive drops, private stock alerts, and streetwear insights.</p>
          </div>
          
          <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
            {subscribed ? (
              <div className={styles.subscribeSuccess}>
                <Sparkles size={16} />
                <span>WELCOME TO THE CREW</span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.newsletterInput}
                  required
                />
                <button type="submit" className={styles.newsletterBtn} aria-label="Subscribe">
                  <Send size={16} />
                </button>
              </>
            )}
          </form>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} The Cap Store. All rights reserved. Designed for the streets.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
