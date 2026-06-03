'use client';
export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Filter, SlidersHorizontal, Grid, Search, X } from 'lucide-react';
import { ProductCard } from '../../components/ProductCard';
import { Product } from '../../types';
import { API_URL } from '../../context/AuthContext';
import styles from './shop.module.css';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter States
  const [searchFilter, setSearchFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [sortBy, setSortBy] = useState('popularity');

  // Trigger loading when URL params modify
  useEffect(() => {
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    const sort = searchParams.get('sort_by') || 'popularity';

    setSearchFilter(search);
    setCategoryFilter(category);
    // Note: brand query params could be handled
    const brand = searchParams.get('brand') || '';
    setBrandFilter(brand);
    
    // Map 'brands' routing type to sorting or brand filter
    if (sort === 'brands') {
      setSortBy('popularity'); // fallback or handle differently
      // Let's set it
    } else {
      setSortBy(sort);
    }

    fetchFilteredProducts(search, category, brand, sort);
  }, [searchParams]);

  const fetchFilteredProducts = async (
    search: string,
    category: string,
    brand: string,
    sort: string
  ) => {
    setIsLoading(true);
    try {
      // Build query string
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category) params.append('category', category);
      if (brand) params.append('brand', brand);
      
      // Map frontend sorts to backend api sorts
      if (sort === 'price_asc' || sort === 'price_desc' || sort === 'newest' || sort === 'popularity') {
        params.append('sort_by', sort);
      } else if (sort === 'brands') {
        // Backend default sorts by popularity but let's query all
        params.append('sort_by', 'popularity');
      }

      const res = await fetch(`${API_URL}/api/products?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      } else {
        throw new Error('Failed to load products');
      }
    } catch (err) {
      console.error(err);
      setError('Could not establish secure vault connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyFilters = (newCat: string, newBrand: string, newSort: string) => {
    const params = new URLSearchParams();
    
    // Preserve current search query if exists
    const currentSearch = searchParams.get('search');
    if (currentSearch) params.append('search', currentSearch);
    
    if (newCat) params.append('category', newCat);
    if (newBrand) params.append('brand', newBrand);
    if (newSort) params.append('sort_by', newSort);

    router.push(`/shop?${params.toString()}`);
  };

  const handleClearAll = () => {
    setSearchFilter('');
    setCategoryFilter('');
    setBrandFilter('');
    setSortBy('popularity');
    router.push('/shop');
  };

  return (
    <div className={styles.shop}>
      {/* Page Title */}
      <div className={styles.header}>
        <span className={styles.tag}>VAULT INVENTORY</span>
        <h1>THE DROPS</h1>
        <p>Premium limits. Curated elements. Designed to rule.</p>
      </div>

      <div className={styles.container}>
        {/* Sidebar Filters */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <SlidersHorizontal size={18} className={styles.redIcon} />
            <h3>Filter Inventory</h3>
            {(categoryFilter || brandFilter || searchFilter || sortBy !== 'popularity') && (
              <button onClick={handleClearAll} className={styles.clearBtn}>
                Clear
              </button>
            )}
          </div>

          {/* Active Search indicators */}
          {searchFilter && (
            <div className={styles.activeSearch}>
              <span>Search: "{searchFilter}"</span>
              <button onClick={() => {
                const params = new URLSearchParams(searchParams.toString());
                params.delete('search');
                router.push(`/shop?${params.toString()}`);
              }}>
                <X size={12} />
              </button>
            </div>
          )}

          {/* Category Filter */}
          <div className={styles.filterSection}>
            <h4>Cap Styles</h4>
            <div className={styles.options}>
              {['Snapbacks', 'Dad Caps', 'Camp Caps', 'Fitted Caps', 'Streetwear', 'Truckers'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleApplyFilters(categoryFilter === cat.toLowerCase() ? '' : cat.toLowerCase(), brandFilter, sortBy)}
                  className={`${styles.filterOpt} ${categoryFilter === cat.toLowerCase() ? styles.activeOpt : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          <div className={styles.filterSection}>
            <h4>Streetwear Brands</h4>
            <div className={styles.options}>
              {['Supreme', 'BAPE', 'Off-White', 'Stüssy', 'Carhartt WIP', 'New Era'].map((brand) => (
                <button
                  key={brand}
                  onClick={() => handleApplyFilters(categoryFilter, brandFilter === brand.toLowerCase() ? '' : brand.toLowerCase(), sortBy)}
                  className={`${styles.filterOpt} ${brandFilter === brand.toLowerCase() ? styles.activeOpt : ''}`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Catalog Grid Area */}
        <main className={styles.mainContent}>
          {/* Top catalog sorting bar */}
          <div className={styles.catalogBar}>
            <div className={styles.resultsCount}>
              <Grid size={16} />
              <span>{products.length} Products Found</span>
            </div>

            <div className={styles.sortSelector}>
              <span className={styles.sortLabel}>Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => handleApplyFilters(categoryFilter, brandFilter, e.target.value)}
                className={styles.selectInput}
              >
                <option value="popularity">Hyped & Popularity</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="newest">New Releases</option>
              </select>
            </div>
          </div>

          {/* Product Grid Area */}
          {isLoading ? (
            <div className={styles.skeletonGrid}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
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
              <button onClick={() => fetchFilteredProducts(searchFilter, categoryFilter, brandFilter, sortBy)} className="streetwear-btn" style={{ marginTop: '1rem' }}>
                Retry Sync
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className={styles.emptyState}>
              <h3>No Streetwear Found</h3>
              <p>The vault is currently empty for these filter configurations.</p>
              <button onClick={handleClearAll} className="streetwear-btn" style={{ marginTop: '1.5rem' }}>
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className={styles.productGrid}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <React.Suspense fallback={
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888' }}>
        Loading catalog drops...
      </div>
    }>
      <ShopContent />
    </React.Suspense>
  );
}



