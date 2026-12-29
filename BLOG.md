# Portfolio blog

The blog lives at `/blog`. Add a post to the `POSTS` array in `src/data/blog.ts` with a unique URL-safe slug, title, description, category, publication date (YYYY-MM-DD), estimated reading time and article sections. Optional bullet points and a source link are supported. For richer articles, use the optional typed `blocks` field (`heading`, `subheading`, `paragraph`, `list`, `ordered`, `checklist`, `table`, or `quote`); supply an empty `sections` array. Inline bold and HTTP(S) links are supported on those blocks. Keep editorial notes and draft frontmatter out of published content. The index, article routes and sitemap automatically use that list.

Before merging a new article:

- Confirm the claims, links, date and permission to share any client details.
- Keep drafts out of the published POSTS array until ready.
- Run `npm run build` and open `/blog`, the article route and `/sitemap.xml`.
- Check the article title, description, canonical URL and contact link.
- After publication, use the existing domain property in Google Search Console to check indexing and the new URL's performance. The canonical base is already `https://www.najmulmyself.com`.

The blog's goal is qualified client conversations, not generic traffic. Existing analytics record the blog's contact links. Do not confuse query impressions with traffic or contact conversions.
