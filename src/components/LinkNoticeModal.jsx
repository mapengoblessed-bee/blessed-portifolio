import React from 'react';
import { AlertCircle, X } from 'lucide-react';

export default function LinkNoticeModal({ isOpen, onClose, title }) {
  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="glass-card"
        style={{
          maxWidth: '540px',
          width: '100%',
          padding: '2rem',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--accent-cyan)',
          position: 'relative',
          animation: 'fadeIn 0.2s ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          type="button"
          aria-label="Close dialog"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '0.25rem'
          }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div
            style={{
              padding: '0.6rem',
              borderRadius: '0.75rem',
              background: 'rgba(6, 182, 212, 0.15)',
              color: 'var(--accent-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <AlertCircle size={24} />
          </div>
          <div>
            <h3 id="modal-title" style={{ fontSize: '1.25rem' }}>
              {title || 'Link unavailable'}
            </h3>
          </div>
        </div>

        <p style={{ fontSize: '0.925rem', marginBottom: '1.25rem' }}>
          This link is not currently available.
        </p>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button onClick={onClose} type="button" className="btn btn-primary btn-sm">
            Got it, thanks
          </button>
        </div>
      </div>
    </div>
  );
}
