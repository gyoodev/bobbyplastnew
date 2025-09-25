import { MetadataRoute } from 'next'
import { firestore } from '@/lib/firebase/client';
import { collection, getDocs } from 'firebase/firestore';
import type { Product, Service, BlogPost } from '@/lib/types';

const BASE_URL = 'https://www.bobbyplast.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'yearly', priority: 1 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/projects`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/calculator`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/faq`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.5 },
    { url: `${BASE_URL}/privacy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ];

  try {
    // Fetch Products
    const productsSnapshot = await getDocs(collection(firestore, "products"));
    const productRoutes = productsSnapshot.docs.map(doc => {
      const product = doc.data() as Product;
      return {
        url: `${BASE_URL}/products/${doc.id}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.9,
      };
    });

    // Fetch Services
    const servicesSnapshot = await getDocs(collection(firestore, "services"));
    const serviceRoutes = servicesSnapshot.docs.map(doc => {
      const service = doc.data() as Service;
      return {
        url: `${BASE_URL}/services/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.9,
      };
    });

    // Fetch Blog Posts
    const blogPostsSnapshot = await getDocs(collection(firestore, "blog_posts"));
    const blogRoutes = blogPostsSnapshot.docs.map(doc => {
        const post = doc.data() as BlogPost;
        // Fallback to current date if published_at is missing or invalid
        const lastModified = post.published_at ? new Date(post.published_at) : new Date();
        if (isNaN(lastModified.getTime())) {
            console.warn(`Invalid date for blog post ${post.slug}. Using current date as fallback.`);
            return {
                url: `${BASE_URL}/blog/${post.slug}`,
                lastModified: new Date(),
                changeFrequency: 'weekly' as const,
                priority: 0.8,
            };
        }
        return {
            url: `${BASE_URL}/blog/${post.slug}`,
            lastModified,
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        };
    });

    return [...staticRoutes, ...productRoutes, ...serviceRoutes, ...blogRoutes];

  } catch (error) {
    console.error("Failed to generate dynamic sitemap routes:", error);
    return staticRoutes;
  }
}
