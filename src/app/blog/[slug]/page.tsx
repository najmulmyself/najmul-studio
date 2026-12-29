import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, getPost, blogDate, categorySlug, type ArticleBlock } from "@/data/blog";
import { SITE } from "@/data/site";
import { ArrowUpRight, Eyebrow } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  const title = `${post.title} | ${SITE.name}`;
  const url = `/blog/${post.slug}`;
  return {
    title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { title, description: post.description, url, siteName: SITE.name, type: "article", publishedTime: post.publishedAt, authors: [SITE.name] },
    twitter: { card: "summary_large_image", title, description: post.description },
  };
}

// Render only the small inline formatting vocabulary used in editorial posts.
// Text is always escaped by React; no raw HTML is injected.
function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\))/g);
  return <>{parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (link) return <a key={i} href={link[2]} className="text-accent font-medium underline underline-offset-4 break-words" rel="noopener noreferrer">{link[1]}</a>;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i} className="font-semibold text-ink">{part.slice(2, -2)}</strong>;
    return part;
  })}</>;
}

function ArticleContent({ blocks }: { blocks: ArticleBlock[] }) {
  return <div className="space-y-5">
    {blocks.map((block, i) => {
      switch (block.type) {
        case "heading": return <h2 key={i} className="pt-7 font-display text-[28px] leading-snug font-semibold tracking-tight text-ink first:pt-0"><InlineText text={block.text} /></h2>;
        case "subheading": return <h3 key={i} className="pt-3 font-display text-[23px] font-semibold tracking-tight text-ink"><InlineText text={block.text} /></h3>;
        case "paragraph": return <p key={i}><InlineText text={block.text} /></p>;
        case "list": return <ul key={i} className="list-disc space-y-2 pl-6">{block.items.map((item, j) => <li key={j}><InlineText text={item} /></li>)}</ul>;
        case "ordered": return <ol key={i} className="list-decimal space-y-2 pl-6">{block.items.map((item, j) => <li key={j}><InlineText text={item} /></li>)}</ol>;
        case "checklist": return <ul key={i} className="space-y-3 rounded-2xl border border-line bg-white p-5">{block.items.map((item, j) => <li key={j} className="flex gap-3"><span aria-hidden="true" className="mt-[6px] h-4 w-4 shrink-0 rounded-[4px] border border-muted" /><span><InlineText text={item} /></span></li>)}</ul>;
        case "quote": return <blockquote key={i} className="space-y-3 rounded-r-2xl border-l-4 border-accent bg-chip p-5 text-[17px]">{block.paragraphs.map((paragraph, j) => <p key={j}><InlineText text={paragraph} /></p>)}</blockquote>;
        case "table": return <div key={i} className="overflow-x-auto rounded-2xl border border-line bg-white" tabIndex={0} role="region" aria-label="Comparison table">
          <table className="w-full min-w-[480px] border-collapse text-left text-[15px] leading-relaxed">
            <thead className="bg-chip text-ink"><tr>{block.header.map((cell, j) => <th key={j} scope="col" className="px-4 py-3 font-semibold"><InlineText text={cell} /></th>)}</tr></thead>
            <tbody>{block.rows.map((row, j) => <tr key={j} className="border-t border-line">{row.map((cell, k) => <td key={k} className="px-4 py-3 align-top"><InlineText text={cell} /></td>)}</tr>)}</tbody>
          </table>
        </div>;
      }
    })}
  </div>;
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const url = `${SITE.url}/blog/${post.slug}`;
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title,
    description: post.description, url, mainEntityOfPage: url, datePublished: post.publishedAt,
    author: { "@type": "Person", name: SITE.name, url: SITE.url },
  };
  return (
    <main className="mx-auto max-w-[860px] px-6 py-12 md:px-10 md:py-20">
      <Link href="/blog" className="text-sm font-semibold text-accent hover:underline">← All articles</Link>
      <article className="mt-10">
        <header>
          <Eyebrow><Link href={`/blog/category/${categorySlug(post.category)}`} className="hover:underline">{post.category}</Link></Eyebrow>
          <h1 className="mt-4 font-display text-[clamp(36px,5vw,60px)] leading-[1.06] font-semibold tracking-[-0.04em]">{post.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-ink-soft">{post.description}</p>
          <p className="mt-6 border-b border-line pb-8 text-sm text-muted">By {SITE.name} · <time dateTime={post.publishedAt}>{blogDate(post.publishedAt)}</time> · {post.readingTime}</p>
        </header>
        <div className="space-y-10 py-9 text-[18px] leading-[1.75] text-ink-soft">
          {post.blocks ? <ArticleContent blocks={post.blocks} /> : post.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-[28px] leading-snug font-semibold tracking-tight text-ink">{section.title}</h2>
              {section.paragraphs.map((p) => <p key={p} className="mt-4">{p}</p>)}
              {section.points && <ul className="mt-4 list-disc space-y-2 pl-6">{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            </section>
          ))}
          {post.source && <p className="border-t border-line pt-5 text-sm">Source: <a href={post.source.href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">{post.source.label}</a>.</p>}
        </div>
        <aside className="rounded-[28px] border border-line bg-chip p-6 md:p-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight">Let’s talk about your app.</h2>
          <p className="mt-3 text-ink-soft">Share your idea, target platform and timeline. I’ll help you scope the next step.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/#contact" data-track="Blog article: Contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-white hover:bg-accent-hover">Start a project <ArrowUpRight /></Link>
            <Link href="/#work" className="rounded-full border border-line bg-white px-5 py-3 font-medium">See my apps</Link>
          </div>
        </aside>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </main>
  );
}

