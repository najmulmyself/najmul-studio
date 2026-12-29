import { SITE } from "@/data/site";
import { POSTS } from "@/data/blog";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...POSTS.map((post): MetadataRoute.Sitemap[number] => ({
      url: `${SITE.url}/blog/${post.slug}`, lastModified: post.publishedAt, changeFrequency: "monthly", priority: 0.7,
    })),
  ];
}
