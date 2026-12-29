import type { Metadata } from "next";
import Link from "next/link";
import { POSTS, blogDate } from "@/data/blog";
import { SITE } from "@/data/site";
import { ArrowUpRight, Container, Eyebrow } from "@/components/ui";

const title = "App development blog | Najmul Huda";
const description = "Practical iOS and Android app development advice, real project case studies, and launch decisions for founders building their next mobile app.";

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
      </Container>
      <section className="border-t border-line pb-20">
        <Container className="pt-10">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold tracking-tight">Latest articles</h2>
            <span className="text-sm text-muted">{POSTS.length} {POSTS.length === 1 ? "article" : "articles"}</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {POSTS.map((post) => (
              <article key={post.slug} className="group rounded-[28px] border border-line bg-white p-7 shadow-sm transition hover:border-accent/30 md:p-9">
                <p className="text-xs font-semibold tracking-widest text-accent uppercase">{post.category}</p>
                <h3 className="mt-4 font-display text-[30px] leading-tight font-semibold tracking-tight">
                  <Link href={`/blog/${post.slug}`} className="group-hover:text-accent">{post.title}</Link>
                </h3>
                <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{post.description}</p>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
                  <span><time dateTime={post.publishedAt}>{blogDate(post.publishedAt)}</time> · {post.readingTime}</span>
                  <Link href={`/blog/${post.slug}`} className="flex items-center gap-1 font-semibold text-accent">Read article <ArrowUpRight /></Link>
                </div>
              </article>
            ))}
          </div>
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
