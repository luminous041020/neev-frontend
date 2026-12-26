export const XR = {
  3: ['Bathroom'],
  5: ['Bathroom'],
  12: ['Bathroom'],
  22: ['Bathroom'],
  21: ['Bathroom'],
  13: ['Game Room'],
  16: ['Game Room'],
  17: ['Game Room'],
  20: ['Game Room'],
};

export const AB = {
  'N & V Arte Studio': 'Landscape and travel photography by the N & V Arte team, printed on gallery canvas.',
  'Ananya Rao': 'Bengaluru-based painter of devotional and contemporary Indian art, working in acrylics with gold accents.',
  'Rohan Mehta': 'Mumbai designer turned painter, making bold typographic and pop-inspired canvases.',
  'Isabelle Laurent': 'Paris-based artist inspired by art deco ornament and metallic pigments.',
  'Elena Marchetti': 'Milan-born oil painter trained at Brera, known for light-saturated coastal and city scenes.',
  'Kenji Aoyama': 'Kyoto-based abstract painter whose work balances Japanese restraint with saturated color.',
  'Sofia Lindqvist': 'Swedish watercolorist working outdoors; she paints on specially primed cotton canvas.',
  'Marcus Adeyemi': 'Lagos-born, London-based expressionist painting large, music-driven canvases.',
  'Amara Okafor': 'Mixed-media artist from Enugu exploring surface, texture and weathering.',
};

export const CL = {
  Red: '#c0392b',
  Orange: '#e08a3c',
  Yellow: '#e8c14a',
  Green: '#6fa56f',
  Blue: '#2f4f8f',
  Purple: '#7a4fa0',
  Neutral: '#cfc7bb',
};

export const WL = {
  white: ['#f4f2ee', 'White'],
  gray: ['#b9bbbd', 'Gray'],
  beige: ['#d9c9b0', 'Beige'],
  warm: ['#c47a5a', 'Warm terracotta'],
  cool: ['#5f7f9a', 'Cool blue'],
  brick: ['#a4543f', 'Brick'],
  wood: ['#7a5233', 'Wood paneling'],
  custom: ['#d9c9b0', 'Custom color'],
};

export const RM = {
  modern: {
    name: 'Modern living room',
    w: 'beige',
    f: '#8b7b6b',
    fu: [
      [2.2, 0.45, 0.95, 0, 1.1, '#5d6b78'],
      [2.2, 0.9, 0.25, 0, 0.6, '#5d6b78'],
      [1.1, 0.38, 0.6, 0, 2.4, '#3b3b3f'],
      [3, 0.01, 2, 0, 2.2, '#cfc7bb'],
    ],
  },
  gallery: {
    name: 'Classic gallery',
    w: 'white',
    f: '#cfcac2',
    fu: [[1.8, 0.45, 0.5, 0, 2.6, '#222']],
  },
  minimal: {
    name: 'Minimalist space',
    w: 'white',
    f: '#e8e6e1',
    fu: [
      [0.4, 0.45, 0.4, 1.6, 1.4, '#e3e0da'],
      [0.35, 1.1, 0.35, -1.8, 1.2, '#f2f2f0'],
    ],
  },
  luxury: {
    name: 'Luxury home',
    w: 'wood',
    f: '#4a3a2a',
    fu: [
      [2.4, 0.5, 1, 0, 1.2, '#0f4c4a'],
      [2.4, 0.95, 0.3, 0, 0.65, '#0f4c4a'],
      [0.5, 0.55, 0.5, -1.9, 1, '#2a1d14'],
      [3.2, 0.01, 2.2, 0, 2.2, '#6b2e2e'],
    ],
  },
};

export const LT = [
  [0xffffff, 0.62, 0xffffff, 0.5, 0], // Bright
  [0xffc890, 0.42, 0xffb066, 0.65, 0.25], // Warm
  [0x8d99c4, 0.12, 0xaab6e8, 0.15, 0.9], // Dim
];

export const SZ = [
  [8, 12],
  [12, 18],
  [18, 24],
  [20, 30],
  [24, 36],
  [30, 40],
  [36, 48],
  [48, 66],
];

export const PR = [1499, 2499, 3999, 4999, 6999, 9999, 13999, 19999];

export const CG = [
  'Minimal & Modern',
  'Abstract',
  'Spiritual & Divine',
  'Gods',
  'Nature & Botanical',
  'Motivation & Quotes',
  'Travel & Cities',
  'Contemporary',
  'Luxe & Fashion',
  'Vintage & Retro',
  'Pop Art',
];

export const PH = {
  'Spiritual & Divine': ['strokes', ['#1b2a5c', '#c9a24a', '#e8d9a0', '#8a3b2d', '#f4efe6']],
  Gods: ['flower', ['#1f3a6b', '#e8b64a', '#f4efe6', '#c0392b']],
  'Motivation & Quotes': ['geo', ['#111111', '#e63946', '#ffd23f', '#f1f1f1', '#2b2b2b']],
  'Luxe & Fashion': ['geo', ['#15151a', '#c9a24a', '#e8d9a0', '#6b1f2a', '#2b2b33']],
  'Vintage & Retro': ['city', ['#d9b98a', '#a8744a', '#5a3a22', '#f1d9a0', '#7a5030']],
  'Pop Art': ['geo', ['#fff3b0', '#e63946', '#1d3557', '#ffd23f', '#2ec4b6']],
};

export const RMS = [
  {
    n: 'Living Room',
    w: '#e4dfd8',
    f: '#8c8178',
    u: 'sofa',
    a: [
      [4, 0.07, 0.13, 0.2, 0.32],
      [16, 0.3, 0.06, 0.2, 0.2],
      [1, 0.53, 0.09, 0.4, 0.28],
      [20, 0.3, 0.29, 0.2, 0.16],
      [13, 0.55, 0.41, 0.3, 0.17],
    ],
  },
  {
    n: 'Bedroom',
    w: '#dcdde0',
    f: '#4a4a4f',
    u: 'bed',
    a: [
      [3, 0.12, 0.14, 0.34, 0.36],
      [22, 0.54, 0.19, 0.3, 0.31],
    ],
  },
  {
    n: 'Game Room',
    w: '#5b6168',
    f: '#2b2d31',
    u: 'gdesk',
    a: [
      [20, 0.07, 0.1, 0.26, 0.32],
      [16, 0.37, 0.12, 0.26, 0.26],
      [13, 0.67, 0.09, 0.26, 0.34],
    ],
  },
  {
    n: 'Study Room',
    w: '#c3c5c8',
    f: '#2a2a2e',
    u: 'desk',
    a: [
      [2, 0.17, 0.12, 0.3, 0.34],
      [15, 0.53, 0.16, 0.3, 0.22],
    ],
  },
  {
    n: 'Bathroom',
    w: '#f0e5d3',
    f: '#d8cdbd',
    u: 'tub',
    a: [[5, 0.3, 0.06, 0.4, 0.5]],
  },
];

export const BN = [
  ['Coastal calm trio', [1, 3, 8]],
  ['Colour and night trio', [2, 4, 6]],
  ['Soft studies pair', [3, 5]],
];

export const PMS = [
  ['upi', 'UPI'],
  ['card', 'Credit or debit card'],
  ['nb', 'Net banking'],
  ['cod', 'Cash on delivery'],
];
