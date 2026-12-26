// Procedural Artwork Generator for N & V Arte
const cvCache = {};

const rng = (s) => () => {
  s |= 0;
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export function getArtwork(p) {
  if (typeof window === 'undefined') {
    if (p.img) return { u: p.img, width: p.w || 600, height: p.h || 600 };
    return { u: '', width: 600, height: 600 };
  }

  if (cvCache[p.id]) return cvCache[p.id];

  if (p.img) {
    const c = document.createElement('canvas');
    c.width = 600;
    c.height = Math.round((600 * (p.h || 100)) / (p.w || 100));
    c.u = p.img;
    const ctx = c.getContext('2d');
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => {
      ctx.drawImage(im, 0, 0, c.width, c.height);
    };
    im.src = p.img;
    return (cvCache[p.id] = c);
  }

  const k = 600 / Math.max(p.h || 100, p.w || 100);
  const W = Math.round((p.w || 100) * k);
  const H = Math.round((p.h || 100) * k);

  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d');
  const r = rng((p.id || 1) * 977);
  const q = p.pal || ['#f2b866', '#e8765a', '#fff1c9', '#2d4a6b'];
  const R = (a, b) => a + r() * (b - a);
  const m = Math.min(W, H);

  const lg = (a, b) => {
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    return g;
  };

  const bg = () => {
    x.fillStyle = q[0] || '#f5f5f5';
    x.fillRect(0, 0, W, H);
  };

  const generators = {
    mandala() {
      bg();
      x.translate(W / 2, H / 2);
      for (let k = 5; k > 0; k--) {
        const n = 6 + k * 4;
        const radius = m * 0.09 * k;
        for (let i = 0; i < n; i++) {
          x.save();
          x.rotate((i / n) * 6.2832);
          x.fillStyle = q[1 + ((k + i) % (q.length - 1))];
          x.globalAlpha = 0.85;
          x.beginPath();
          x.ellipse(radius, 0, m * 0.06, m * 0.02 + k * 2, 0, 0, 7);
          x.fill();
          x.restore();
        }
      }
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalAlpha = 1;
      x.fillStyle = q[2];
      x.beginPath();
      x.arc(W / 2, H / 2, m * 0.04, 0, 7);
      x.fill();
    },

    lotus() {
      x.fillStyle = lg(q[0], q[1]);
      x.fillRect(0, 0, W, H);
      x.fillStyle = q[2];
      x.globalAlpha = 0.25;
      for (let i = 5; i > 0; i--) {
        x.beginPath();
        x.arc(W / 2, H * 0.45, m * 0.12 * i, 0, 7);
        x.fill();
      }
      x.globalAlpha = 1;
      x.translate(W / 2, H * 0.82);
      for (let a = -3; a <= 3; a++) {
        x.save();
        x.rotate(a * 0.32);
        x.fillStyle = q[a & 1 ? 3 : 4] || q[1];
        x.beginPath();
        x.moveTo(0, 0);
        x.quadraticCurveTo(-m * 0.13, -m * 0.2, 0, -m * 0.42);
        x.quadraticCurveTo(m * 0.13, -m * 0.2, 0, 0);
        x.fill();
        x.restore();
      }
      x.setTransform(1, 0, 0, 1, 0, 0);
    },

    quote() {
      bg();
      x.fillStyle = q[1];
      x.fillRect(0, H * 0.8, W, H * 0.06);
      x.fillStyle = q[2];
      x.fillRect(0, H * 0.88, W, H * 0.03);
      const L = (p.qt || 'KEEP/MOVING/FORWARD').split('/');
      const f = m * 0.17;
      x.font = `800 ${f}px "Outfit", Arial Black, sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      L.forEach((t, i) => {
        x.fillStyle = i % 2 ? q[1] : q[3] || q[0];
        x.fillText(t, W / 2, H * 0.12 + f * 1.1 * (i + 0.5));
      });
    },

    pop() {
      bg();
      const s = m / 18;
      for (let i = 0; i < W / s + 1; i++) {
        for (let j = 0; j < H / s + 1; j++) {
          const d = Math.hypot(i * s - W * 0.35, j * s - H * 0.4) / m;
          const radius = s * 0.5 * Math.max(0, 1 - d * 1.4);
          x.fillStyle = q[1];
          x.beginPath();
          x.arc(i * s, j * s, radius, 0, 7);
          x.fill();
        }
      }
      x.fillStyle = q[2];
      x.strokeStyle = q[4] || '#000';
      x.lineWidth = m * 0.03;
      x.beginPath();
      x.arc(W * 0.65, H * 0.62, m * 0.22, 0, 7);
      x.fill();
      x.stroke();
      x.fillStyle = q[3];
      x.fillRect(W * 0.1, H * 0.72, m * 0.3, m * 0.12);
      x.strokeRect(W * 0.1, H * 0.72, m * 0.3, m * 0.12);
    },

    retro() {
      x.fillStyle = lg(q[0], q[1]);
      x.fillRect(0, 0, W, H);
      x.fillStyle = lg(q[2], q[3] || q[2]);
      x.beginPath();
      x.arc(W / 2, H * 0.5, m * 0.28, 0, 7);
      x.fill();
      x.fillStyle = q[1];
      for (let i = 0; i < 7; i++) {
        x.fillRect(0, H * 0.5 + i * m * 0.045, W, m * 0.012 * (i + 1));
      }
      x.fillStyle = q[4] || '#111';
      x.fillRect(0, H * 0.78, W, H * 0.22);
      x.strokeStyle = q[3] || '#ff4d6d';
      x.lineWidth = 2;
      for (let i = 0; i < 9; i++) {
        x.beginPath();
        x.moveTo(W / 2, H * 0.78);
        x.lineTo(W / 2 + (i - 4) * W * 0.3, H);
        x.stroke();
      }
    },

    deco() {
      bg();
      x.strokeStyle = q[1];
      x.lineWidth = m * 0.007;
      const s = m * 0.25;
      for (let r = 0; r <= (H / s) * 2; r++) {
        for (let c = 0; c <= W / s + 1; c++) {
          const cx = c * s + ((r % 2) * s) / 2;
          const cy = (r * s) / 2;
          for (let i = 1; i < 5; i++) {
            x.beginPath();
            x.arc(cx, cy, (s * 0.5 * i) / 4, Math.PI, 0);
            x.stroke();
          }
        }
      }
      x.strokeStyle = q[3] || q[1];
      x.lineWidth = m * 0.02;
      x.strokeRect(m * 0.05, m * 0.05, W - m * 0.1, H - m * 0.1);
    },

    leaf() {
      bg();
      x.fillStyle = q[1];
      x.beginPath();
      x.arc(W / 2, H * 0.45, m * 0.3, 0, 7);
      x.fill();
      x.strokeStyle = q[2];
      x.fillStyle = q[2];
      x.lineWidth = m * 0.008;
      x.beginPath();
      x.moveTo(W / 2, H * 0.92);
      x.lineTo(W / 2, H * 0.12);
      x.stroke();
      for (let i = 0; i < 9; i++) {
        const y = H * 0.85 - i * H * 0.085;
        const s = m * 0.13 * (1 - i * 0.06);
        for (const d of [-1, 1]) {
          x.save();
          x.translate(W / 2, y);
          x.rotate(d * 0.9);
          x.beginPath();
          x.ellipse(0, -s * 0.6, s * 0.22, s * 0.6, 0, 0, 7);
          x.fill();
          x.restore();
        }
      }
    },

    arch() {
      bg();
      for (let i = 0; i < 3; i++) {
        const w = W * 0.22;
        const x0 = W * (0.14 + i * 0.27);
        const top = H * (0.25 + i * 0.06);
        x.fillStyle = q[1 + i] || q[1];
        x.beginPath();
        x.moveTo(x0, H * 0.85);
        x.lineTo(x0, top + w / 2);
        x.arc(x0 + w / 2, top + w / 2, w / 2, Math.PI, 0);
        x.lineTo(x0 + w, H * 0.85);
        x.fill();
      }
      x.fillStyle = q[4] || q[2];
      x.beginPath();
      x.arc(W * 0.78, H * 0.18, m * 0.07, 0, 7);
      x.fill();
    },

    land() {
      x.fillStyle = lg(q[0], q[1]);
      x.fillRect(0, 0, W, H);
      x.fillStyle = q[2];
      x.beginPath();
      x.arc(W * R(0.3, 0.7), H * 0.38, H * 0.12, 0, 7);
      x.fill();
      for (let i = 0; i < 3; i++) {
        x.fillStyle = q[3 + i] || q[2];
        x.beginPath();
        x.moveTo(0, H);
        const b = H * (0.55 + i * 0.13);
        const f = R(2, 5);
        const ph = R(0, 6);
        for (let u = 0; u <= W; u += 6) {
          x.lineTo(u, b + Math.sin((u / W) * f + ph) * H * 0.05);
        }
        x.lineTo(W, H);
        x.fill();
      }
    },

    geo() {
      bg();
      for (let i = 0; i < 14; i++) {
        x.fillStyle = q[1 + (i % (q.length - 1))];
        const s = R(0.1, 0.35) * m;
        const a = R(0, W);
        const b = R(0, H);
        if (i % 3) {
          x.fillRect(a, b, s * R(0.6, 1.8), s);
        } else {
          x.beginPath();
          x.arc(a, b, s / 2, 0, 7);
          x.fill();
        }
      }
    },

    field() {
      bg();
      let y = H * 0.08;
      for (let i = 1; i < q.length; i++) {
        const h = H * R(0.2, 0.3);
        x.shadowBlur = 25;
        x.shadowColor = q[i];
        x.fillStyle = q[i];
        x.fillRect(W * 0.08, y, W * 0.84, h);
        y += h + H * 0.04;
      }
      x.shadowBlur = 0;
    },

    strokes() {
      bg();
      x.lineCap = 'round';
      for (let i = 0; i < 70; i++) {
        x.strokeStyle = q[1 + (i % (q.length - 1))];
        x.globalAlpha = R(0.3, 0.8);
        x.lineWidth = R(0.02, 0.1) * m;
        x.beginPath();
        const a = R(0, W);
        const b = R(0, H);
        x.moveTo(a, b);
        x.bezierCurveTo(
          a + R(-W, W) / 2,
          b + R(-H, H) / 2,
          a + R(-W, W) / 2,
          b + R(-H, H) / 2,
          a + R(-W, W) / 3,
          b + R(-H, H) / 3
        );
        x.stroke();
      }
      x.globalAlpha = 1;
    },

    flower() {
      bg();
      for (let i = 0; i < 7; i++) {
        const cx = R(0.15, 0.85) * W;
        const cy = R(0.15, 0.85) * H;
        const s = R(0.08, 0.16) * m;
        x.globalAlpha = 0.8;
        for (let j = 0; j < 8; j++) {
          x.fillStyle = q[1 + ((i + j) % 2)];
          x.beginPath();
          x.arc(cx + Math.cos(j * 0.785) * s, cy + Math.sin(j * 0.785) * s, s * 0.7, 0, 7);
          x.fill();
        }
        x.fillStyle = q[3] || q[1];
        x.beginPath();
        x.arc(cx, cy, s * 0.5, 0, 7);
        x.fill();
      }
      x.globalAlpha = 1;
    },

    city() {
      x.fillStyle = lg(q[0], q[1]);
      x.fillRect(0, 0, W, H);
      const g = H * 0.72;
      for (let u = 0; u < W; ) {
        const w = R(0.08, 0.16) * W;
        const h = R(0.2, 0.6) * H;
        x.fillStyle = q[2];
        x.fillRect(u, g - h, w, h);
        for (let a = u + 5; a < u + w - 8; a += 12) {
          for (let b = g - h + 8; b < g - 8; b += 14) {
            if (r() > 0.6) {
              x.fillStyle = q[3];
              x.fillRect(a, b, 5, 7);
            }
          }
        }
        u += w + 2;
      }
      x.fillStyle = lg(q[4] || q[1], q[2]);
      x.fillRect(0, g, W, H - g);
      x.globalAlpha = 0.35;
      x.fillStyle = q[3];
      for (let i = 0; i < 40; i++) {
        x.fillRect(R(0, W), R(g, H), R(2, 6), R(10, 50));
      }
      x.globalAlpha = 1;
    },
  };

  const fn = generators[p.g] || generators.land;
  fn();

  // Subtle canvas texture grain
  for (let i = 0; i < 2500; i++) {
    x.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.05)';
    x.fillRect(R(0, W), R(0, H), R(1, 4), R(1, 4));
  }

  c.u = c.toDataURL('image/jpeg', 0.92);
  return (cvCache[p.id] = c);
}

// Generate room showcase background preview
export function getRoomImage(r, paintings) {
  if (typeof window === 'undefined') return '';
  const W = 600;
  const H = 800;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d');

  const rr = (a, b, w, h, k, f) => {
    x.beginPath();
    x.moveTo(a + k, b);
    x.arcTo(a + w, b, a + w, b + h, k);
    x.arcTo(a + w, b + h, a, b + h, k);
    x.arcTo(a, b + h, a, b, k);
    x.arcTo(a, b, a + w, b, k);
    x.closePath();
    x.fillStyle = f;
    x.fill();
  };

  x.fillStyle = r.w;
  x.fillRect(0, 0, W, H);
  const g = x.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, 'rgba(255,255,255,.3)');
  g.addColorStop(1, 'rgba(0,0,0,.15)');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);

  if (r.u === 'tub') {
    x.fillStyle = '#e6d3b3';
    x.fillRect(0, H * 0.6, W, H * 0.22);
    x.strokeStyle = 'rgba(0,0,0,.1)';
    for (let i = 0; i < 12; i++) {
      x.strokeRect(i * 50, H * 0.6, 50, 50);
    }
  }

  x.fillStyle = r.f;
  x.fillRect(0, H * 0.82, W, H * 0.18);

  // Draw framed artworks on the wall
  r.a.forEach(([id, a, b, w, h]) => {
    const target = paintings.find((p) => p.id === id);
    if (!target) return;
    const artCanvas = getArtwork(target);
    const X = a * W;
    const Y = b * H;
    const ww = w * W;
    const hh = h * H;
    const k = Math.max(ww / (artCanvas.width || 1), hh / (artCanvas.height || 1));
    const sw = ww / k;
    const sh = hh / k;

    x.shadowColor = 'rgba(0,0,0,.35)';
    x.shadowBlur = 14;
    x.shadowOffsetY = 6;
    x.fillStyle = '#111';
    x.fillRect(X - 5, Y - 5, ww + 10, hh + 10);
    x.shadowColor = 'transparent';
    try {
      x.drawImage(
        artCanvas,
        (artCanvas.width - sw) / 2,
        (artCanvas.height - sh) / 2,
        sw,
        sh,
        X,
        Y,
        ww,
        hh
      );
    } catch (e) {
      // Fallback
    }
  });

  const furniture = {
    sofa() {
      rr(W * 0.06, H * 0.62, W * 0.88, H * 0.2, 28, '#d9622b');
      rr(W * 0.1, H * 0.55, W * 0.38, H * 0.12, 26, '#e8742f');
      rr(W * 0.52, H * 0.55, W * 0.38, H * 0.12, 26, '#e8742f');
      rr(W * 0.02, H * 0.6, W * 0.14, H * 0.22, 26, '#c4531f');
      rr(W * 0.84, H * 0.6, W * 0.14, H * 0.22, 26, '#c4531f');
    },
    bed() {
      rr(W * 0.02, H * 0.6, W * 0.96, H * 0.26, 20, '#58585e');
      rr(W * 0.06, H * 0.52, W * 0.38, H * 0.1, 24, '#e9e6e1');
      rr(W * 0.5, H * 0.52, W * 0.4, H * 0.1, 24, '#d7d3cd');
      rr(W * 0.02, H * 0.66, W * 0.96, H * 0.2, 20, '#9c9a96');
    },
    gdesk() {
      rr(0, H * 0.62, W, H * 0.05, 4, '#e8e8ea');
      x.fillStyle = '#222';
      x.fillRect(W * 0.06, H * 0.67, W * 0.04, H * 0.15);
      x.fillRect(W * 0.9, H * 0.67, W * 0.04, H * 0.15);
      rr(W * 0.3, H * 0.42, W * 0.4, H * 0.2, 6, '#111');
      rr(W * 0.31, H * 0.43, W * 0.38, H * 0.18, 4, '#e8591f');
      rr(W * 0.72, H * 0.56, W * 0.08, H * 0.06, 10, '#f0b429');
    },
    desk() {
      rr(0, H * 0.64, W * 0.95, H * 0.04, 4, '#1c1c20');
      x.fillStyle = '#1c1c20';
      x.fillRect(W * 0.05, H * 0.68, W * 0.05, H * 0.14);
      x.fillRect(W * 0.85, H * 0.68, W * 0.05, H * 0.14);
      rr(W * 0.45, H * 0.47, W * 0.3, H * 0.17, 6, '#d9d9dc');
      rr(W * 0.46, H * 0.48, W * 0.28, H * 0.13, 4, '#15151a');
      x.strokeStyle = '#b08d3c';
      x.lineWidth = 5;
      x.beginPath();
      x.moveTo(W * 0.2, H * 0.64);
      x.lineTo(W * 0.22, H * 0.5);
      x.lineTo(W * 0.3, H * 0.48);
      x.stroke();
      x.strokeStyle = '#111';
      x.lineWidth = 10;
      x.beginPath();
      x.arc(W * 0.25, H * 0.78, W * 0.14, Math.PI * 1.1, Math.PI * 1.9);
      x.stroke();
    },
    tub() {
      x.fillStyle = '#fbfaf7';
      x.beginPath();
      x.ellipse(W * 0.5, H * 0.86, W * 0.55, H * 0.18, 0, Math.PI, Math.PI * 2);
      x.fill();
      rr(W * 0.47, H * 0.55, W * 0.04, H * 0.08, 3, '#b9bcc0');
      rr(W * 0.04, H * 0.7, W * 0.1, H * 0.14, 6, '#222');
    },
  };

  if (furniture[r.u]) furniture[r.u]();
  return c.toDataURL('image/jpeg', 0.88);
}
