import React, { useState, useEffect } from 'react';
import { Cpu, Search, FileText, Database, Sparkles } from 'lucide-react';

export default function LoadingState() {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    { icon: <FileText size={20} />, label: "Parsing documents..." },
    { icon: <Search size={20} />, label: "Extracting skills..." },
    { icon: <Database size={20} />, label: "Computing TF-IDF matrix..." },
    { icon: <Sparkles size={20} />, label: "Ranking candidates..." }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel animate-fade-in" style={{ 
      padding: '4rem 2rem', 
      textAlign: 'center',
      maxWidth: '600px',
      margin: '4rem auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '2rem'
    }}>
      <div style={{ position: 'relative' }}>
        <div className="animate-spin" style={{ 
          width: '100px', 
          height: '100px', 
          border: '3px solid rgba(255,255,255,0.05)', 
          borderTopColor: 'var(--color-primary)', 
          borderRadius: '50%' 
        }}></div>
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center' 
        }}>
          <Cpu className="animate-pulse" size={40} color="var(--color-primary)" />
        </div>
      </div>
      
      <div>
        <h3 className="text-gradient" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>AI is Thinking...</h3>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>Processing resumes using advanced NLP</p>
      </div>
      
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '1rem', 
        width: '100%', 
        maxWidth: '300px' 
      }}>
        {steps.map((step, idx) => (
          <div key={idx} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '1rem',
            opacity: idx === activeStep ? 1 : 0.4,
            transition: 'opacity 0.3s ease',
            color: idx === activeStep ? 'var(--color-text-primary)' : 'var(--color-text-muted)'
          }}>
            <div style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '50%', 
              background: idx === activeStep ? 'rgba(225, 37, 27, 0.1)' : 'transparent',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: idx === activeStep ? 'var(--color-primary)' : 'inherit',
              border: idx === activeStep ? '1px solid rgba(225, 37, 27, 0.2)' : '1px solid transparent'
            }}>
              {step.icon}
            </div>
            <span style={{ fontSize: '0.875rem', fontWeight: idx === activeStep ? 600 : 400 }}>{step.label}</span>
          </div>
        ))}
      </div>
      
      <div style={{ 
        width: '100%', 
        height: '4px', 
        background: 'rgba(255,255,255,0.05)', 
        borderRadius: 'var(--radius-full)',
        overflow: 'hidden',
        marginTop: '1rem'
      }}>
        <div style={{ 
          width: `${(activeStep + 1) * 25}%`, 
          height: '100%', 
          background: 'var(--color-primary)',
          transition: 'width 1.5s ease'
        }}></div>
      </div>
    </div>
  );
}
