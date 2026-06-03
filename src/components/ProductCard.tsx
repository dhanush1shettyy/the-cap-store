'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <Link href={`/product/${product.id}`} className={styles.card}>
      {/* Image container */}
      <div className={styles.imageContainer}>
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.image}
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <div className={styles.imagePlaceholder}>CAP IMAGE</div>
        )}
        
        {/* Overlay Actions */}
        <div className={styles.overlay}>
          <div className={styles.overlayInner}>
            <button 
              onClick={handleAddToCart} 
              className={styles.overlayBtn} 
              title="Add to Cart"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingBag size={18} />
            </button>
            <span className={styles.overlayLinkBtn} aria-hidden="true">
              <Eye size={18} />
            </span>
          </div>
        </div>

        {/* Hot tag if popularity is very high */}
        {product.popularity >= 9.5 && (
          <span className={styles.badge}>HYPED</span>
        )}
      </div>

      {/* Info details */}
      <div className={styles.info}>
        <span className={styles.brand}>{product.brand}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.desc}>
          {product.description || 'Premium streetwear headwear.'}
        </p>
        <div className={styles.priceRow}>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
          <span className={styles.category}>{product.category}</span>
        </div>
      </div>
    </Link>
  );
};
