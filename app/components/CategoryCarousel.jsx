'use client';

import { CG, PH } from '../data/constants';
import { getArtwork } from '../utils/artGenerator';
import { useEffect, useState } from 'react';

export default function CategoryCarousel({ paintings, selectedCategory, onSelectCategory }) {
  const [categoryThumbnails, setCategoryThumbnails] = useState({});

  useEffect(() => {
    const thumbs = {};
    CG.forEach((catName, idx) => {
      // Find a painting that belongs to this category
      const p =
        paintings.find((x) => (x.cg || []).includes(catName) && x.img) ||
        paintings.find((x) => (x.cg || []).includes(catName));

      if (p) {
        const artObj = getArtwork(p);
        thumbs[catName] = artObj.u || p.img;
      } else {
        const ph = PH[catName] || ['geo', ['#111111', '#e63946', '#ffd23f', '#f1f1f1']];
        const artObj = getArtwork({
          id: 900 + idx,
          h: 100,
          w: 100,
          g: ph[0],
          pal: ph[1],
        });
        thumbs[catName] = artObj.u;
      }
    });
    setCategoryThumbnails(thumbs);
  }, [paintings]);

  return (
    <section className="ac2" aria-labelledby="heading-categories">
      <h2 id="heading-categories">All Categories</h2>
      <div className="cr" role="region" aria-label="Art categories carousel">
        {CG.map((name) => {
          const isSelected = selectedCategory === name;
          return (
            <button
              key={name}
              className="ct1"
              onClick={() => onSelectCategory(name)}
              aria-pressed={isSelected}
              id={`cat-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            >
              <span
                className="cir"
                style={{
                  borderColor: isSelected ? 'var(--ac)' : 'transparent',
                }}
              >
                {categoryThumbnails[name] && (
                  <img
                    alt={name}
                    src={categoryThumbnails[name]}
                    loading="lazy"
                  />
                )}
              </span>
              <span
                style={{
                  fontWeight: isSelected ? 600 : 400,
                  color: isSelected ? 'var(--ac)' : 'inherit',
                }}
              >
                {name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
