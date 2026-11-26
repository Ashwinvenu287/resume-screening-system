import React from 'react';

export default function Footer() {
  return (
    <footer className="glass-panel" style={{ 
      margin: '4rem auto 2rem', 
      maxWidth: '1280px', 
      padding: '3rem 2rem',
      borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0'
    }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '3rem',
        marginBottom: '3rem'
      }}>
        <div style={{ maxWidth: '300px' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>MIT-WPU</h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
            Empowering the next generation of data scientists and big data analysts with state-of-the-art AI tools and technologies.
          </p>
        </div>
        
        <div>
          <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--color-text-primary)' }}>Project</h4>
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li><a href="#" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>Resume Screener</a></li>
            <li><a href="#" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>NLP Engine</a></li>
            <li><a href="#" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>Documentation</a></li>
          </ul>
        </div>
        
        <div>
          <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--color-text-primary)' }}>Resources</h4>
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li><a href="#" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>Data Science Hub</a></li>
            <li><a href="#" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>MIT-WPU Portal</a></li>
            <li><a href="#" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'color 0.2s' }}>API Reference</a></li>
          </ul>
        </div>
      </div>
      
      <div style={{ 
        paddingTop: '2rem', 
        borderTop: '1px solid var(--border-color)', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
          © 2026 MIT-WPU Semester 2 Mini Project. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Privacy Policy</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
