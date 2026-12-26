'use client';

import { CG } from '../data/constants';
import { formatINR, price } from '../utils/formatters';

export default function SearchModal({
  isOpen,
  onClose,
  searchQuery,
  onSearchChange,
  paintings,
  onSelectPainting,
  onSelectCategory,
}) {
  if (!isOpen) return null;

  const matches = searchQuery.trim()
    ? paintings.filter((p) => {
      const q = searchQuery.toLowerCase();
      return (
        p.t.toLowerCase().includes(q) ||
        p.a.toLowerCase().includes(q) ||
        p.st.toLowerCase().includes(q) ||
        p.m.toLowerCase().includes(q) ||
        (p.cg || []).some((c) => c.toLowerCase().includes(q))
      );
    })
    : [];

  return (
    <div className="drawer-overlay" onClick={onClose} role="dialog" aria-modal="true" id="modal-search">
      <div className="drawer-content" onClick={(e) => e.stopPropagation()} style={{ width: 'min(520px, 94vw)' }}>
        <div className="rw">
          <h2 style={{ fontSize: 20, margin: 0 }}>Search Artworks</h2>
          <button
            onClick={onClose}
            aria-label="Close search"
            style={{ border: 0, fontSize: 18 }}
            id="btn-close-search"
          >
            ✕
          </button>
        </div>

        <div style={{ position: 'relative' }}>
          <input
            type="search"
            placeholder="Search by title, artist, style or room..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            autoFocus
            style={{ width: '100%', padding: '12px 16px', fontSize: 16 }}
            id="input-search-query"
          />
        </div>

        <div>
          <p className="mu" style={{ fontSize: 13, marginBottom: 8, fontWeight: 600 }}>
            Popular Collections &amp; Themes:
          </p>
          <div className="sw">
            {CG.slice(0, 8).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  onSelectCategory(cat);
                  onClose();
                }}
                style={{ background: 'var(--wl)', border: '1px solid #ddd' }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {searchQuery.trim() && (
          <div style={{ marginTop: 12 }}>
            <p className="mu" style={{ fontSize: 13, marginBottom: 8 }}>
              {matches.length} {matches.length === 1 ? 'match' : 'matches'} found:
            </p>
            <div style={{ display: 'grid', gap: 10, maxHeight: '42vh', overflowY: 'auto' }}>
              {matches.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    onSelectPainting(p.id);
                    onClose();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '8px 10px',
                    borderRadius: 6,
                    cursor: 'pointer',
                    background: 'var(--wl)',
                  }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 4, overflow: 'hidden', background: '#e0e0e0', flexShrink: 0 }}>
                    {p.img ? (
                      <img src={p.img} alt={p.t} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: '100%', height: '100%', background: p.pal?.[0] || '#ccc' }} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {p.t}
                    </p>
                    <p className="mu" style={{ fontSize: 12 }}>
                      {p.a} • {p.st}
                    </p>
                  </div>
                  <b style={{ fontSize: 14 }}>{formatINR(price(p))}</b>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          className="pb"
          onClick={onClose}
          style={{ marginTop: 'auto', padding: '10px 0' }}
        >
          View All Matching Artworks
        </button>
      </div>
    </div>
  );
}
