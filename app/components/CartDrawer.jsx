'use client';

import { getArtwork } from '../utils/artGenerator';
import { formatINR, price, lab } from '../utils/formatters';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  paintings,
  onRemoveItem,
  onProceedCheckout,
}) {
  if (!isOpen) return null;

  const resolvedItems = cartItems.map((cartKey) => {
    const [pId, sizeIdx] = String(cartKey).split(':');
    const painting = paintings.find((p) => p.id === +pId);
    const s = sizeIdx != null ? +sizeIdx : -1;
    const artObj = painting ? getArtwork(painting) : null;
    return {
      key: cartKey,
      painting,
      sizeIndex: s,
      price: painting ? price(painting, s) : 0,
      image: painting ? painting.img || (artObj ? artObj.u : '') : '',
    };
  });

  const totalPrice = resolvedItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="drawer-overlay" onClick={onClose} role="dialog" aria-modal="true" id="modal-cart">
      <div className="drawer-content" onClick={(e) => e.stopPropagation()}>
        <div className="rw">
          <h2 style={{ fontSize: 20, margin: 0 }}>Your Cart ({resolvedItems.length})</h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            style={{ border: 0, fontSize: 18 }}
            id="btn-close-cart"
          >
            ✕
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {resolvedItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--mu)' }}>
              <p style={{ fontSize: 18, marginBottom: 8 }}>Your cart is empty.</p>
              <p style={{ fontSize: 14 }}>Browse the curated collection to find your next centerpiece.</p>
            </div>
          ) : (
            resolvedItems.map((item) => (
              <div className="ci" key={item.key}>
                <img
                  src={item.image}
                  alt={item.painting?.t || 'Artwork'}
                />
                <div>
                  <b style={{ fontSize: 15 }}>{item.painting?.t}</b>
                  <p className="mu" style={{ fontSize: 13, margin: '2px 0' }}>
                    {item.painting?.a} • {item.sizeIndex < 0 ? 'Original' : `Canvas print ${lab(item.sizeIndex)}`}
                  </p>
                </div>
                <b style={{ fontSize: 15 }}>{formatINR(item.price)}</b>
                <button
                  onClick={() => onRemoveItem(item.key)}
                  style={{ border: 0, color: '#c0392b', fontSize: 13 }}
                  aria-label={`Remove ${item.painting?.t} from cart`}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {resolvedItems.length > 0 && (
          <div style={{ borderTop: '1px solid var(--ln)', paddingTop: 16 }}>
            <div className="rw" style={{ marginBottom: 12 }}>
              <span style={{ fontSize: 15, color: '#555' }}>Subtotal with insured shipping:</span>
              <b style={{ fontSize: 20 }}>{formatINR(totalPrice)}</b>
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--ac)', marginBottom: 14 }}>
              ✦ Free door-to-door insured delivery across India with 7-day return guarantee.
            </p>
            <button
              className="pb"
              onClick={onProceedCheckout}
              style={{ width: '100%', padding: '12px 0', fontSize: 16 }}
              id="btn-cart-checkout"
            >
              Proceed to Checkout • {formatINR(totalPrice)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
