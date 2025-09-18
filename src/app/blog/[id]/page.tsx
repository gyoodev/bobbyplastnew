// This file is no longer needed as we are using slugs for blog posts.
// The logic has been moved to src/app/blog/[slug]/page.tsx.
// This file can be deleted.
import { notFound } from 'next/navigation';

export default function DeprecatedBlogPostPage() {
    notFound();
}
