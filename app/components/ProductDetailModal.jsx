'use client';

import { useState, useEffect } from 'react';
import { getArtwork } from '../utils/artGenerator';
import { formatINR, inch, price, basePrice, dim, lab } from '../utils/formatters';
import { SZ, PR, AB } from '../data/constants';

export default function ProductDetailModal({
  painting,
  isSaved,
  onClose,
  onToggleWish,
  onAddToCart,
  onOpenWall3D,
  customReviews = [],
  onAddReview,
}) {
  const [selectedSize, setSelectedSize] = useState(-1);
  const [imageSrc, setImageSrc] = useState(painting.img || '');
  const [rating, setRating] = useState('5');
  const [reviewName, setReviewName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewNotice, setReviewNotice] = useState('');

  useEffect(() => {
    if (!imageSrc) {
      const artObj = getArtwork(painting);
      if (artObj && artObj.u) {
        setImageSrc(artObj.u);
      }
    }
  }, [painting, imageSrc]);

  if (!painting) return null;

  const currentDim = dim(painting, selectedSize);
  const currentPrice = price(painting, selectedSize);
  const originalPrice = basePrice(painting, selectedSize);

  const allReviews = (painting.rv || []).concat(customReviews);
  const avgRating = allReviews.length
    ? (allReviews.reduce((sum, r) => sum + r[0], 0) / allReviews.length).toFixed(1)
    : null;

  const handlePostReview = (e) => {
    e.preventDefault();
    if (!reviewText.trim()) {
      setReviewNotice('Please write a few words for your review.');
      return;
    }
    onAddReview(painting.id, +rating, reviewName.trim() || 'Guest art lover', reviewText.trim());
    setReviewText('');
    setReviewNotice('Thank you! Your review has been added.');
    setTimeout(() => setReviewNotice(''), 3000);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" id="modal-product-detail">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close dialog" id="btn-close-detail">
          ✕
        </button>

        <div className="dg">
          <div className="big-preview">
            {imageSrc ? (
              <img alt={`${painting.t} by ${painting.a}`} src={imageSrc} />
            ) : (
              <div>Loading artwork...</div>
            )}
          </div>

          <div>
            <h2>{painting.t}</h2>
            <p className="mu" style={{ fontSize: 15, marginBottom: 8 }}>
              {painting.a}, {painting.y}
            </p>

            <div className="pr">
              <span>{formatINR(currentPrice)}</span>
              {painting.ds > 0 && (
                <>
                  <s className="mu" style={{ fontSize: 18, marginLeft: 8 }}>
                    {formatINR(originalPrice)}
                  </s>
                  <span className="tg" style={{ color: 'var(--ac)', borderColor: 'var(--ac)' }}>
                    {painting.ds}% off
                  </span>
                </>
              )}
              <span className="tg">
                {selectedSize < 0 ? painting.av : 'Canvas print, made to order'}
              </span>
            </div>

            <table className="spec-table">
              <tbody>
                <tr>
                  <td>Height</td>
                  <td>
                    {currentDim[1]} cm / {inch(currentDim[1])} in
                  </td>
                </tr>
                <tr>
                  <td>Width</td>
                  <td>
                    {currentDim[0]} cm / {inch(currentDim[0])} in
                  </td>
                </tr>
                <tr>
                  <td>Medium</td>
                  <td>
                    {selectedSize < 0
                      ? painting.m
                      : /^Photo/.test(painting.m)
                      ? 'Photographic canvas print'
                      : `Giclée print of ${painting.m.split(' ')[0].toLowerCase()} original`}
                  </td>
                </tr>
                <tr>
                  <td>Material</td>
                  <td>Canvas{selectedSize < 0 ? '' : ', gallery wrapped'}</td>
                </tr>
                <tr>
                  <td>Style</td>
                  <td>{painting.st}</td>
                </tr>
              </tbody>
            </table>

            <p className="mu" style={{ fontWeight: 600, marginTop: 12, marginBottom: 6 }}>
              Select Size:
            </p>
            <div className="sz">
              <button
                className={selectedSize === -1 ? 'on' : ''}
                onClick={() => setSelectedSize(-1)}
                id="btn-size-original"
              >
                {lab(-1)}
              </button>
              {SZ.map((sizeTuple, idx) => (
                <button
                  key={idx}
                  className={selectedSize === idx ? 'on' : ''}
                  onClick={() => setSelectedSize(idx)}
                  id={`btn-size-${idx}`}
                >
                  {lab(idx)}
                </button>
              ))}
            </div>

            <details style={{ margin: '10px 0 16px', fontSize: 13.5 }}>
              <summary style={{ color: 'var(--ac)', cursor: 'pointer', fontWeight: 500 }}>
                View complete size chart &amp; pricing
              </summary>
              <table className="spec-table" style={{ marginTop: 8 }}>
                <thead>
                  <tr style={{ textAlign: 'left', color: '#333' }}>
                    <th>Inches</th>
                    <th>Metric</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {SZ.map((z, k) => (
                    <tr key={k}>
                      <td>{z.join(' x ')} in</td>
                      <td>{z.map((v) => Math.round(v * 2.54)).join(' x ')} cm</td>
                      <td>{formatINR(PR[k])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>

            <p style={{ margin: '14px 0', lineHeight: 1.6 }}>{painting.s}</p>
            <p className="mu" style={{ fontSize: 14 }}>
              <b>About {painting.a}.</b> {AB[painting.a] || 'Renowned artist represented by N & V Arte.'}
            </p>

            <div className="bt">
              <button
                className="pb"
                style={{ padding: '10px 24px' }}
                onClick={() => onAddToCart(painting.id, selectedSize)}
                id="btn-detail-add-cart"
              >
                Add to cart
              </button>
              <button
                onClick={() => onToggleWish(painting.id)}
                id="btn-detail-save-wish"
              >
                {isSaved ? '♥ Saved' : '♡ Save'}
              </button>
              <button
                style={{ background: '#111', color: '#fff', borderColor: '#111' }}
                onClick={() => onOpenWall3D(painting.id)}
                id="btn-detail-see-wall-3d"
              >
                See it on a wall in 3D
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div style={{ marginTop: 36, borderTop: '1px solid var(--ln)', paddingTop: 24 }}>
          <h3>
            Customer Reviews {avgRating ? `(★ ${avgRating} / 5.0)` : '(No reviews yet)'}
          </h3>

          <div style={{ margin: '16px 0', display: 'grid', gap: 10 }}>
            {allReviews.length > 0 ? (
              allReviews.map((r, i) => (
                <div
                  key={i}
                  style={{
                    padding: '10px 14px',
                    background: 'var(--wl)',
                    borderRadius: 6,
                    fontSize: 14,
                  }}
                >
                  <span style={{ color: '#e67e22', letterSpacing: 2, marginRight: 8 }}>
                    {'★'.repeat(r[0])}
                  </span>
                  <b>{r[1]}</b>: <span>{r[2]}</span>
                </div>
              ))
            ) : (
              <p className="mu">No reviews yet. Be the first to review this artwork.</p>
            )}
          </div>

          <form onSubmit={handlePostReview} className="fm" style={{ maxWidth: 480, marginTop: 16 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                aria-label="Rating"
                style={{ width: 130 }}
              >
                <option value="5">5 stars ★★★★★</option>
                <option value="4">4 stars ★★★★</option>
                <option value="3">3 stars ★★★</option>
                <option value="2">2 stars ★★</option>
                <option value="1">1 star ★</option>
              </select>
              <input
                type="text"
                placeholder="Your name"
                value={reviewName}
                onChange={(e) => setReviewName(e.target.value)}
                style={{ flex: 1 }}
              />
            </div>
            <textarea
              placeholder="Write your review here..."
              rows={2}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              required
            />
            {reviewNotice && (
              <p style={{ color: 'var(--ac)', fontSize: 13, fontWeight: 500 }}>{reviewNotice}</p>
            )}
            <button type="submit" className="pb" style={{ justifySelf: 'start', padding: '8px 20px' }}>
              Post review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
