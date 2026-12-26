'use client';

import { CL } from '../data/constants';
import { formatINR, med } from '../utils/formatters';

export default function FiltersModal({
  isOpen,
  onClose,
  filters,
  onChangeFilters,
  onClearFilters,
  paintings,
}) {
  if (!isOpen) return null;

  const mediums = [...new Set(paintings.map(med))];
  const artists = [...new Set(paintings.map((p) => p.a))];
  const styles = [...new Set(paintings.map((p) => p.st))];
  const allRooms = [...new Set(paintings.flatMap((p) => p.rm || []))];

  const handleColorToggle = (colorName) => {
    const active = filters.colors || [];
    const idx = active.indexOf(colorName);
    const updated = idx >= 0 ? active.filter((c) => c !== colorName) : [...active, colorName];
    onChangeFilters({ ...filters, colors: updated });
  };

  return (
    <div className="drawer-overlay" onClick={onClose} role="dialog" aria-modal="true" id="modal-filters">
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
        <div className="rw">
          <h2 style={{ fontSize: 20, margin: 0 }}>Filters &amp; Sort</h2>
          <button
            onClick={onClose}
            aria-label="Close filters"
            style={{ border: 0, fontSize: 18 }}
            id="btn-close-filters"
          >
            ✕
          </button>
        </div>

        <div className="fm">
          <div>
            <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 4 }}>
              Layout
            </label>
            <select
              value={filters.layout || ''}
              onChange={(e) => onChangeFilters({ ...filters, layout: e.target.value })}
              style={{ width: '100%' }}
              id="filter-layout"
            >
              <option value="">All Layouts</option>
              <option value="Landscape">Landscape</option>
              <option value="Portrait">Portrait</option>
              <option value="Square">Square</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 4 }}>
              Shop by Room
            </label>
            <select
              value={filters.room || ''}
              onChange={(e) => onChangeFilters({ ...filters, room: e.target.value })}
              style={{ width: '100%' }}
              id="filter-room"
            >
              <option value="">All Rooms</option>
              {allRooms.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="rw" style={{ marginBottom: 4 }}>
              <label style={{ fontSize: 13, color: '#666' }}>Max Price</label>
              <b style={{ fontSize: 14 }}>{formatINR(filters.maxPrice || 700000)}</b>
            </div>
            <input
              type="range"
              min="1499"
              max="700000"
              step="5000"
              value={filters.maxPrice || 700000}
              onChange={(e) => onChangeFilters({ ...filters, maxPrice: +e.target.value })}
              style={{ width: '100%' }}
              id="filter-price-slider"
            />
          </div>

          <div>
            <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 4 }}>
              Medium
            </label>
            <select
              value={filters.medium || ''}
              onChange={(e) => onChangeFilters({ ...filters, medium: e.target.value })}
              style={{ width: '100%' }}
              id="filter-medium"
            >
              <option value="">Any Medium</option>
              {mediums.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 4 }}>
              Artist
            </label>
            <select
              value={filters.artist || ''}
              onChange={(e) => onChangeFilters({ ...filters, artist: e.target.value })}
              style={{ width: '100%' }}
              id="filter-artist"
            >
              <option value="">Any Artist</option>
              {artists.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 4 }}>
              Theme / Style
            </label>
            <select
              value={filters.style || ''}
              onChange={(e) => onChangeFilters({ ...filters, style: e.target.value })}
              style={{ width: '100%' }}
              id="filter-style"
            >
              <option value="">Any Style</option>
              {styles.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 4 }}>
              Size
            </label>
            <select
              value={filters.size || ''}
              onChange={(e) => onChangeFilters({ ...filters, size: e.target.value })}
              style={{ width: '100%' }}
              id="filter-size"
            >
              <option value="">Any Size</option>
              <option value="Small">Small (under 60 cm)</option>
              <option value="Medium">Medium (60 - 120 cm)</option>
              <option value="Large">Large (over 120 cm)</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 4 }}>
              Sort By
            </label>
            <select
              value={filters.sort || ''}
              onChange={(e) => onChangeFilters({ ...filters, sort: e.target.value })}
              style={{ width: '100%' }}
              id="filter-sort"
            >
              <option value="">Featured</option>
              <option value="pop">Most Popular</option>
              <option value="new">What’s New</option>
              <option value="rate">Customer Rating</option>
              <option value="disc">Discount %</option>
              <option value="lo">Price: Low to High</option>
              <option value="hi">Price: High to Low</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 8 }}>
              Colors (choose one or more)
            </label>
            <div className="sw">
              {Object.entries(CL).map(([name, hex]) => {
                const isSelected = (filters.colors || []).includes(name);
                return (
                  <button
                    key={name}
                    className={isSelected ? 'active' : ''}
                    onClick={() => handleColorToggle(name)}
                    type="button"
                    id={`color-swatch-${name.toLowerCase()}`}
                  >
                    <i style={{ background: hex }} />
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bt" style={{ marginTop: 'auto' }}>
          <button
            onClick={onClearFilters}
            style={{ flex: 1, padding: '10px 0' }}
            id="btn-clear-filters"
          >
            Clear Filters
          </button>
          <button
            className="pb"
            onClick={onClose}
            style={{ flex: 1, padding: '10px 0' }}
            id="btn-apply-filters"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
