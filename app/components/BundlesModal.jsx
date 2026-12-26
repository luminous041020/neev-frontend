'use client';

import { BN } from '../data/constants';
import { formatINR, price } from '../utils/formatters';

export default function BundlesModal({
  isOpen,
  onClose,
  paintings,
  onAddBundle,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" id="modal-bundles">
      <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 640 }}>
        <button className="modal-close" onClick={onClose} aria-label="Close bundles" id="btn-close-bundles">
          ✕
        </button>

        <h2>Curated Art Sets &amp; Bundles</h2>
        <p className="mu" style={{ margin: '8px 0 20px', fontSize: 14 }}>
          Harmonious gallery collections selected by our curators that hang together beautifully. Enjoy special bundle discounts when purchasing a full set.
        </p>

        <div style={{ display: 'grid', gap: 16 }}>
          {BN.map(([title, ids], idx) => {
            const bundlePaintings = ids.map((id) => paintings.find((p) => p.id === id)).filter(Boolean);
            const bundleTotal = bundlePaintings.reduce((sum, p) => sum + price(p), 0);

            return (
              <div
                key={idx}
                style={{
                  border: '1px solid var(--ln)',
                  borderRadius: 8,
                  padding: '16px 20px',
                  background: 'var(--wl)',
                }}
              >
                <div className="rw">
                  <b style={{ fontSize: 17 }}>{title}</b>
                  <b style={{ color: 'var(--ac)', fontSize: 17 }}>{formatINR(bundleTotal)}</b>
                </div>

                <p className="mu" style={{ fontSize: 13, margin: '6px 0 12px' }}>
                  Includes: {bundlePaintings.map((p) => p.t).join(', ')}
                </p>

                <div style={{ display: 'flex', gap: 10, margin: '10px 0 16px' }}>
                  {bundlePaintings.map((p) => (
                    <div
                      key={p.id}
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: 6,
                        overflow: 'hidden',
                        background: '#e0e0e0',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                      }}
                    >
                      {p.img ? (
                        <img src={p.img} alt={p.t} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <div style={{ width: '100%', height: '100%', background: p.pal?.[0] || '#ccc' }} />
                      )}
                    </div>
                  ))}
                </div>

                <button
                  className="pb"
                  onClick={() => onAddBundle(ids)}
                  style={{ width: '100%', padding: '10px 0' }}
                  id={`btn-add-bundle-${idx}`}
                >
                  Add Complete Set to Cart • {formatINR(bundleTotal)}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
