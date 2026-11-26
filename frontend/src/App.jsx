import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import ResultsDashboard from './components/ResultsDashboard';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import LoadingState from './components/LoadingState';
import { rankResumes, checkHealth } from './services/api';
import { Sparkles, Zap, ArrowRight, ShieldCheck, Cpu, Globe } from 'lucide-react';
import './App.css';

function App() {
  const [jdFile, setJdFile] = useState(null);
  const [resumeFiles, setResumeFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [apiReady, setApiReady] = useState(true);

  useEffect(() => {
    async function verifyBackend() {
      const status = await checkHealth();
      setApiReady(status.ok);
    }
    verifyBackend();
  }, []);

  const handleAnalyze = async () => {
    if (!jdFile || resumeFiles.length === 0) {
      setError("Please provide both a Job Description and at least one Resume.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await rankResumes(jdFile, resumeFiles);
      if (response.success) {
        setResults(response.data);
        // Scroll to results after a small delay
        setTimeout(() => {
          document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        setError(response.error);
      }
    } catch (err) {
      setError("An unexpected error occurred while communicating with the server.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setJdFile(null);
    setResumeFiles([]);
    setResults(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentStep = !jdFile ? 1 : resumeFiles.length === 0 ? 2 : 3;

  return (
    <div className="app-wrapper">
      <div className="bg-grid"></div>
      
      <Header />
      
      <main className="main-content">
        {/* Hero Section */}
        {!results && !isLoading && (
          <section className="hero container animate-fade-in">
            <div className="hero-badge">
              <Sparkles size={16} /> <span>MIT-WPU Mini Project • DS & BDA</span>
            </div>
            <h1 className="hero-title">
              The Next Generation of <br />
              <span className="text-gradient">Intelligent Recruitment</span>
            </h1>
            <p className="hero-description">
              Stop manually scanning resumes. Our NLP engine uses advanced semantic matching and TF-IDF analysis to rank candidates with clinical precision in seconds.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary pulse-glow" onClick={() => document.getElementById('screening-section').scrollIntoView({ behavior: 'smooth' })}>
                Get Started <ArrowRight size={18} />
              </button>
              <button className="btn btn-outline" onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}>
                Learn More
              </button>
            </div>
            
            <div style={{ 
              marginTop: '4rem', 
              display: 'flex', 
              justifyContent: 'center', 
              gap: '3rem',
              opacity: 0.6,
              fontSize: '0.875rem',
              fontWeight: 600,
              color: 'var(--color-text-muted)'
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldCheck size={16} /> Secure Parsing</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Cpu size={16} /> NLP Powered</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Globe size={16} /> Cloud Ready</span>
            </div>
          </section>
        )}

        {/* How It Works Section */}
        {!results && !isLoading && <HowItWorks />}

        {/* Screening Section */}
        <section id="screening-section" className="section container">
          {!results && !isLoading ? (
            <div className="upload-container">
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Start Screening</h2>
                <p style={{ color: 'var(--color-text-secondary)' }}>Follow the steps below to begin your analysis</p>
              </div>

              {/* Stepper */}
              <div className="stepper">
                <div className={`step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
                  <div className="step-number">{currentStep > 1 ? '✓' : '1'}</div>
                  <span className="step-label">Job Desc</span>
                </div>
                <div className={`step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
                  <div className="step-number">{currentStep > 2 ? '✓' : '2'}</div>
                  <span className="step-label">Resumes</span>
                </div>
                <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
                  <div className="step-number">3</div>
                  <span className="step-label">Analyze</span>
                </div>
              </div>

              <div className="glass-panel upload-card animate-slide-up">
                <FileUpload 
                  label="1. Upload Job Description" 
                  subtext="PDF, DOCX, or TXT (Max 2MB)"
                  accept=".pdf,.docx,.txt"
                  selectedFiles={jdFile}
                  onFileSelect={setJdFile}
                />
                
                <FileUpload 
                  label="2. Upload Resumes" 
                  subtext="Upload up to 5 candidate profiles"
                  accept=".pdf,.docx,.txt"
                  isMulti={true}
                  maxFiles={5}
                  selectedFiles={resumeFiles}
                  onFileSelect={setResumeFiles}
                />

                <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
                  {!apiReady && (
                    <div style={{ 
                      marginBottom: '1.5rem', 
                      padding: '1rem', 
                      background: 'var(--color-error-bg)', 
                      borderRadius: 'var(--radius-md)',
                      color: 'var(--color-error)',
                      fontSize: '0.875rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem'
                    }}>
                      <zap size={16} /> <strong>Warning:</strong> Backend API is offline. Please start the Python server.
                    </div>
                  )}
                  
                  <button 
                    className="btn btn-primary" 
                    style={{ width: '100%', padding: '1rem' }}
                    onClick={handleAnalyze}
                    disabled={!jdFile || resumeFiles.length === 0}
                  >
                    <Zap size={18} /> Run AI Analysis
                  </button>
                  
                  {error && (
                    <p style={{ color: 'var(--color-error)', fontSize: '0.875rem', marginTop: '1rem', textAlign: 'center' }}>
                      {error}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : isLoading ? (
            <LoadingState />
          ) : (
            <div id="results-section" className="container">
              <ResultsDashboard results={results} onReset={handleReset} />
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
