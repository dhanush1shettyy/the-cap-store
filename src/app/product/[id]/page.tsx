'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingBag, ArrowLeft, Plus, Minus, Star, Heart, Shield } from 'lucide-react';
import { ProductCard } from '../../../components/ProductCard';
import { Product } from '../../../types';
import { useCart } from '../../../context/CartContext';
import { API_URL } from '../../../context/AuthContext';
import { formatPrice } from '../../../utils/currency';
import { PENDING_CHECKOUT_KEY, createCheckoutItem } from '../../../utils/orderStorage';
import styles from '../product.module.css';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const router = useRouter();
  const { addToCart } = useCart();

  const [productId, setProductId] = useState<number | null>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavorited, setIsFavorited] = useState(false);

  // Unwrap route params
  useEffect(() => {
    params.then((p) => {
      setProductId(parseInt(p.id));
    });
  }, [params]);

  // Load product and related ones once ID is resolved
  useEffect(() => {
    if (productId) {
      fetchProductDetails(productId);
    }
  }, [productId]);

  const fetchProductDetails = async (id: number) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/products/${id}`);
      if (res.ok) {
        const prodData: Product = await res.json();
        setProduct(prodData);
        setQuantity(1); // reset quantity on load
        
        // Fetch related products (matching current category)
        fetchRelated(prodData.category, id);
      } else {
        throw new Error('Product not found');
      }
    } catch (err) {
      console.error(err);
      setError('Could not retrieve product information.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRelated = async (category: string, currentId: number) => {
    try {
      const res = await fetch(`${API_URL}/api/products?category=${encodeURIComponent(category)}`);
      if (res.ok) {
        const data: Product[] = await res.json();
        // Exclude current product
        const filtered = data.filter((p) => p.id !== currentId);
        setRelatedProducts(filtered.slice(0, 3)); // show top 3
      }
    } catch (err) {
      console.error('Error fetching related products:', err);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const handleBuyNow = () => {
    if (product) {
      localStorage.setItem(
        PENDING_CHECKOUT_KEY,
        JSON.stringify({
          items: [createCheckoutItem(product, quantity)],
          source: 'buy_now',
        })
      );
      router.push('/checkout/details');
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>Opening vault storage...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className={styles.errorContainer}>
        <h3>Crown Missing</h3>
        <p>{error || 'This product drop has expired or does not exist.'}</p>
        <button onClick={() => router.push('/shop')} className="streetwear-btn" style={{ marginTop: '1.5rem' }}>
          Back to Inventory
        </button>
      </div>
    );
  }

  return (
    <div className={styles.productPage}>
      <div className={styles.container}>
        {/* Back navigation */}
        <button onClick={() => router.back()} className={styles.backBtn}>
          <ArrowLeft size={16} /> <span>Back</span>
        </button>

        {/* Product Grid */}
        <div className={styles.mainGrid}>
          {/* Left panel: Large cap image */}
          <div className={styles.imageSection}>
            <div className={styles.imageWrapper}>
              {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className={styles.image}
              loading="lazy"
            />
              ) : (
                <div className={styles.imagePlaceholder}>STREETWEAR CROWN</div>
              )}
            </div>
          </div>

          {/* Right panel: Details */}
          <div className={styles.detailSection}>
            <span className={styles.brand}>{product.brand}</span>
            <h1 className={styles.title}>{product.name}</h1>
            
            {/* Hype ratings */}
            <div className={styles.ratingRow}>
              <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={14} className={styles.starIcon} fill={n <= 4 ? 'var(--primary-red)' : 'none'} />
                ))}
              </div>
              <span className={styles.hypeIndex}>Hype Index: {product.popularity}</span>
            </div>

            <div className={styles.priceRow}>
              <span className={styles.price}>{formatPrice(product.price)}</span>
              {product.stock > 0 ? (
                <span className={styles.stockBadge}>IN VAULT ({product.stock} LEFT)</span>
              ) : (
                <span className={styles.outStockBadge}>SOLD OUT</span>
              )}
            </div>

            <p className={styles.description}>
              {product.description || 'Exclusive limited streetwear piece. Engineered with heavy twill structure and signature adjustments.'}
            </p>

            {/* Controls */}
            {product.stock > 0 && (
              <div className={styles.actionsPanel}>
                <div className={styles.quantitySection}>
                  <span className={styles.panelLabel}>Quantity:</span>
                  <div className={styles.counter}>
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      className={styles.counterBtn}
                    >
                      <Minus size={14} />
                    </button>
                    <span className={styles.counterValue}>{quantity}</span>
                    <button 
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      disabled={quantity >= product.stock}
                      className={styles.counterBtn}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className={styles.cartButtons}>
                  <button 
                    onClick={handleAddToCart}
                    className="streetwear-btn"
                    style={{ flex: 1, padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem' }}
                  >
                    <ShoppingBag size={18} />
                    <span>ADD</span>
                  </button>
                  
                  <button 
                    onClick={handleBuyNow}
                    className="streetwear-btn"
                    style={{ flex: 1, padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'white', color: 'black' }}
                  >
                    <span>BUY NOW</span>
                  </button>
                  
                  <button 
                    onClick={() => setIsFavorited(!isFavorited)}
                    className={`${styles.favBtn} ${isFavorited ? styles.favorited : ''}`}
                    aria-label="Add to wishlist"
                  >
                    <Heart size={20} fill={isFavorited ? 'var(--primary-red)' : 'none'} />
                  </button>
                </div>
              </div>
            )}

            {/* Trust badge */}
            <div className={styles.trustFooter}>
              <div className={styles.trustItem}>
                <Shield size={16} className={styles.trustIcon} />
                <span>Verified Authentic dropped streetwear.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className={styles.related}>
            <div className={styles.relatedHeader}>
              <span>RECOMMENDATIONS</span>
              <h2>Complete the Look</h2>
            </div>
            <div className={styles.relatedGrid}>
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
