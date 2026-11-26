import React, { useState } from 'react';
import ScoreRing from './ScoreRing';
import { Check, X, Award, Briefcase, User, RefreshCcw, Download, LayoutGrid, List } from 'lucide-react';

export default function ResultsDashboard({ results, onReset }) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
  if (!results || results.length === 0) return null;

  const averageScore = (results.reduce((acc, curr) => acc + curr.final_score, 0) / results.length).toFixed(1);
  const topCandidate = results[0];

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0' }}>
      {/* Summary Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-end', 
        marginBottom: '3rem',
        flexWrap: 'wrap',
        gap: '2rem'
      }}>
        <div>
          <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Screening Results</h2>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px' }}>
            We've analyzed {results.length} resumes against your job description. Here are the top matches identified by our NLP engine.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline" onClick={() => setViewMode(viewMode === 'grid' ? 'table' : 'grid')}>
            {viewMode === 'grid' ? <List size={18} /> : <LayoutGrid size={18} />}
            {viewMode === 'grid' ? 'Table View' : 'Grid View'}
          </button>
          <button className="btn btn-primary" onClick={onReset}>
            <RefreshCcw size={18} /> New Screening
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '1.5rem', 
        marginBottom: '3rem' 
      }}>
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Avg. Match Score</p>
          <h3 style={{ fontSize: '2.5rem', color: 'var(--color-primary)' }}>{averageScore}%</h3>
        </div>
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Top Match</p>
          <h3 style={{ fontSize: '1.5rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{topCandidate.name || "Candidate #1"}</h3>
        </div>
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Total Screened</p>
          <h3 style={{ fontSize: '2.5rem', color: 'var(--color-secondary)' }}>{results.length}</h3>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="results-grid">
          {results.map((resume, idx) => (
            <div key={idx} className="glass-panel animate-slide-up" style={{ 
              padding: '2.5rem',
              animationDelay: `${idx * 100}ms`,
              position: 'relative',
              overflow: 'hidden'
            }}>
              {idx === 0 && (
                <div style={{ 
                  position: 'absolute', 
                  top: '1rem', 
                  right: '1rem', 
                  background: 'var(--gradient-brand)',
                  color: 'white',
                  padding: '0.25rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}>
                  <Award size={14} /> BEST MATCH
                </div>
              )}

              <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <ScoreRing score={resume.final_score} size={100} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {resume.name || `Candidate ${idx + 1}`}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Briefcase size={14} /> {resume.filename}
                  </p>
                  <div style={{ marginTop: '1rem' }}>
                    <span className="chip" style={{ 
                      background: resume.decision === 'STRONG MATCH' ? 'var(--color-success-bg)' : 
                                 resume.decision === 'PARTIAL MATCH' ? 'var(--color-warning-bg)' : 'var(--color-error-bg)',
                      color: resume.decision === 'STRONG MATCH' ? 'var(--color-success)' : 
                             resume.decision === 'PARTIAL MATCH' ? 'var(--color-warning)' : 'var(--color-error)'
                    }}>
                      {resume.decision}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <h4 style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <Check size={14} /> MATCHED SKILLS
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {resume.matched_skills.slice(0, 5).map((skill, sIdx) => (
                      <span key={sIdx} style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '4px' }}>{skill}</span>
                    ))}
                    {resume.matched_skills.length > 5 && <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>+{resume.matched_skills.length - 5} more</span>}
                  </div>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-error)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <X size={14} /> MISSING SKILLS
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {resume.missing_skills.slice(0, 5).map((skill, sIdx) => (
                      <span key={sIdx} style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '4px' }}>{skill}</span>
                    ))}
                    {resume.missing_skills.length > 5 && <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>+{resume.missing_skills.length - 5} more</span>}
                  </div>
                </div>
              </div>

              <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <div>
                    <p style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Semantic</p>
                    <p style={{ fontSize: '0.875rem', fontWeight: 700 }}>{(resume.semantic_score * 100).toFixed(0)}%</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Skill Match</p>
                    <p style={{ fontSize: '0.875rem', fontWeight: 700 }}>{resume.skill_score.toFixed(0)}%</p>
                  </div>
                </div>
                <button style={{ color: 'var(--color-primary)', fontSize: '0.875rem', fontWeight: 600 }}>Full Report →</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>RANK</th>
                <th style={{ padding: '1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>CANDIDATE</th>
                <th style={{ padding: '1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>SCORE</th>
                <th style={{ padding: '1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>DECISION</th>
                <th style={{ padding: '1.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {results.map((resume, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '1.5rem', fontWeight: 700 }}>#{idx + 1}</td>
                  <td style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--color-bg-highlight)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={16} />
                      </div>
                      <div>
                        <p style={{ fontSize: '0.9375rem', fontWeight: 600 }}>{resume.name || `Candidate ${idx + 1}`}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{resume.filename}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: '100px', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${resume.final_score}%`, height: '100%', background: 'var(--color-primary)' }}></div>
                      </div>
                      <span style={{ fontWeight: 700 }}>{resume.final_score.toFixed(0)}%</span>
                    </div>
                  </td>
                  <td style={{ padding: '1.5rem' }}>
                    <span className="chip" style={{ 
                      background: resume.decision === 'STRONG MATCH' ? 'var(--color-success-bg)' : 
                                 resume.decision === 'PARTIAL MATCH' ? 'var(--color-warning-bg)' : 'var(--color-error-bg)',
                      color: resume.decision === 'STRONG MATCH' ? 'var(--color-success)' : 
                             resume.decision === 'PARTIAL MATCH' ? 'var(--color-warning)' : 'var(--color-error)'
                    }}>
                      {resume.decision}
                    </span>
                  </td>
                  <td style={{ padding: '1.5rem' }}>
                    <button className="btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
