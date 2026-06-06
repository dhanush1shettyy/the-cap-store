'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ShoppingBag, User, Search, ChevronDown, LogOut, ChevronRight, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { totalItems, setIsCartDrawerOpen } = useCart();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load search query from URL if exists
  useEffect(() => {
    const q = searchParams.get('search');
    if (q) setSearchQuery(q);
  }, [searchParams]);

  // Handle sticky border on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
        setIsSubmenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/shop');
    }
  };

  const handleShopDropdownClick = (type: string) => {
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    if (type === 'all') {
      router.push('/shop');
    } else if (type === 'brands') {
      router.push('/shop?sort_by=brands');
    } else if (type === 'popularity') {
      router.push('/shop?sort_by=popularity');
    }
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logoLink}>
          <span className={styles.logoText}>
            THE CAP <span className={styles.logoRed}>STORE</span>
          </span>
        </Link>

        {/* Main Nav */}
        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>
          <Link href="/" className={styles.navLink} onClick={() => setIsMobileMenuOpen(false)}>
            Home
          </Link>
          
          {/* Shop Dropdown */}
          <div className={styles.dropdownContainer} ref={dropdownRef}>
            <button 
              className={styles.dropdownBtn}
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              onMouseEnter={() => setIsDropdownOpen(true)}
            >
              Shop <ChevronDown size={14} className={isDropdownOpen ? styles.rotateIcon : ''} />
            </button>
            {isDropdownOpen && (
              <div 
                className={styles.dropdownMenu}
                onMouseLeave={() => {
                  setIsDropdownOpen(false);
                  setIsSubmenuOpen(false);
                }}
              >
                <button 
                  onClick={() => handleShopDropdownClick('all')} 
                  className={styles.dropdownItem}
                >
                  Shop All Caps
                </button>
                <div className={styles.dropdownDivider}></div>
                <div className={styles.submenuContainer}>
                  <div 
                    className={styles.dropdownItemWithChevron}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsSubmenuOpen(!isSubmenuOpen);
                    }}
                  >
                    <span>Shop by Brand</span>
                    <ChevronRight size={14} className={styles.chevronIcon} />
                  </div>
                  <div className={`${styles.submenu} ${isSubmenuOpen ? styles.submenuShow : ''}`}>
                    {['Supreme', 'BAPE', 'Off-White', 'Stüssy', 'Carhartt WIP', 'New Era'].map((brand) => (
                      <button
                        key={brand}
                        onClick={() => {
                          setIsDropdownOpen(false);
                          setIsSubmenuOpen(false);
                          setIsMobileMenuOpen(false);
                          router.push(`/shop?brand=${encodeURIComponent(brand)}`);
                        }}
                        className={styles.dropdownItem}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>
                <div className={styles.dropdownDivider}></div>
                <button 
                  onClick={() => handleShopDropdownClick('popularity')} 
                  className={styles.dropdownItem}
                >
                  Shop by Popularity
                </button>
              </div>
            )}
          </div>

          <Link href="/about" className={styles.navLink} onClick={() => setIsMobileMenuOpen(false)}>
            About Us
          </Link>
          <Link href="/contact" className={styles.navLink} onClick={() => setIsMobileMenuOpen(false)}>
            Contact Us
          </Link>
        </nav>

        {/* Right Action panel */}
        <div className={styles.actions}>
          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
            <input
              type="text"
              placeholder="Search streetwear..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
            <button type="submit" className={styles.searchBtn} aria-label="Search">
              <Search size={18} />
            </button>
          </form>

          {/* Orders */}
          <Link href="/profile" className={styles.cartIconBtn} title="My Orders" aria-label="My Orders">
            <Package size={20} />
          </Link>

          {/* Cart Toggle */}
          <button 
            className={styles.cartIconBtn} 
            onClick={() => setIsCartDrawerOpen(true)}
            aria-label="Open Shopping Cart"
          >
            <ShoppingBag size={20} />
            {totalItems > 0 && (
              <span className={styles.cartBadge}>{totalItems}</span>
            )}
          </button>

          {/* User Auth */}
          {user ? (
            <div className={styles.profileMenuContainer}>
              <Link href="/profile" className={styles.userIconLink} title="View Profile">
                <User size={20} />
              </Link>
              <button onClick={logout} className={styles.logoutBtn} title="Log Out">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link href="/login" className={styles.loginBtn} title="Sign In">
              <User size={20} />
            </Link>
          )}

          {/* Mobile menu toggle */}
          <button 
            className={styles.mobileToggle}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`${styles.hamburger} ${isMobileMenuOpen ? styles.hamburgerOpen : ''}`}></span>
          </button>
        </div>
      </div>
    </header>
  );
};
