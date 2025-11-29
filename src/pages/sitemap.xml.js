// pages/sitemap.xml.ts

export const getServerSideProps = async ({ res }) => {
  const baseUrl = 'https://buytiq.com';

  const staticPages = [
    { path: '', priority: '1.0' }, // Home page
    { path: '/about', priority: '0.8' },
    { path: '/contact', priority: '0.8' },
    { path: '/feature', priority: '0.9' },
    { path: '/faq', priority: '0.8' },
    { path: '/register', priority: '0.9' },
    { path: '/login', priority: '0.9' },
    { path: '/products', priority: '0.8' },
    { path: '/categories', priority: '0.7' },
    { path: '/privacy-policy', priority: '0.6' },
    { path: '/terms', priority: '0.6' },
    { path: '/refund-policy', priority: '0.6' },
  ];

  const today = new Date().toISOString();

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticPages
    .map(({ path, priority }) => {
      return `
  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('')}
</urlset>`;

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
};

export default function Sitemap() {
  return null;
}
