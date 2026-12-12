import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { DEMO_PRODUCTS } from '@/services/api';
import ProductDetailClient from './ProductDetailClient';

interface ProductPageProps {
  params: { slug: string };
}

function findDemoProduct(slug: string) {
  return DEMO_PRODUCTS.find((item) => item.slug === slug || item.id === slug) ?? null;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = findDemoProduct(params.slug);

  if (!product) {
    return {
      title: 'Organic Soap',
      description:
        'Explore handcrafted cold-process Ayurvedic soaps from Atishay Organic.',
    };
  }

  return {
    title: product.name,
    description: product.shortDescription || product.tagline,
    openGraph: {
      title: `${product.name} | Atishay Organic`,
      description: product.shortDescription || product.tagline,
      url: `/products/${product.slug}`,
      images: [
        {
          url: product.image,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | Atishay Organic`,
      description: product.shortDescription || product.tagline,
      images: [product.image],
    },
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const nonce = headers().get('x-nonce') ?? undefined;
  const product = findDemoProduct(params.slug);

  const jsonLd = product
    ? {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description || product.shortDescription,
        image: product.images?.length ? product.images : [product.image],
        sku: product.id,
        category: product.category,
        brand: {
          '@type': 'Brand',
          name: 'Atishay Organic',
        },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: product.price,
          availability:
            product.stock > 0
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          url: `/products/${product.slug}`,
        },
        ...(product.rating && product.numReviews
          ? {
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: product.rating,
                reviewCount: product.numReviews,
              },
            }
          : {}),
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductDetailClient />
    </>
  );
}
