'use client';
export const dynamic = 'force-dynamic';

import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, Sparkles } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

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
          }}>TRANSMISSION</span>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-0.04em' }}>
            CONNECT WITH VAULT
          </h1>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '1.05rem',
            maxWidth: '600px',
            margin: '0.8rem auto 0 auto',
            lineHeight: '1.6',
          }}>
            Feedback, questions, drop partnerships? Secure a connection channel to the street team.
          </p>
        </div>

        {/* Contact Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '5rem',
        }}>
          {/* Left panel: Form */}
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            padding: '3rem',
          }}>
            {submitted ? (
              <div style={{
                textAlign: 'center',
                padding: '3rem 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Sparkles size={48} style={{ color: 'var(--primary-red)', marginBottom: '1.5rem', filter: 'drop-shadow(0 0 8px var(--primary-red-glow))' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>TRANSMISSION SECURED</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Frequency locked. Our street operations team will respond to your coordinates within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="c-name" style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    color: 'var(--text-secondary)',
                    letterSpacing: '0.05em',
                  }}>Your Name</label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    placeholder="Travis Recruit"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      backgroundColor: '#050505',
                      border: '1px solid var(--border-color)',
                      color: 'white',
                      padding: '0.9rem 1.2rem',
                      fontSize: '0.9rem',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="c-email" style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    color: 'var(--text-secondary)',
                    letterSpacing: '0.05em',
                  }}>Email Address</label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    placeholder="travis@squad.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      backgroundColor: '#050505',
                      border: '1px solid var(--border-color)',
                      color: 'white',
                      padding: '0.9rem 1.2rem',
                      fontSize: '0.9rem',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="c-message" style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    color: 'var(--text-secondary)',
                    letterSpacing: '0.05em',
                  }}>Your Message</label>
                  <textarea
                    id="c-message"
                    required
                    rows={5}
                    placeholder="Write your drop request..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{
                      backgroundColor: '#050505',
                      border: '1px solid var(--border-color)',
                      color: 'white',
                      padding: '0.9rem 1.2rem',
                      fontSize: '0.9rem',
                      fontFamily: 'inherit',
                      resize: 'vertical',
                    }}
                  />
                </div>

                <button type="submit" className="streetwear-btn" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                  padding: '1rem',
                  marginTop: '0.5rem',
                }}>
                  <Send size={16} /> <span>TRANSMIT REQUEST</span>
                </button>
              </form>
            )}
          </div>

          {/* Right panel: Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              padding: '2.5rem',
            }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: 800,
                borderBottom: '1px solid var(--border-color)',
                paddingBottom: '0.8rem',
                marginBottom: '1.5rem',
              }}>Primary Headquarters</h3>
              
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: 0 }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', fontSize: '0.95rem' }}>
                  <MapPin size={20} style={{ color: 'var(--primary-red)', flexShrink: 0, marginTop: '0.1rem' }} />
                  <div>
                    <span style={{ display: 'block', color: 'white', fontWeight: 'bold' }}>HQ Coordinates</span>
                    <span style={{ color: 'var(--text-secondary)' }}>132 Streetwear Blvd, Vault 4, NY 10001</span>
                  </div>
                </li>

                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', fontSize: '0.95rem' }}>
                  <Phone size={20} style={{ color: 'var(--primary-red)', flexShrink: 0, marginTop: '0.1rem' }} />
                  <div>
                    <span style={{ display: 'block', color: 'white', fontWeight: 'bold' }}>Vault Frequency</span>
                    <span style={{ color: 'var(--text-secondary)' }}>+1 (800) 555-CAPS (Mon-Fri 10am - 8pm EST)</span>
                  </div>
                </li>

                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', fontSize: '0.95rem' }}>
                  <Mail size={20} style={{ color: 'var(--primary-red)', flexShrink: 0, marginTop: '0.1rem' }} />
                  <div>
                    <span style={{ display: 'block', color: 'white', fontWeight: 'bold' }}>Dossier Email</span>
                    <span style={{ color: 'var(--text-secondary)' }}>vault@thecapstore.com</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Drop partnerships */}
            <div style={{
              backgroundColor: '#0c0c0c',
              border: '1px solid var(--border-color)',
              padding: '2.5rem',
            }}>
              <h4 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                fontWeight: 900,
                color: 'var(--primary-red)',
                letterSpacing: '0.05em',
                marginBottom: '0.8rem',
              }}>PARTNERSHIP CHANNELS</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.6' }}>
                Are you a streetwear brand or designer interested in staging limited capsule drops in our e-commerce vault? Initiate contact by emailing our drop directors at **drops@thecapstore.com**.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Inline styles for inputs focus */}
      <style jsx global>{`
        input:focus, textarea:focus {
          border-color: var(--primary-red) !important;
          box-shadow: 0 0 10px var(--primary-red-glow) !important;
        }
      `}</style>
    </div>
  );
}




