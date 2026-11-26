import React, { useState, useEffect } from 'react';

export default function ScoreRing({ score, size = 100, strokeWidth = 8 }) {
  const [displayScore, setDisplayScore] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (displayScore / 100) * circumference;
  
  // Count-up animation
  useEffect(() => {
    let start = 0;
    const end = Math.round(score);
    if (start === end) {
      setDisplayScore(end);
      return;
    }
    
    let timer = setInterval(() => {
      start += 1;
      setDisplayScore(start);
      if (start === end) clearInterval(timer);
    }, 1500 / end);
    
    return () => clearInterval(timer);
  }, [score]);

  // Determine color based on score (0-100)
  let color = 'var(--color-error)'; // < 50
  if (score >= 75) color = 'var(--color-success)'; // >= 75
  else if (score >= 50) color = 'var(--color-warning)'; // 50-74

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Background ring */}
      <svg width={size} height={size} style={{ position: 'absolute', transform: 'rotate(-90deg)', overflow: 'visible' }}>
        <defs>
          <filter id={`glow-${Math.round(score)}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <circle
          stroke="rgba(255, 255, 255, 0.05)"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Progress ring */}
        <circle
          stroke={color}
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          filter={`url(#glow-${Math.round(score)})`}
          style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.3s ease' }}
        />
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: size * 0.3, fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: 1, fontFamily: 'Outfit, sans-serif' }}>
          {displayScore}
        </span>
        <span style={{ fontSize: size * 0.12, color: 'var(--color-text-muted)', fontWeight: 600 }}>%</span>
      </div>
    </div>
  );
}
