'use client';
export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Flame, ShieldCheck, ArrowRight, Layers } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { API_URL } from '../context/AuthContext';
import styles from './page.module.css';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'hyped' | 'new'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/products`);
      if (res.ok) {
        const data: Product[] = await res.json();
        setProducts(data);
        setDisplayedProducts(data);
      } else {
        throw new Error('Failed to load catalog');
      }
    } catch (err) {
      console.error(err);
      setError('Could not connect to the Cap Store vault. Verify backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'all') {
      setDisplayedProducts(products);
    } else if (activeTab === 'hyped') {
      setDisplayedProducts(products.filter((p) => p.popularity >= 9.5));
    } else if (activeTab === 'new') {
      const sorted = [...products].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      setDisplayedProducts(sorted.slice(0, 3));
    }
  }, [activeTab, products]);

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroBackground}></div>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <Sparkles size={14} className={styles.glowText} />
            <span>DROP 01 // LIVE NOW</span>
          </div>
          <h1 className={styles.heroTitle}>
            CROWN YOUR <br />
            <span className={styles.heroRed}>STREETWEAR</span>
          </h1>
          <p className={styles.heroSub}>
            Premium caps engineered for bold character. Explore highly curated, limited drops from Supreme, BAPE, Off-White, and Stüssy. Claim your vault item today.
          </p>
          <div className={styles.heroActions}>
            <Link href="/shop" className="streetwear-btn">
              Explore The Vault
            </Link>
            <Link href="/about" className="streetwear-btn-outline">
              Our Story
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.brandsTicker}>
        <div className={styles.brandsInner}>
          <span>SUPREME</span>
          <span className={styles.dot}>&bull;</span>
          <span>A BATHING APE</span>
          <span className={styles.dot}>&bull;</span>
          <span>OFF-WHITE</span>
          <span className={styles.dot}>&bull;</span>
          <span>STÜSSY</span>
          <span className={styles.dot}>&bull;</span>
          <span>CARHARTT WIP</span>
          <span className={styles.dot}>&bull;</span>
          <span>NEW ERA</span>
        </div>
      </section>

      <section className={styles.categories}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>VAULT STYLES</span>
          <h2>Shop by Category</h2>
        </div>
        <div className={styles.categoriesGrid}>
          {[
            { name: 'Snapbacks', path: '/shop?category=snapbacks', desc: 'Flat brim icons.' },
            { name: 'Dad Caps', path: '/shop?category=dad caps', desc: 'Effortless utility.' },
            { name: 'Camp Caps', path: '/shop?category=camp caps', desc: 'Five-panel luxe.' },
            { name: 'Fitted Caps', path: '/shop?category=fitted caps', desc: 'Precision crown.' },
            { name: 'Streetwear', path: '/shop?category=streetwear', desc: 'Hype and culture.' },
            { name: 'Truckers', path: '/shop?category=truckers', desc: 'Breathable mesh.' },
          ].map((cat) => (
            <Link key={cat.name} href={cat.path} className={styles.categoryCard}>
              <div className={styles.catCardBg}></div>
              <div className={styles.catCardContent}>
                <h3>{cat.name}</h3>
                <p>{cat.desc}</p>
                <span className={styles.catLink}>
                  Explore <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.showcase}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>THE STOCK</span>
          <h2>Product Showcase</h2>
          
          <div className={styles.showcaseTabs}>
            <button
              onClick={() => setActiveTab('all')}
              className={`${styles.tabBtn} ${activeTab === 'all' ? styles.activeTab : ''}`}
            >
              Shop All
            </button>
            <button
              onClick={() => setActiveTab('hyped')}
              className={`${styles.tabBtn} ${activeTab === 'hyped' ? styles.activeTab : ''}`}
            >
              Hyped Drops
            </button>
            <button
              onClick={() => setActiveTab('new')}
              className={`${styles.tabBtn} ${activeTab === 'new' ? styles.activeTab : ''}`}
            >
              New Releases
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className={styles.skeletonGrid}>
            {[1, 2, 3].map((n) => (
              <div key={n} className={styles.skeletonCard}>
                <div className={styles.skeletonImage}></div>
                <div className={styles.skeletonText1}></div>
                <div className={styles.skeletonText2}></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className={styles.errorState}>
            <p>{error}</p>
            <button onClick={fetchProducts} className="streetwear-btn-outline" style={{ marginTop: '1rem' }}>
              Retry Connection
            </button>
          </div>
        ) : displayedProducts.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No products found matching this category filter.</p>
          </div>
        ) : (
          <div className={styles.productGrid}>
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className={styles.features}>
        <div className={styles.featureGrid}>
          <div className={styles.featureItem}>
            <Flame className={styles.featureIcon} size={32} />
            <h3>100% Authentic Drop</h3>
            <p>Guaranteed authentic headwear secured directly from elite vaults.</p>
          </div>
          <div className={styles.featureItem}>
            <ShieldCheck className={styles.featureIcon} size={32} />
            <h3>Secure Vault Lock</h3>
            <p>Your transactions are encrypted and shielded with premium grade security layers.</p>
          </div>
          <div className={styles.featureItem}>
            <Layers className={styles.featureIcon} size={32} />
            <h3>Extremely Limited Stocks</h3>
            <p>Products are limited run drops. Once checked out and sold out, they are gone forever.</p>
          </div>
        </div>
      </section>
    </div>
  );
}



