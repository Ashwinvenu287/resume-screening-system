import React, { useState, useEffect } from 'react';
import { GraduationCap, Menu, X, Activity } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{ 
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      transition: 'all 0.3s ease',
      padding: isScrolled ? '0.75rem 0' : '1.5rem 0',
      background: isScrolled ? 'rgba(2, 6, 23, 0.8)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(12px)' : 'none',
      borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.05)' : 'none'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ 
            background: 'var(--gradient-brand)', 
            padding: '0.625rem', 
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(225, 37, 27, 0.4)'
          }}>
            <GraduationCap color="white" size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', margin: 0, letterSpacing: '-0.02em' }}>MIT-WPU</h1>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>AI Talent Screener</p>
          </div>
        </div>
        
        {/* Desktop Nav */}
        <nav style={{ display: 'none', '@media (min-width: 1024px)': { display: 'flex' }, alignItems: 'center', gap: '2.5rem' }} className="hidden lg:flex">
          <a href="#" style={{ color: 'var(--color-text-primary)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>Home</a>
          <a href="#how-it-works" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600, transition: 'color 0.2s' }}>How it Works</a>
          <a href="#" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600, transition: 'color 0.2s' }}>Documentation</a>
          <div style={{ width: '1px', height: '24px', background: 'var(--border-color)' }}></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={16} color="var(--color-success)" />
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-success)' }}>API LIVE</span>
          </div>
          <button className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.8125rem' }}>HR Portal</button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          style={{ display: 'flex', '@media (min-width: 1024px)': { display: 'none' } }} 
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div style={{ 
          position: 'absolute', 
          top: '100%', 
          left: 0, 
          right: 0, 
          background: 'var(--color-bg-primary)', 
          borderBottom: '1px solid var(--border-color)',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          zIndex: 99
        }}>
          <a href="#" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-text-primary)', textDecoration: 'none', fontSize: '1rem', fontWeight: 600 }}>Home</a>
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '1rem', fontWeight: 600 }}>How it Works</a>
          <a href="#" onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '1rem', fontWeight: 600 }}>Documentation</a>
          <button className="btn btn-primary">HR Portal</button>
        </div>
      )}
    </header>
  );
}
