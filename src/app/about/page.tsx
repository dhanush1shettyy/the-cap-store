'use client';
export const dynamic = 'force-dynamic';

import React, { Suspense } from 'react';
import { ShieldCheck, Zap, Flame, Crown } from 'lucide-react';

export default function AboutPage() {
  return (
    <div style={{
      padding: '6rem 0 8rem 0',
      backgroundColor: '#050505',
      minHeight: '100vh',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem',
      }}>
        {/* Banner */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.85rem',
            fontWeight: 900,
            color: 'var(--primary-red)',
            letterSpacing: '0.15em',
            display: 'block',
            marginBottom: '0.5rem',
          }}>THE MANIFESTO</span>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-0.04em' }}>
            VAULT HISTORY
          </h1>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '1.05rem',
            maxWidth: '600px',
            margin: '0.8rem auto 0 auto',
            lineHeight: '1.6',
          }}>
            Born on the pavement. Engineered for individual character. We provide crowns for streetwear culture.
          </p>
        </div>

        {/* Narrative columns */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '5rem',
          alignItems: 'center',
          marginBottom: '6rem',
        }}>
          <div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1.5rem', color: 'white' }}>
              Engineered For The Hype
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '1.2rem' }}>
              Established in 2026, **The Cap Store** began as an underground vault in New York supplying extremely rare vintage snapbacks and unreleased trucker caps to streetwear purists.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.7' }}>
              We believe a cap is not a simple accessory—it is the crown of your aesthetic. It sits at the absolute peak, dictating the volume of your character. That is why we source only verified, authentic drops, securing limited run vaults from Tokyo to Paris.
            </p>
          </div>

          <div style={{
            border: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-card)',
            padding: '3rem',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute',
              top: '-15px',
              left: '30px',
              backgroundColor: 'var(--primary-red)',
              color: 'white',
              fontFamily: 'var(--font-heading)',
              fontWeight: 900,
              fontSize: '0.75rem',
              letterSpacing: '0.05em',
              padding: '0.3rem 1rem',
              boxShadow: '0 0 10px var(--primary-red-glow)',
            }}>ESTABLISHED 2026</div>

            <p style={{
              fontStyle: 'italic',
              fontSize: '1.25rem',
              lineHeight: '1.6',
              color: 'white',
              fontWeight: '600',
              fontFamily: 'var(--font-heading)',
            }}>
              "There is no room for standard options. You either wear the crown, or you blend into the gray pavement. The streets recognize their own."
            </p>
            <span style={{
              display: 'block',
              marginTop: '1.5rem',
              fontFamily: 'var(--font-heading)',
              color: 'var(--primary-red)',
              fontWeight: '900',
              fontSize: '0.85rem',
              letterSpacing: '0.08em',
            }}>TRAVIS SCOTT // CHIEF VAULT OFFICER</span>
          </div>
        </div>

        {/* Pillars Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '2rem',
        }}>
          {[
            { icon: <Crown size={28} />, title: 'Premium Sourcing', desc: 'Direct secure drop access to global cap vaults.' },
            { icon: <ShieldCheck size={28} />, title: 'Locked Security', desc: '100% verified authentic or double capital refund.' },
            { icon: <Zap size={28} />, title: 'Hyper Speed', desc: 'Secure packaging and global drop zone shipping.' },
            { icon: <Flame size={28} />, title: 'Limited Run', desc: 'We never restock. Once the drop closes, it goes to the vault history.' },
          ].map((pillar, i) => (
            <div key={i} style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              padding: '2rem',
              textAlign: 'center',
            }}>
              <div style={{
                color: 'var(--primary-red)',
                marginBottom: '1rem',
                display: 'flex',
                justifyContent: 'center',
              }}>{pillar.icon}</div>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '0.5rem', color: 'white' }}>{pillar.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: '1.5' }}>{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 991px) {
          div[style*="gridTemplateColumns"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="gridTemplateColumns: repeat(4"] {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          div[style*="gridTemplateColumns: repeat(4"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}




