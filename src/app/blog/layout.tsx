import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/site";

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-12">
          <Link href="/" className="flex items-center gap-2 font-display text-[18px] font-bold tracking-tight">
            <Image src={SITE.headshot} alt="" width={38} height={38} className="rounded-full object-cover" />
            najmul<span className="-ml-2 text-accent">.</span>
          </Link>
          <nav aria-label="Blog navigation" className="flex items-center gap-4 text-sm font-medium md:gap-7">
            <Link href="/" className="hover:text-accent">Portfolio</Link>
            <Link href="/blog" className="text-accent">Blog</Link>
            <Link href="/#contact" data-track="Blog: Contact navigation" className="rounded-full bg-ink px-4 py-2 text-white hover:bg-accent">Hire me</Link>
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted md:px-12">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <div className="flex gap-5"><Link href="/">Portfolio</Link><Link href="/blog">Blog</Link><Link href="/privacy">Privacy</Link></div>
        </div>
      </footer>
    </div>
  );
}
