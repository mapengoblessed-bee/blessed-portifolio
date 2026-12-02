import React from 'react';
import { X, FileText, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function CvModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div 
      className="modal-overlay" 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div 
        className="glass-card"
        style={{
          maxWidth: '520px',
          width: '100%',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--accent-cyan)',
          padding: '2rem',
          position: 'relative',
          animation: 'fadeIn 0.25s ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          type="button"
          aria-label="Close CV modal"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div 
            style={{
              padding: '0.65rem',
              borderRadius: '0.75rem',
              background: 'rgba(6, 182, 212, 0.15)',
              color: 'var(--accent-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <FileText size={24} />
          </div>
          <div>
            <h3 id="cv-modal-title" style={{ fontSize: '1.25rem' }}>
              Curriculum Vitae (CV)
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)' }}>
              Year 3 Industrial Attachment Candidate
            </p>
          </div>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: '1.6' }}>
          Download the latest academic CV formatted for industrial attachment supervisors, recruiters, and engineering managers.
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button 
            type="button" 
            onClick={onClose} 
            className="btn btn-secondary btn-sm"
          >
            Cancel
          </button>

          <a 
            href={personalInfo.contact.cvDownloadPath} 
            download={personalInfo.contact.cvFileName}
            className="btn btn-primary btn-sm"
            onClick={onClose}
          >
            <Download size={16} />
            <span>Download PDF Now</span>
          </a>
        </div>
      </div>
    </div>
  );
}
