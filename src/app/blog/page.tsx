import type { Metadata } from "next";
import Link from "next/link";
import { POSTS, BLOG_CATEGORIES, getCategoryPosts } from "@/data/blog";
import { BlogCards } from "@/components/blog-cards";
import { SITE } from "@/data/site";
import { ArrowUpRight, Container, Eyebrow } from "@/components/ui";

const title = "Blog | Najmul Huda";
const description = "Practical articles about mobile app development, product launches and technology for founders.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", siteName: SITE.name, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function BlogPage() {
  return (
    <main>
      <Container className="py-16 md:py-24">
        <Eyebrow>Najmul’s field notes</Eyebrow>
        <h1 className="mt-4 max-w-[850px] font-display text-[clamp(42px,6vw,76px)] leading-[1.02] font-semibold tracking-[-0.045em]">
          Building apps<span className="text-accent">.</span><br /><span className="font-normal text-quiet">Lessons from shipping.</span>
        </h1>
        <p className="mt-6 max-w-[620px] text-[19px] leading-relaxed text-ink-soft">Practical answers for people planning an iOS or Android app, from the first idea to the store release.</p>
        <nav aria-label="Blog categories" className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full border border-accent bg-chip px-4 py-2 text-sm font-semibold text-accent" aria-current="page">All articles</span>
          {BLOG_CATEGORIES.map((category) => {
            const count = getCategoryPosts(category.slug).length;
            return count > 0 ? (
              <Link key={category.slug} href={`/blog/category/${category.slug}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-accent hover:text-accent">{category.name} <span className="text-muted">({count})</span></Link>
            ) : (
              <span key={category.slug} className="rounded-full border border-line px-4 py-2 text-sm text-muted">{category.name} <span className="text-xs">· Coming soon</span></span>
            );
          })}
        </nav>
      </Container>
      <section className="border-t border-line pb-20">
        <Container className="pt-10">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold tracking-tight">Latest articles</h2>
            <span className="text-sm text-muted">{POSTS.length} {POSTS.length === 1 ? "article" : "articles"}</span>
          </div>
          <BlogCards posts={POSTS} />
          <div className="mt-12 rounded-[28px] border border-line bg-chip p-7 md:p-10">
            <h2 className="font-display text-3xl font-semibold tracking-tight">Have an app in mind?</h2>
            <p className="mt-3 max-w-[520px] text-ink-soft">Tell me what you want to build and I can help you find the right starting point.</p>
            <Link href="/#contact" data-track="Blog: Start a project" className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-white hover:bg-accent-hover">Tell me your idea <ArrowUpRight /></Link>
          </div>
        </Container>
      </section>
    </main>
  );
}

