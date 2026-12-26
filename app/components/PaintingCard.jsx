'use client';

import { useState, useEffect } from 'react';
import { getArtwork } from '../utils/artGenerator';
import { formatINR, price, basePrice } from '../utils/formatters';

export default function PaintingCard({
  painting,
  isSaved,
  onToggleWish,
  onOpenDetail,
  onAddToCart,
}) {
  const [imageSrc, setImageSrc] = useState(painting.img || '');

  useEffect(() => {
    if (!imageSrc) {
      const artObj = getArtwork(painting);
      if (artObj && artObj.u) {
        setImageSrc(artObj.u);
      }
    }
  }, [painting, imageSrc]);

  const currentPrice = price(painting);
  const originalPrice = basePrice(painting);

  return (
    <article className="cd" id={`card-painting-${painting.id}`}>
      <button
        className="hb"
        onClick={(e) => {
          e.stopPropagation();
          onToggleWish(painting.id);
        }}
        aria-label={isSaved ? `Remove ${painting.t} from saved` : `Save ${painting.t}`}
        id={`btn-wish-${painting.id}`}
      >
        {isSaved ? '♥' : '♡'}
      </button>

      {painting.pop >= 90 && <span className="bd">Trending</span>}

      <div
        className="im"
        onClick={() => onOpenDetail(painting.id)}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${painting.t}`}
      >
        {imageSrc ? (
          <img
            alt={`${painting.t} by ${painting.a} - ${painting.m}`}
            src={imageSrc}
            loading="lazy"
          />
        ) : (
          <div style={{ color: '#999', fontSize: 13 }}>Loading artwork...</div>
        )}
      </div>

      <h3 onClick={() => onOpenDetail(painting.id)}>{painting.t}</h3>
      <p style={{ color: '#666', fontSize: '13.5px', margin: '1px 0' }}>{painting.a}</p>
      
      <p className="pc">
        <b>{formatINR(currentPrice)}</b>
        {painting.ds > 0 && (
          <>
            <s>{formatINR(originalPrice)}</s>
            <span className="of">{painting.ds}% off</span>
          </>
        )}
      </p>

      <button
        className="ex"
        onClick={() => onAddToCart(painting.id)}
        id={`btn-add-cart-${painting.id}`}
      >
        Add to cart
      </button>
    </article>
  );
}
