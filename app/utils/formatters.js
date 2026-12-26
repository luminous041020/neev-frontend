import { SZ, PR } from '../data/constants';

export const formatINR = (n) => '₹' + Number(n).toLocaleString('en-IN');
export const inch = (c) => (c / 2.54).toFixed(1);
export const ftin = (c) => {
  const i = Math.round(c / 2.54);
  return Math.floor(i / 12) + "'" + (i % 12) + '"';
};

export const med = (p) => p.m.split(' ')[0];

export const sz = (p) => {
  const m = Math.max(p.h, p.w);
  return m < 60 ? 'Small' : m <= 120 ? 'Medium' : 'Large';
};

export const lay = (p) => (p.w > p.h ? 'Landscape' : p.w < p.h ? 'Portrait' : 'Square');

export const lab = (s) => (s < 0 ? 'Original' : SZ[s].join(' x ') + ' in');

export const dim = (p, selectedSize = -1) => {
  if (selectedSize < 0) return [p.w, p.h];
  const [a, b] = SZ[selectedSize].map((v) => +(v * 2.54).toFixed(1));
  return p.w > p.h ? [b, a] : [a, b];
};

export const price = (p, selectedSize = -1) => {
  const base = selectedSize < 0 ? p.p : PR[selectedSize];
  return Math.round((base * (100 - (p.ds || 0))) / 100);
};

export const basePrice = (p, selectedSize = -1) => {
  return selectedSize < 0 ? p.p : PR[selectedSize];
};

export const avgRating = (p, customReviews = []) => {
  const allReviews = (p.rv || []).concat(customReviews);
  if (!allReviews.length) return 0;
  return allReviews.reduce((sum, r) => sum + r[0], 0) / allReviews.length;
};

// Validation helpers
export const isValidMobile = (v) => /^[6-9]\d{9}$/.test(v);
export const isValidPIN = (v) => /^[1-9]\d{5}$/.test(v);
export const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isValidUPI = (v) => /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(v);

export const isValidLuhn = (n) => {
  if (!/^\d{13,19}$/.test(n)) return false;
  let s = 0;
  let d = 0;
  for (let i = n.length - 1; i >= 0; i--) {
    let x = +n[i];
    if (d++ % 2) {
      x *= 2;
      if (x > 9) x -= 9;
    }
    s += x;
  }
  return s % 10 === 0;
};
