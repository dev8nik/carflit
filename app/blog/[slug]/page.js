import Link from "next/link";
import { notFound } from "next/navigation";
import * as S from "@/components/sections";
import QuoteForm from "@/components/QuoteForm";
import { getPosts, getPost, fmtDate } from "@/lib/blog";
import { getRoute, inr } from "@/lib/routes";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const m = pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, image: p.cover });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.updated, authors: [p.author] } };
}

export default async function Post({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const routes = p.related.map(getRoute).filter(Boolean);
  const more = getPosts().filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <S.JsonLd data={[breadcrumbLd([["/blog", "Blog"], [null, p.title]]), {
        "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description,
        image: SITE.url + p.cover, datePublished: p.date, dateModified: p.updated,
        author: { "@type": "Organization", name: p.author, url: SITE.url }, publisher: { "@id": SITE.url + "/#org" },
        mainEntityOfPage: `${SITE.url}/blog/${p.slug}`, keywords: p.tags.join(", "),
      }]} />
      <header className="post__hero">
        <div className="wrap post__head">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {p.category}</nav>
          <span className="kicker">{p.category}</span>
          <h1>{p.title}</h1>
          <p className="hero__lead">{p.description}</p>
          <p className="post__meta">By {p.author} · {fmtDate(p.date)} · {p.minutes} min read</p>
        </div>
        <div className="wrap"><img className="post__cover" src={p.cover} alt={p.coverAlt} width="1200" height="630" fetchPriority="high" /></div>
      </header>
      <section className="sec sec--tight">
        <div className="wrap prose-wrap">
          <aside className="toc">
            <b>In this article</b>
            <ol>{p.toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ol>
            <div className="toc__form"><QuoteForm variant="plain" title="Get a free quote" sub="" source={`blog-${p.slug}`} /></div>
          </aside>
          <article className="prose post__body" dangerouslySetInnerHTML={{ __html: p.html }} />
        </div>
      </section>
      {routes.length > 0 && (
        <S.LinkGrid tint kicker="Related routes" title="Routes mentioned in" hl="this article" items={routes.map((r) => ({ href: `/car-transport/${r.slug}`, title: `${r.from.short} to ${r.to.short}`, meta: `~${r.km.toLocaleString("en-IN")} km · ${r.days.text} days`, sub: `from ${inr(r.price.lo)}` }))} />
      )}
      {more.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="shead shead--c"><span className="kicker">Keep reading</span><h2><span className="shead__t">More from <span className="hl">the blog</span></span></h2></div>
            <div className="bgrid">
              {more.map((x) => (
                <Link key={x.slug} href={`/blog/${x.slug}`} className="bcard">
                  <img src={x.cover} alt={x.coverAlt} width="1200" height="630" loading="lazy" />
                  <div><span className="bcard__cat">{x.category}</span><h3>{x.title}</h3><span className="bcard__meta">{x.minutes} min read</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <S.CtaQuote title="Get your car transport quote" sub="Four details and your number. We call back with a fixed price." form={{ source: `blog-${p.slug}-cta` }} />
    </>
  );
}
