import { SITE } from "@/data/site";
import { POSTS, BLOG_CATEGORIES, getCategoryPosts } from "@/data/blog";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...BLOG_CATEGORIES.filter((category) => getCategoryPosts(category.slug).length > 0).map((category): MetadataRoute.Sitemap[number] => ({
      url: `${SITE.url}/blog/category/${category.slug}`, changeFrequency: "weekly", priority: 0.75,
    })),
    ...POSTS.map((post): MetadataRoute.Sitemap[number] => ({
      url: `${SITE.url}/blog/${post.slug}`, lastModified: post.publishedAt, changeFrequency: "monthly", priority: 0.7,
    })),
  ];
}
