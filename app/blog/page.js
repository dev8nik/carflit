import Link from "next/link";
import * as S from "@/components/sections";
import { getPosts, fmtDate } from "@/lib/blog";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Car Shifting Blog: Guides, Costs & Tips",
  description: "Practical guides on car transport in India: costs, RTO re-registration, train vs road, checklists and moving tips from the CarFlit team.",
  path: "/blog",
});

export default function BlogIndex() {
  const posts = getPosts();
  const [lead, ...rest] = posts;
  return (
    <>
      <S.JsonLd data={[breadcrumbLd([[null, "Blog"]]), {
        "@context": "https://schema.org", "@type": "Blog", name: `${SITE.name} Blog`, url: `${SITE.url}/blog`,
        blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.date })),
      }]} />
      <section className="phero phero--tool">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / Blog</nav>
          <span className="kicker">CarFlit Blog</span>
          <h1>Car shifting <span className="hl">guides & tips</span></h1>
          <p className="hero__lead">Honest, practical advice on moving your car in India: what it costs, the paperwork, and how to get it right.</p>
          {lead && (
            <Link href={`/blog/${lead.slug}`} className="bcard bcard--lead">
              <img src={lead.cover} alt={lead.coverAlt} width="1200" height="630" />
              <div>
                <span className="bcard__cat">{lead.category}</span>
                <h2>{lead.title}</h2>
                <p>{lead.description}</p>
                <span className="bcard__meta">{fmtDate(lead.date)} · {lead.minutes} min read</span>
              </div>
            </Link>
          )}
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="bgrid">
            {rest.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="bcard">
                <img src={p.cover} alt={p.coverAlt} width="1200" height="630" loading="lazy" />
                <div>
                  <span className="bcard__cat">{p.category}</span>
                  <h2>{p.title}</h2>
                  <p>{p.description}</p>
                  <span className="bcard__meta">{fmtDate(p.date)} · {p.minutes} min read</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <S.CtaQuote title="Ready to move your car?" sub="Four details and your number. We call back with a fixed price." form={{ source: "blog" }} />
    </>
  );
}
