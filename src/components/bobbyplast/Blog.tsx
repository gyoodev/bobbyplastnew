import Image from "next/image";
import Link from "next/link";
import { generateBlogPreviews } from "@/ai/flows/generate-blog-previews";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { BlogPost as BlogPostType } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// In a real app, this would be an absolute URL from an environment variable
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:9002';

async function fetchBlogPosts() {
  try {
    const res = await fetch(`${APP_URL}/api/blog`, { cache: 'no-store' });
    if (!res.ok) {
      console.error('Failed to fetch blog posts, status:', res.status);
      return [];
    }
    return res.json();
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
}

const Blog = async () => {
  const posts: BlogPostType[] = await fetchBlogPosts();

  const postsWithPreviews = await Promise.all(
    posts.map(async (post) => {
      try {
        const previewData = await generateBlogPreviews({ title: post.title, content: post.content });
        return { ...post, preview: previewData.previewText };
      } catch (error) {
        console.error(`Failed to generate preview for post "${post.title}":`, error);
        // Fallback to a simple truncation if AI fails
        return { ...post, preview: post.content.substring(0, 120) + '...' };
      }
    })
  );
  
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Latest From Our Blog</h2>
          <div className="w-16 h-1.5 bg-accent mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {postsWithPreviews.map((post) => {
             const postImage = PlaceHolderImages.find(p => p.id === post.image);
            return (
              <Card key={post.id} className="overflow-hidden group">
                 <div className="relative h-56 overflow-hidden">
                    {postImage && (
                    <Image
                        src={postImage.imageUrl}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        data-ai-hint={post.imageHint}
                    />
                    )}
                </div>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-2">{post.date}</p>
                  <h3 className="text-xl font-bold text-primary mb-3 h-14 overflow-hidden">{post.title}</h3>
                  <p className="text-muted-foreground mb-4 h-24 overflow-hidden">{post.preview}</p>
                  <Button asChild variant="link" className="p-0 text-accent font-semibold">
                    <Link href="#">Read More</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Blog;
