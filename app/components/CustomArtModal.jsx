'use client';

import { useState } from 'react';
import { SZ, PR } from '../data/constants';
import { formatINR } from '../utils/formatters';

export default function CustomArtModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sizeIndex, setSizeIndex] = useState(0);
  const [idea, setIdea] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" id="modal-custom-art">
      <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 520 }}>
        <button className="modal-close" onClick={onClose} aria-label="Close dialog" id="btn-close-custom">
          ✕
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: '#eaf7dc',
                color: 'var(--ac)',
                fontSize: 28,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
              }}
            >
              ✓
            </div>
            <h2>Custom Request Received!</h2>
            <p className="mu" style={{ margin: '12px 0 20px', lineHeight: 1.5 }}>
              Thank you, <b>{name}</b>. An N &amp; V Arte artist will review your request for{' '}
              <b>{SZ[sizeIndex].join(' x ')} inches</b> and email a personalized quote and digital draft to{' '}
              <b>{email}</b> within 48 hours.
            </p>
            <button className="pb" onClick={onClose} style={{ padding: '8px 24px' }}>
              Close
            </button>
          </div>
        ) : (
          <div>
            <h2>Create a Custom Canvas</h2>
            <p className="mu" style={{ margin: '8px 0 16px', fontSize: 14 }}>
              Commission an original hand-painted canvas or bespoke gallery wrap. Share a family portrait, dream landscape, or personal concept.
            </p>

            <form onSubmit={handleSubmit} className="fm">
              <input
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                id="input-custom-name"
              />
              <input
                type="email"
                placeholder="Email address for quote"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                id="input-custom-email"
              />

              <div>
                <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 4 }}>
                  Desired Dimensions &amp; Starting Price
                </label>
                <select
                  value={sizeIndex}
                  onChange={(e) => setSizeIndex(+e.target.value)}
                  style={{ width: '100%' }}
                  id="select-custom-size"
                >
                  {SZ.map((sizeTuple, i) => (
                    <option key={i} value={i}>
                      {sizeTuple.join(' x ')} inches ({Math.round(sizeTuple[0] * 2.54)} x {Math.round(sizeTuple[1] * 2.54)} cm) — From {formatINR(PR[i])}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                placeholder="Describe your vision, colour palette, room vibe, or scene details..."
                rows={4}
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                required
                id="input-custom-idea"
              />

              <button
                type="submit"
                className="pb"
                style={{ padding: '12px 0', marginTop: 8 }}
                id="btn-submit-custom"
              >
                Request Free Artist Quote &amp; Mockup
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
