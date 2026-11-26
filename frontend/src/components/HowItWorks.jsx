import React from 'react';
import { Upload, Cpu, BarChart3 } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: <Upload size={32} />,
      title: "Upload Documents",
      description: "Upload the job description and candidate resumes in PDF, DOCX, or TXT format."
    },
    {
      icon: <Cpu size={32} />,
      title: "AI Analysis",
      description: "Our NLP engine extracts skills and computes semantic similarity using TF-IDF algorithms."
    },
    {
      icon: <BarChart3 size={32} />,
      title: "Get Results",
      description: "View ranked candidates with detailed skill matching scores and AI-driven recommendations."
    }
  ];

  return (
    <section id="how-it-works" className="section container">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          Our intelligent screening engine uses advanced natural language processing to find the best talent for your organization.
        </p>
      </div>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem' 
      }}>
        {steps.map((step, idx) => (
          <div key={idx} className="glass-panel animate-slide-up" style={{ 
            padding: '3rem 2rem', 
            textAlign: 'center',
            animationDelay: `${idx * 150}ms`
          }}>
            <div style={{ 
              width: '64px', 
              height: '64px', 
              borderRadius: 'var(--radius-md)', 
              background: 'rgba(225, 37, 27, 0.1)', 
              color: 'var(--color-primary)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              border: '1px solid rgba(225, 37, 27, 0.2)'
            }}>
              {step.icon}
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{step.title}</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9375rem', lineHeight: '1.6' }}>
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
