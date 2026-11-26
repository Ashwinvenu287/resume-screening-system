import React, { useCallback, useState } from 'react';
import { UploadCloud, FileText, CheckCircle, X, FileCheck } from 'lucide-react';

export default function FileUpload({ onFileSelect, label, subtext, accept, isMulti = false, maxFiles = 5, selectedFiles = [] }) {
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      if (isMulti) {
        let filesList = Array.from(e.dataTransfer.files);
        if (filesList.length > maxFiles) {
          filesList = filesList.slice(0, maxFiles);
        }
        onFileSelect(filesList);
      } else {
        onFileSelect(e.dataTransfer.files[0]);
      }
    }
  }, [onFileSelect, isMulti, maxFiles]);

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files.length > 0) {
      if (isMulti) {
        let filesList = Array.from(e.target.files);
        if (filesList.length > maxFiles) {
          filesList = filesList.slice(0, maxFiles);
        }
        onFileSelect(filesList);
      } else {
        onFileSelect(e.target.files[0]);
      }
    }
  };

  const removeFile = (e, index) => {
    e.stopPropagation();
    if (isMulti) {
      const newFiles = [...selectedFiles];
      newFiles.splice(index, 1);
      onFileSelect(newFiles);
    } else {
      onFileSelect(null);
    }
  };

  const hasFiles = isMulti ? selectedFiles.length > 0 : !!selectedFiles;

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div style={{ marginBottom: '2rem' }}>
      <label style={{ 
        display: 'block', 
        fontSize: '0.875rem', 
        fontWeight: 600, 
        color: 'var(--color-text-primary)',
        marginBottom: '0.75rem'
      }}>
        {label}
      </label>
      
      <div 
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById(`file-input-${label.replace(/\s+/g, '-')}`).click()}
        style={{
          border: `2px dashed ${isDragActive ? 'var(--color-primary)' : 'var(--border-color)'}`,
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem 2rem',
          textAlign: 'center',
          background: isDragActive ? 'rgba(225, 37, 27, 0.03)' : 'rgba(255, 255, 255, 0.01)',
          transition: 'all 0.2s ease',
          cursor: 'pointer',
          position: 'relative'
        }}
      >
        <input 
          id={`file-input-${label.replace(/\s+/g, '-')}`}
          type="file" 
          accept={accept} 
          multiple={isMulti}
          onChange={handleChange} 
          style={{ display: 'none' }}
        />
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div style={{ 
            width: '48px', 
            height: '48px', 
            borderRadius: 'var(--radius-md)', 
            background: hasFiles ? 'var(--color-success-bg)' : 'rgba(255,255,255,0.03)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: hasFiles ? 'var(--color-success)' : 'var(--color-text-muted)'
          }}>
            {hasFiles ? <FileCheck size={24} /> : <UploadCloud size={24} />}
          </div>
          <div>
            <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
              {hasFiles ? (isMulti ? `${selectedFiles.length} files selected` : selectedFiles.name) : 'Click to upload or drag & drop'}
            </p>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
              {subtext}
            </p>
          </div>
        </div>
      </div>

      {hasFiles && (
        <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {isMulti ? (
            selectedFiles.map((file, idx) => (
              <div key={idx} className="glass-panel" style={{ 
                padding: '0.75rem 1rem', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                background: 'rgba(255,255,255,0.02)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
                  <FileText size={18} color="var(--color-text-muted)" />
                  <div style={{ overflow: 'hidden' }}>
                    <p style={{ fontSize: '0.8125rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{file.name}</p>
                    <p style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)' }}>{formatFileSize(file.size)}</p>
                  </div>
                </div>
                <button onClick={(e) => removeFile(e, idx)} style={{ color: 'var(--color-text-muted)', padding: '0.25rem' }}>
                  <X size={16} />
                </button>
              </div>
            ))
          ) : (
            <div className="glass-panel" style={{ 
              padding: '0.75rem 1rem', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              background: 'rgba(255,255,255,0.02)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
                <FileText size={18} color="var(--color-text-muted)" />
                <div style={{ overflow: 'hidden' }}>
                  <p style={{ fontSize: '0.8125rem', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{selectedFiles.name}</p>
                  <p style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)' }}>{formatFileSize(selectedFiles.size)}</p>
                </div>
              </div>
              <button onClick={(e) => removeFile(e)} style={{ color: 'var(--color-text-muted)', padding: '0.25rem' }}>
                <X size={16} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
