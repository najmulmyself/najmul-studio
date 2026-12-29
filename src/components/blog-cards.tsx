import Link from "next/link";
import Image from "next/image";
import { type BlogPost, blogDate, categorySlug } from "@/data/blog";
import { ArrowUpRight } from "@/components/ui";

export function BlogCards({ posts }: { posts: BlogPost[] }) {
  return (
          <div className="grid gap-4 md:grid-cols-2">
            {posts.map((post) => (
              <article key={post.slug} className="group flex flex-col overflow-hidden rounded-[28px] border border-line bg-white shadow-sm transition hover:border-accent/30">
                <Link href={`/blog/${post.slug}`} aria-label={post.title} tabIndex={-1} className="block overflow-hidden border-b border-line">
                  <Image src={post.coverImage ?? "/blog-covers/generic.svg"} alt="" width={800} height={450} unoptimized className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transition-none" />
                </Link>
                <div className="flex flex-1 flex-col p-7 md:p-9">
                <p className="text-xs font-semibold tracking-widest text-accent uppercase"><Link href={`/blog/category/${categorySlug(post.category)}`} className="hover:underline">{post.category}</Link></p>
                <h3 className="mt-4 font-display text-[30px] leading-tight font-semibold tracking-tight">
                  <Link href={`/blog/${post.slug}`} className="group-hover:text-accent">{post.title}</Link>
                </h3>
                <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{post.description}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7 text-sm text-muted">
                  <span><time dateTime={post.publishedAt}>{blogDate(post.publishedAt)}</time> · {post.readingTime}</span>
                  <Link href={`/blog/${post.slug}`} className="flex items-center gap-1 font-semibold text-accent">Read article <ArrowUpRight /></Link>
                </div>
                </div>
              </article>
            ))}
          </div>
  );
}
