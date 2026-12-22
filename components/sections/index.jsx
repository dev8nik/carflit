// Reusable page sections. Each page composes 15 of these with its own content.
import Link from "next/link";
import Icon from "../Icon";
import QuoteForm from "../QuoteForm";
import VideoButton from "../VideoButton";
import { QuoteButton } from "../QuoteModal";
import { CarrierTruck, SERVICE_ART } from "../Art";
import { CITIES } from "@/lib/cities";
import { breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "./seo";
import { PRICE_BANDS } from "@/lib/site";

// Section heading. Centred with green rules on both sides (like the home page), or left-aligned in split layouts.
const Head = ({ kicker, title, hl, lead, center = true, light = false }) => (
  <div className={`shead ${center ? "shead--c" : ""} ${light ? "shead--light" : ""}`}>
    {kicker && <span className="kicker">{kicker}</span>}
    <h2>
      <span className="shead__t">{title} {hl && <span className="hl">{hl}</span>}</span>
    </h2>
    {lead && <p className="lead">{lead}</p>}
  </div>
);

/* 1 ─ Home hero with the car-carrier illustration */
export function Hero({ line1 = "Car Transport &", line2 = "Car Shifting Services", line3 = "Across India", tags = ["Safe", "Reliable", "Affordable"] }) {
  return (
    <section className="hero">
      <div className="hero__sky" aria-hidden="true">
        <span className="cloud cloud--1" /><span className="cloud cloud--2" /><span className="cloud cloud--3" />
        <div className="skyline" />
        <div className="hero__road" />
      </div>
      <div className="wrap hero__in">
        <div className="hero__copy">
          <h1>
            <span>{line1}</span>
            <span className="hl">{line2}</span>
            <span className="hero__l3">{line3} <i className="tricolour" aria-hidden="true" /></span>
          </h1>
          <p className="hero__tags">{tags.map((t, i) => <span key={t}>{i > 0 && <b>•</b>}{t}</span>)}</p>
          <div className="hero__btns">
            <QuoteButton className="btn btn--primary btn--lg">Get Free Quote</QuoteButton>
            <VideoButton />
          </div>
        </div>
        <div className="hero__art">
          <img className="hero__photo" src="/images/car-carrier-truck-carflit.webp" alt="CarFlit car carrier truck loaded with cars on the highway" width="1092" height="616" fetchPriority="high" />
          <CarrierTruck className="truck" />
        </div>
      </div>
    </section>
  );
}

/* 2 ─ Inner-page hero with the quote form beside it */
export function PageHero({ crumbs = [], kicker, title, hl, lead, bullets = [], form = {}, note }) {
  return (
    <section className="phero">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <div className="phero__bg" aria-hidden="true"><div className="skyline" /></div>
      <div className="wrap phero__in">
        <div className="phero__copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map(([href, label]) => (
              <span key={label}> / {href ? <Link href={href}>{label}</Link> : label}</span>
            ))}
          </nav>
          {kicker && <span className="kicker">{kicker}</span>}
          <h1>{title} {hl && <span className="hl">{hl}</span>}</h1>
          {lead && <p className="hero__lead">{lead}</p>}
          {bullets.length > 0 && (
            <ul className="ticks">
              {bullets.map((b) => <li key={b}><Icon name="check" size={16} stroke={3} />{b}</li>)}
            </ul>
          )}
          {note && <p className="scribble">{note}</p>}
        </div>
        <div className="phero__form" id="quote">
          <QuoteForm {...form} />
        </div>
      </div>
    </section>
  );
}

/* 3 ─ White strip of five promises overlapping the hero */
export function FeatureStrip({ items }) {
  return (
    <section className="strip-wrap">
      <div className="wrap">
        <div className="strip">
          {items.map(([icon, t, s]) => (
            <div className="strip__i" key={t}>
              <Icon name={icon} size={38} stroke={1.6} />
              <div><b>{t}</b><span>{s}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 4 ─ "Why choose" with points and the quote form */
export function WhyQuote({ kicker, title, hl, lead, points = [], form = {}, cta = true }) {
  return (
    <section className="sec why" id="quote">
      <div className="wrap why__in">
        <div>
          <span className="bar" />
          <Head kicker={kicker} title={title} hl={hl} lead={lead} center={false} />
          <div className="why__pts">
            {points.map(([icon, label]) => (
              <div key={label} className="why__pt">
                <span className="bubble"><Icon name={icon} size={26} /></span>
                <span>{label}</span>
              </div>
            ))}
          </div>
          {cta && <QuoteButton className="btn btn--primary btn--lg">Get Free Quote</QuoteButton>}
        </div>
        <div className="why__form">
          <QuoteForm variant="plain" {...form} />
        </div>
      </div>
    </section>
  );
}

/* 5 ─ Service cards */
export function ServiceCards({ kicker, title, hl, lead, items }) {
  return (
    <section className="sec">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className="cards">
          {items.map((it, i) => (
            <article key={it.title} className={`card ${i === 0 ? "card--feature" : ""}`}>
              {it.tag && <span className="card__tag">{it.tag}</span>}
              <Icon name={it.icon} size={34} />
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              {it.href && <Link className="card__more" href={it.href}>Read more <Icon name="arrow" size={16} /></Link>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 6 ─ Process drawn as a road with kilometre stones */
export function ProcessRoute({ kicker, title, hl, lead, steps }) {
  return (
    <section className="sec sec--tint">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <ol className="route">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="kmstone">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 7 ─ Dark band of facts */
export function PromiseBand({ items, note }) {
  return (
    <section className="band">
      <div className="wrap band__in">
        {items.map(([big, label]) => (
          <div key={label} className="band__i"><b>{big}</b><span>{label}</span></div>
        ))}
      </div>
      {note && <p className="wrap band__note">{note}</p>}
    </section>
  );
}

/* 8 ─ Icon tiles (vehicle types, documents, values …) */
export function Tiles({ kicker, title, hl, lead, items, cols = 4, style = "" }) {
  return (
    <section className={`sec ${style === "tint" ? "sec--tint" : ""}`}>
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className={`tiles tiles--${cols}`}>
          {items.map((it) => (
            <div key={it.title} className="tile">
              <span className="tile__ico"><Icon name={it.icon} size={26} /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 9 ─ Comparison table */
export function CompareTable({ kicker, title, hl, lead, cols, rows }) {
  const cell = (v) => (v === true ? <Icon name="check" size={20} stroke={3} className="yes" /> : v === false ? <Icon name="x" size={18} stroke={2.6} className="no" /> : v);
  return (
    <section className="sec">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className="tbl-scroll">
          <table className="tbl">
            <thead>
              <tr><th />{cols.map((c, i) => <th key={c} className={i === 0 ? "us" : ""}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map(([label, ...vals]) => (
                <tr key={label}><th>{label}</th>{vals.map((v, i) => <td key={i} className={i === 0 ? "us" : ""}>{cell(v)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* 10 ─ Indicative price table */
export function PriceTable({ kicker = "Pricing", title = "What it usually", hl = "costs", lead }) {
  return (
    <section className="sec sec--tint">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead || "Indicative door-to-door ranges for one car on a shared carrier, with GST and basic transit insurance included. Your fixed quote depends on the exact route, vehicle and date."} />
        <div className="prices">
          {PRICE_BANDS.map((p) => (
            <div key={p.band} className="price">
              <span className="price__band">{p.band}</span>
              <span className="price__eg">e.g. {p.eg}</span>
              <div className="price__row"><Icon name="car" size={20} /> <b>{p.car}</b></div>
              <span className="price__days"><Icon name="clock" size={14} /> {p.days} in transit</span>
            </div>
          ))}
        </div>
        <div className="prices__foot">
          <p>Want the exact figure for your route? It takes about a minute.</p>
          <QuoteButton className="btn btn--quote">Get my exact price</QuoteButton>
        </div>
      </div>
    </section>
  );
}

/* 11 ─ Notebook-style checklist */
export function Checklist({ kicker, title, hl, lead, items, note }) {
  return (
    <section className="sec">
      <div className="wrap check">
        <div>
          <Head kicker={kicker} title={title} hl={hl} lead={lead} center={false} />
          {note && <p className="scribble scribble--arrow">{note}</p>}
        </div>
        <ul className="notebook">
          {items.map((it, i) => (
            <li key={it}><span className="box">{i < 3 ? "✓" : ""}</span>{it}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 12 ─ City grid */
export function CityGrid({ kicker = "Coverage", title = "Cities we", hl = "pick up from", lead, exclude }) {
  const list = CITIES.filter((c) => c.slug !== exclude);
  return (
    <section className="sec">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead || "Doorstep pickup and delivery in these cities, plus towns along the main highway routes between them."} />
        <div className="cities">
          {list.map((c) => (
            <Link key={c.slug} href={`/cities/${c.slug}`} className="city">
              <span className="city__region">{c.region}</span>
              <b>{c.short}</b>
              <span className="city__state">{c.state}</span>
              <Icon name="arrow" size={18} className="city__go" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 13 ─ FAQ accordion (no JS needed) */
export function FAQ({ kicker = "FAQs", title = "Questions people", hl = "ask us", lead, items, tint = true, id }) {
  return (
    <section className={`sec ${tint ? "sec--tint" : ""}`} id={id}>
      <div className="wrap faq">
        <div>
          <Head kicker={kicker} title={title} hl={hl} lead={lead} center={false} />
          <p className="faq__aside">Have a question that isn’t here? Ask it when you request a quote and we’ll answer on the call.</p>
          <QuoteButton className="btn btn--primary">Ask with a quote</QuoteButton>
        </div>
        <div className="faq__list">
          {items.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}<Icon name="plus" size={18} /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 14 ─ Highlighted quote banner */
export function CtaQuote({ title = "Find out what your move costs", sub = "Four details and a phone number. We’ll call you back with a fixed price.", form = {} }) {
  return (
    <section className="cta" id="get-quote">
      <div className="wrap">
        <div className="cta__box">
          <span className="cta__tape">Free quote · No obligation</span>
          <div className="cta__copy">
            <h2>{title}</h2>
            <p>{sub}</p>
          </div>
          <QuoteForm variant="band" {...form} />
        </div>
      </div>
    </section>
  );
}

/* 15 ─ Departure-board of routes */
export function RouteBoard({ kicker = "Popular routes", title = "Where cars are", hl = "heading", lead, routes }) {
  return (
    <section className="sec">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className="board" role="table" aria-label="Popular routes">
          <div className="board__row board__row--h" role="row">
            <span role="columnheader">From</span><span role="columnheader">To</span><span role="columnheader">Distance</span><span role="columnheader">Transit</span><span role="columnheader" />
          </div>
          {routes.map(([from, to, km, days]) => (
            <div className="board__row" role="row" key={from + to}>
              <span role="cell">{from}</span>
              <span role="cell">{to}</span>
              <span role="cell">~{km.toLocaleString("en-IN")} km</span>
              <span role="cell">{days} days</span>
              <span role="cell"><QuoteButton className="board__btn" from={from} to={to}>Quote</QuoteButton></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 16 ─ Story text with a sticky note */
export function SplitStory({ kicker, title, hl, paras = [], note, noteTitle = "From the loading bay" }) {
  return (
    <section className="sec">
      <div className="wrap story">
        <div>
          <Head kicker={kicker} title={title} hl={hl} center={false} />
          {paras.map((p, i) => <p key={i} className="story__p">{p}</p>)}
        </div>
        {note && (
          <aside className="sticky">
            <span className="sticky__pin" />
            <b>{noteTitle}</b>
            <p>{note}</p>
          </aside>
        )}
      </div>
    </section>
  );
}

/* 17 ─ Vertical timeline */
export function Timeline({ kicker, title, hl, lead, items }) {
  return (
    <section className="sec sec--tint">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <ol className="tline">
          {items.map((it) => (
            <li key={it.title}>
              <span className="tline__t">{it.time}</span>
              <div><h3>{it.title}</h3><p>{it.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 18 ─ Myth vs fact */
export function Myths({ kicker = "Straight talk", title = "Things people", hl = "get wrong", lead, items }) {
  return (
    <section className="sec">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className="myths">
          {items.map(([m, f]) => (
            <div key={m} className="myth">
              <p className="myth__m"><s>{m}</s></p>
              <p className="myth__f">{f}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 19 ─ Seasonal / situational notes */
export function Seasons({ kicker = "Plan around it", title = "When you move", hl = "matters", lead, items }) {
  return (
    <section className="sec sec--tint">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className="seasons">
          {items.map((it) => (
            <div key={it.title} className="season">
              <Icon name={it.icon} size={30} />
              <span className="season__when">{it.when}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 20 ─ Chips (localities, vehicle brands …) */
export function Chips({ kicker, title, hl, lead, chips }) {
  return (
    <section className="sec">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className="chips">{chips.map((c) => <span key={c} className="chip"><Icon name="pin" size={14} />{c}</span>)}</div>
      </div>
    </section>
  );
}

/* 21 ─ Option cards (e.g. open vs enclosed) */
export function OptionCards({ kicker, title, hl, lead, items }) {
  return (
    <section className="sec">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className="opts">
          {items.map((o) => (
            <div key={o.title} className={`opt ${o.pick ? "opt--pick" : ""}`}>
              {o.pick && <span className="opt__flag">{o.pick}</span>}
              <h3>{o.title}</h3>
              <p className="opt__best">{o.best}</p>
              <ul>{o.points.map((p) => <li key={p}><Icon name="check" size={16} stroke={3} />{p}</li>)}</ul>
              <QuoteButton className={o.pick ? "btn btn--quote" : "btn btn--ghost"} vehicle={o.vehicle}>Quote for this</QuoteButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 22 ─ Big numbered tips */
export function NumberedTips({ kicker, title, hl, lead, items }) {
  return (
    <section className="sec">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className="ntips">
          {items.map(([t, d], i) => (
            <div key={t} className="ntip"><span className="ntip__n">{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 23 ─ Pull statement */
export function PullNote({ text, by = "The CarFlit team" }) {
  return (
    <section className="pull">
      <div className="wrap">
        <blockquote>
          <p>{text}</p>
          <cite>{by}</cite>
        </blockquote>
      </div>
    </section>
  );
}

/* ═════════ Home page sections (match the CarFlit design) ═════════ */

/* Our Services: four illustrated cards */
export function HomeServices({ title = "Our", hl = "Services", lead = "Complete Car Transportation Solutions", items }) {
  return (
    <section className="sec sec--tight">
      <div className="wrap">
        <Head title={title} hl={hl} lead={lead} />
        <div className="svc">
          {items.map((it) => {
            const Art = SERVICE_ART[it.art];
            return (
              <Link key={it.title} href={it.href} className="svc__card">
                <div className={`svc__art ${it.photo ? "svc__art--photo" : ""}`}>
                  {it.img ? <img src={it.img} alt={it.alt || it.title} width={it.w} height={it.h} loading="lazy" decoding="async" /> : Art && <Art />}
                </div>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
                <span className="svc__more">Know More <Icon name="arrow" size={16} /></span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Why Choose: green panel with four round icons */
export function WhyBox({ title = "Why Choose", hl = "CarFlit?", lead = "We make car shifting simple, safe and stress-free.", points, href = "/about-us" }) {
  return (
    <section className="sec sec--tight">
      <div className="wrap">
        <div className="whybox">
          <div className="whybox__copy">
            <h2>{title}<br /><span className="hl">{hl}</span></h2>
            <p>{lead}</p>
            <Link href={href} className="btn btn--primary btn--sm">Learn More <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="whybox__pts">
            {points.map(([icon, label]) => (
              <div key={label} className="whybox__pt">
                <span className="whybox__ico"><Icon name={icon} size={34} stroke={2} /></span>
                <b>{label}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* How It Works: numbered steps with arrows */
export function HowSteps({ title = "How It", hl = "Works", lead = "Just 4 Simple Steps", steps }) {
  return (
    <section className="sec sec--tight">
      <div className="wrap">
        <Head title={title} hl={hl} lead={lead} />
        <ol className="how">
          {steps.map((s, i) => (
            <li key={s.title} className="how__step">
              <span className="how__n">{i + 1}</span>
              <Icon name={s.icon} size={40} stroke={1.8} className="how__ico" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {i < steps.length - 1 && <Icon name="arrow" size={26} stroke={2.4} className="how__arrow" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Happy Customers: renders only when real reviews are added in lib/content.js */
export function Reviews({ title = "Happy", hl = "Customers", lead = "Trusted by car owners across India", items = [] }) {
  if (!items.length) return null;
  return (
    <section className="sec sec--tight">
      <div className="wrap">
        <Head title={title} hl={hl} lead={lead} />
        <div className="revs">
          {items.map((r) => (
            <figure key={r.name + r.text} className="rev">
              <span className="rev__av" aria-hidden="true">{r.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
              <div>
                <blockquote>“{r.text}”</blockquote>
                <figcaption>
                  <b>{r.name}</b>
                  {r.city && <small>{r.city}</small>}
                  <span className="rev__stars" aria-label={`${r.stars || 5} out of 5`}>{"★".repeat(r.stars || 5)}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Green call-to-action band with two cars */
export function CtaBand({ title = "Ready to Shift Your Car?", sub = "Get a Free Quote Today & Experience Our Trusted Service!" }) {
  return (
    <section className="ctaband">
      <div className="wrap ctaband__in">
        <img className="ctaband__art" src="/images/car-shifting-sedan.webp" alt="White sedan ready for car shifting with CarFlit" width="450" height="220" loading="lazy" decoding="async" />
        <div className="ctaband__copy">
          <h2>{title}</h2>
          <p>{sub}</p>
        </div>
        <QuoteButton className="btn btn--white btn--lg">Get Free Quote</QuoteButton>
      </div>
    </section>
  );
}
export * from "./infographics";
export * from "./seo";
