
import { BlogClient } from "./BlogClient";
import { getBlogPosts } from "@/lib/data/blog";

const Blog = async () => {
  const posts = await getBlogPosts();
  return <BlogClient posts={posts} />;
};

export default Blog;
