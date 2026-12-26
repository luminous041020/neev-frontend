import paintings from './data/paintings.json';
import { CG, RMS } from './data/constants';

export default function sitemap() {
  const baseUrl = 'https://nv-arte.com';

  // Base routes
  const routes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/custom-canvas`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/bundles`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  // Category URLs
  CG.forEach((cat) => {
    routes.push({
      url: `${baseUrl}/category/${encodeURIComponent(cat.toLowerCase().replace(/\s+/g, '-'))}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    });
  });

  // Room URLs
  RMS.forEach((room) => {
    routes.push({
      url: `${baseUrl}/room/${encodeURIComponent(room.n.toLowerCase().replace(/\s+/g, '-'))}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    });
  });

  // Painting item URLs
  paintings.forEach((p) => {
    routes.push({
      url: `${baseUrl}/artwork/${p.id}-${encodeURIComponent(p.t.toLowerCase().replace(/\s+/g, '-'))}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    });
  });

  return routes;
}
