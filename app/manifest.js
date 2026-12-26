export default function manifest() {
  return {
    name: 'N & V Arte: Original Paintings & Canvas Prints',
    short_name: 'N & V Arte',
    description: 'Original Indian and contemporary paintings with 3D room wall preview',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#111111',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
