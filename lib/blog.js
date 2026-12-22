// Blog: Markdown files in /content/blog. To add a post, copy an existing .md file,
// change the front matter (title, description, date, …) and write the article. It's picked up on the next build.
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const DIR = path.join(process.cwd(), "content", "blog");
const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function render(md) {
  const toc = [];
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    const id = slugify(text);
    if (depth === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, "") });
    return `<h${depth} id="${id}">${text}</h${depth}>`;
  };
  renderer.link = function ({ href, title, tokens }) {
    const text = this.parser.parseInline(tokens);
    const ext = /^https?:\/\//.test(href);
    return `<a href="${href}"${title ? ` title="${title}"` : ""}${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`;
  };
  const html = marked
    .parse(md, { renderer, gfm: true })
    .replace(/<table>/g, '<div class="tbl-scroll"><table class="tbl">')
    .replace(/<\/table>/g, "</table></div>");
  return { html, toc };
}

let cache;
export function getPosts() {
  if (cache) return cache;
  if (!fs.existsSync(DIR)) return (cache = []);
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(DIR, f), "utf8");
      const { data, content } = matter(raw);
      const words = content.split(/\s+/).filter(Boolean).length;
      const { html, toc } = render(content);
      return {
        slug: f.replace(/\.md$/, ""),
        title: data.title,
        description: data.description,
        date: data.date,
        updated: data.updated || data.date,
        author: data.author || "CarFlit Editorial Team",
        category: data.category || "Guides",
        tags: data.tags || [],
        cover: data.cover || "/brand/carflit-og.png",
        coverAlt: data.coverAlt || data.title,
        related: data.related || [],
        minutes: Math.max(1, Math.round(words / 220)),
        html,
        toc,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return cache;
}
export const getPost = (slug) => getPosts().find((p) => p.slug === slug);
export const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
