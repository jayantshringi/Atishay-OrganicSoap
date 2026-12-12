import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://atishayorganic.in';

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/products', '/quiz', '/soap', '/ingredients', '/faq', '/contact'],
        disallow: ['/admin', '/account', '/dashboard', '/checkout', '/orders', '/api'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
