import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_CATEGORIES, getCategory, getCategoryPosts } from "@/data/blog";
import { SITE } from "@/data/site";
import { BlogCards } from "@/components/blog-cards";
import { Container, Eyebrow } from "@/components/ui";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_CATEGORIES.filter((category) => getCategoryPosts(category.slug).length > 0).map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category || getCategoryPosts(slug).length === 0) return { title: "Category not found", robots: { index: false } };
  const title = `${category.name} | ${SITE.name}`;
  const url = `/blog/category/${slug}`;
  return {
    title, description: category.description,
    alternates: { canonical: url },
    openGraph: { title, description: category.description, url, type: "website", siteName: SITE.name },
  };
}

export default async function BlogCategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  const posts = getCategoryPosts(slug);
  if (!category || posts.length === 0) notFound();
  return (
    <main>
      <Container className="py-16 md:py-24">
        <Link href="/blog" className="text-sm font-semibold text-accent hover:underline">← All articles</Link>
        <div className="mt-8"><Eyebrow>Blog category</Eyebrow></div>
        <h1 className="mt-4 font-display text-[clamp(40px,6vw,68px)] font-semibold leading-tight tracking-[-0.04em]">{category.name}</h1>
        <p className="mt-4 max-w-[680px] text-[19px] leading-relaxed text-ink-soft">{category.description}</p>
        <p className="mt-5 text-sm font-semibold text-muted">{posts.length} {posts.length === 1 ? "article" : "articles"}</p>
      </Container>
      <section className="border-t border-line pb-20">
        <Container className="pt-10">
          <BlogCards posts={posts} />
        </Container>
      </section>
    </main>
  );
}
