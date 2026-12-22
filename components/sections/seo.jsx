// Content-heavy sections used for SEO pages: long-form prose, link grids, rate tables, JSON-LD.
import Link from "next/link";
import Icon from "../Icon";
import { QuoteButton } from "../QuoteModal";

const Head = ({ kicker, title, hl, lead, center = true }) => (
  <div className={`shead ${center ? "shead--c" : ""}`}>
    {kicker && <span className="kicker">{kicker}</span>}
    <h2><span className="shead__t">{title} {hl && <span className="hl">{hl}</span>}</span></h2>
    {lead && <p className="lead">{lead}</p>}
  </div>
);

/** Renders one or more JSON-LD blocks. */
export function JsonLd({ data }) {
  const list = Array.isArray(data) ? data : [data];
  return list.map((d, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
  ));
}

/**
 * Long-form article content with a sticky table of contents.
 * blocks: [{ h: "Heading", id?, p: ["para", …], list?: ["item", …], ol?: true, tip?: "text", sub?: [{ h3, p:[], list:[] }] }]
 */
export function Prose({ kicker, title, hl, lead, blocks, toc = true, tint, aside }) {
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return (
    <section className={`sec ${tint ? "sec--tint" : ""}`}>
      <div className="wrap">
        {title && <Head kicker={kicker} title={title} hl={hl} lead={lead} />}
        <div className={`prose-wrap ${toc ? "" : "prose-wrap--solo"}`}>
          {toc && (
            <nav className="toc" aria-label="On this page">
              <b>On this page</b>
              <ol>{blocks.map((b) => <li key={b.h}><a href={`#${b.id || slug(b.h)}`}>{b.h}</a></li>)}</ol>
              {aside}
            </nav>
          )}
          <article className="prose">
            {blocks.map((b) => (
              <section key={b.h} id={b.id || slug(b.h)}>
                <h2>{b.h}</h2>
                {(b.p || []).map((t, i) => <p key={i}>{t}</p>)}
                {b.list && (b.ol ? <ol>{b.list.map((t, i) => <li key={i}>{renderItem(t)}</li>)}</ol> : <ul>{b.list.map((t, i) => <li key={i}>{renderItem(t)}</li>)}</ul>)}
                {(b.sub || []).map((s) => (
                  <div key={s.h3}>
                    <h3>{s.h3}</h3>
                    {(s.p || []).map((t, i) => <p key={i}>{t}</p>)}
                    {s.list && <ul>{s.list.map((t, i) => <li key={i}>{renderItem(t)}</li>)}</ul>}
                  </div>
                ))}
                {b.tip && <p className="prose__tip"><Icon name="bolt" size={16} /> {b.tip}</p>}
                {b.links && (
                  <p className="prose__links">
                    {b.links.map(([href, label], i) =>
                      /^https?:/.test(href) ? (
                        <a key={i} href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a>
                      ) : (
                        <Link key={i} href={href}>{label} →</Link>
                      )
                    )}
                  </p>
                )}
              </section>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
// "**Bold** rest" → bold lead-in
function renderItem(t) {
  const m = /^\*\*(.+?)\*\*\s*(.*)$/.exec(t);
  return m ? <><b>{m[1]}</b> {m[2]}</> : t;
}

/** Grid of internal links, e.g. every route from a city. items: [{ href, title, meta, sub }] */
export function LinkGrid({ kicker, title, hl, lead, items, tint, cols = 3, id }) {
  return (
    <section className={`sec ${tint ? "sec--tint" : ""}`} id={id}>
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <ul className={`lgrid lgrid--${cols}`}>
          {items.map((it) => (
            <li key={it.href}>
              <Link href={it.href} className="lgrid__a">
                <span className="lgrid__t">{it.title}</span>
                {it.meta && <span className="lgrid__m">{it.meta}</span>}
                {it.sub && <span className="lgrid__s">{it.sub}</span>}
                <Icon name="arrow" size={18} className="lgrid__go" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Price by car type for one route. rows: [{ car, open:{lo,hi}, enc:{lo,hi} }] */
export function RatesTable({ kicker = "Indicative prices", title, hl, lead, rows, note, from, to, tint }) {
  const f = (r) => `₹${r.lo.toLocaleString("en-IN")} – ₹${r.hi.toLocaleString("en-IN")}`;
  return (
    <section className={`sec ${tint ? "sec--tint" : ""}`}>
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className="tbl-scroll">
          <table className="tbl rates">
            <thead>
              <tr><th scope="col">Car type</th><th scope="col">Open carrier</th><th scope="col" className="us">Enclosed carrier</th><th scope="col"><span className="sr-only">Quote</span></th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.car}>
                  <th scope="row">{r.car}</th>
                  <td>{f(r.open)}</td>
                  <td className="us">{f(r.enc)}</td>
                  <td><QuoteButton className="board__btn" vehicle={r.car} from={from} to={to}>Exact price</QuoteButton></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note && <p className="ig-note">{note}</p>}
      </div>
    </section>
  );
}

/** Before / during / after columns. cols: [{ title, icon, items: [] }] */
export function PhaseChecklist({ kicker = "Checklist", title, hl, lead, cols, tint, link }) {
  return (
    <section className={`sec ${tint ? "sec--tint" : ""}`}>
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className="phases">
          {cols.map((c, i) => (
            <div key={c.title} className="phase">
              <div className="phase__h"><span>{i + 1}</span><Icon name={c.icon} size={24} /><h3>{c.title}</h3></div>
              <ul>{c.items.map((t) => <li key={t}><Icon name="check" size={15} stroke={3} />{t}</li>)}</ul>
            </div>
          ))}
        </div>
        {link && <p className="ig-note"><Link href={link[0]} className="hl">{link[1]} →</Link></p>}
      </div>
    </section>
  );
}

/** Small "also searched as" line, for natural keyword variants. */
export function SearchTerms({ title = "People also search for", terms }) {
  return (
    <section className="sec sec--tight">
      <div className="wrap">
        <div className="terms">
          <b>{title}:</b>
          <ul>{terms.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

/** Head office card with a Google Maps embed. */
export function Office({ site, tint, title = "Visit our", hl = "head office" }) {
  const a = site.address;
  const full = `${a.line1}, ${a.locality}, ${a.city} – ${a.postalCode}, ${a.region}`;
  const q = encodeURIComponent(`${a.line1}, ${a.locality}, ${a.city} ${a.postalCode}`);
  return (
    <section className={`sec ${tint ? "sec--tint" : ""}`} id="office">
      <div className="wrap office">
        <div>
          <Head kicker="Head office" title={title} hl={hl} center={false} />
          <address className="office__addr">
            <Icon name="pin" size={22} />
            <span><b>{site.name}</b><br />{a.line1},<br />{a.locality}, {a.city} – {a.postalCode}<br />{a.region}, India</span>
          </address>
          <p className="office__note">Our Pune head office coordinates bookings across India, with operations teams in every city we serve, including a strong network across Odisha.</p>
          <a className="btn btn--ghost btn--sm" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">Open in Google Maps <Icon name="arrow" size={16} /></a>
        </div>
        <div className="office__map">
          <iframe title={`Map: ${full}`} src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}

/** Full rate card: distance bands × car types. */
export function RateCard({ card, kicker = "Rate card", title = "CarFlit car transport", hl = "rate card", lead, tint }) {
  return (
    <section className={`sec ${tint ? "sec--tint" : ""}`} id="rate-card">
      <div className="wrap">
        <Head kicker={kicker} title={title} hl={hl} lead={lead} />
        <div className="tbl-scroll">
          <table className="tbl rates ratecard">
            <thead>
              <tr><th scope="col">Distance</th>{card.cols.map((c, i) => <th scope="col" key={c} className={i === 1 ? "us" : ""}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {card.rows.map((r) => (
                <tr key={r.band}><th scope="row">{r.band}</th>{r.prices.map((p, i) => <td key={i} className={i === 1 ? "us" : ""}>{p}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="ratecard__notes">
          <li>All prices are door to door and include transit insurance and GST.</li>
          {card.notes.map((n) => <li key={n}>{n}</li>)}
          <li>Your exact price is fixed in your quote before you book.</li>
        </ul>
      </div>
    </section>
  );
}
