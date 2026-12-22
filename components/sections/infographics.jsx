// Infographic-style sections. All are data-driven: pass the content from lib/infographics.js.
import Icon from "../Icon";
import { Sedan } from "../Art";
import { QuoteButton } from "../QuoteModal";
import { INDIA_PATH, INDIA_VIEWBOX } from "@/lib/india-map";
import { CITY_COORDS } from "@/lib/infographics";

const Head = ({ kicker, title, hl, lead, center = true, light = false }) => (
  <div className={`shead ${center ? "shead--c" : ""} ${light ? "shead--light" : ""}`}>
    {kicker && <span className="kicker">{kicker}</span>}
    <h2><span className="shead__t">{title} {hl && <span className="hl">{hl}</span>}</span></h2>
    {lead && <p className="lead">{lead}</p>}
  </div>
);

const Sec = ({ tint, dark, children, className = "" }) => (
  <section className={`sec ${tint ? "sec--tint" : ""} ${dark ? "sec--dark" : ""} ${className}`}>
    <div className="wrap">{children}</div>
  </section>
);

/* 1 ─ Big-number stat cards */
export function StatCards({ kicker, title, hl, lead, items, tint }) {
  return (
    <Sec tint={tint}>
      <Head kicker={kicker} title={title} hl={hl} lead={lead} />
      <div className="stats">
        {items.map((s) => (
          <div key={s.label} className="stat">
            <span className="stat__ico"><Icon name={s.icon} size={28} /></span>
            <b className="stat__n">{s.n}</b>
            <span className="stat__l">{s.label}</span>
            {s.note && <small className="stat__note">{s.note}</small>}
          </div>
        ))}
      </div>
    </Sec>
  );
}

/* 2 ─ Horizontal bar chart */
export function BarChart({ kicker, title, hl, lead, items, unit = "", note, tint }) {
  const max = Math.max(...items.map((i) => i.value));
  return (
    <Sec tint={tint}>
      <Head kicker={kicker} title={title} hl={hl} lead={lead} />
      <div className="bars">
        {items.map((it, i) => (
          <div key={it.label} className="bars__row">
            <span className="bars__label">{it.label}{it.sub && <small>{it.sub}</small>}</span>
            <span className="bars__track">
              <span className={`bars__fill bars__fill--${i % 3}`} style={{ width: `${Math.max(6, (it.value / max) * 100)}%` }}>
                <em>{it.display ?? `${it.value}${unit}`}</em>
              </span>
            </span>
          </div>
        ))}
      </div>
      {note && <p className="ig-note">{note}</p>}
    </Sec>
  );
}

/* 3 ─ Icon flow with connectors */
export function FlowDiagram({ kicker, title, hl, lead, steps, tint }) {
  return (
    <Sec tint={tint}>
      <Head kicker={kicker} title={title} hl={hl} lead={lead} />
      <ol className="flow">
        {steps.map((s, i) => (
          <li key={s.title} className="flow__step">
            <span className="flow__dot"><Icon name={s.icon} size={30} /><i>{i + 1}</i></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </Sec>
  );
}

/* 4 ─ Car with numbered inspection points */
export function CarInspection({ kicker = "Inspection", title = "What we check", hl = "at your door", lead, points, tint }) {
  // spots placed on a 600 × 240 side view
  const spots = [[566, 128], [456, 48], [250, 128], [475, 176], [32, 120], [262, 52], [362, 84], [420, 128]];
  return (
    <Sec tint={tint}>
      <Head kicker={kicker} title={title} hl={hl} lead={lead} />
      <div className="insp">
        <svg className="insp__car" viewBox="0 -14 600 254" role="img" aria-label="Car with inspection points">
          <ellipse cx="300" cy="226" rx="270" ry="10" fill="#0b1f3a" opacity=".1" />
          <Sedan x={10} y={-6} w={580} />
          {points.slice(0, spots.length).map((p, i) => (
            <g key={p.title} transform={`translate(${spots[i][0]} ${spots[i][1]})`}>
              <circle r="17" fill="#F2611D" stroke="#fff" strokeWidth="4" />
              <text y="6" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff" fontFamily="var(--f-display)">{i + 1}</text>
            </g>
          ))}
        </svg>
        <ol className="insp__list">
          {points.map((p, i) => (
            <li key={p.title}><span>{i + 1}</span><div><b>{p.title}</b><p>{p.text}</p></div></li>
          ))}
        </ol>
      </div>
    </Sec>
  );
}

/* 5 ─ Protection layers (stacked) */
export function Layers({ kicker, title, hl, lead, items, tint }) {
  return (
    <Sec tint={tint}>
      <div className="layers">
        <div>
          <Head kicker={kicker} title={title} hl={hl} lead={lead} center={false} />
        </div>
        <ol className="layers__stack">
          {items.map((l, i) => (
            <li key={l.title} style={{ "--i": i, "--n": items.length }}>
              <Icon name={l.icon} size={24} />
              <div><b>{l.title}</b><span>{l.text}</span></div>
            </li>
          ))}
        </ol>
      </div>
    </Sec>
  );
}

/* 6 ─ Do / Don't */
export function DoDont({ kicker = "Before pickup", title = "Do’s and", hl = "don’ts", lead, dos, donts, tint }) {
  return (
    <Sec tint={tint}>
      <Head kicker={kicker} title={title} hl={hl} lead={lead} />
      <div className="dodont">
        <div className="dodont__col dodont__col--do">
          <h3><Icon name="check" size={22} stroke={3} /> Do</h3>
          <ul>{dos.map((d) => <li key={d}><Icon name="check" size={16} stroke={3} />{d}</li>)}</ul>
        </div>
        <div className="dodont__col dodont__col--dont">
          <h3><Icon name="x" size={22} stroke={3} /> Don’t</h3>
          <ul>{donts.map((d) => <li key={d}><Icon name="x" size={16} stroke={3} />{d}</li>)}</ul>
        </div>
      </div>
    </Sec>
  );
}

/* 7 ─ India map with routes from a hub */
const LABEL_LEFT = new Set(["Bhubaneswar", "Durgapur", "Angul", "Cuttack", "Mumbai", "Goa", "Ahmedabad", "Bengaluru", "Kochi", "Thiruvananthapuram", "Coimbatore"]);
const project = ([lat, lon]) => [((lon - 68.1) / (97.4 - 68.1)) * 612, ((37.1 - lat) / (37.1 - 6.75)) * 696];
export function IndiaRoutes({ kicker = "Network", title = "Routes across", hl = "India", lead, hubs, side, tint }) {
  // hubs: [{ from: "Delhi", to: ["Mumbai", ...] }]
  const names = new Set();
  hubs.forEach((h) => { names.add(h.from); h.to.forEach((t) => names.add(t)); });
  const pts = [...names].filter((n) => CITY_COORDS[n]);
  return (
    <Sec tint={tint}>
      <div className="imap">
        <div>
          <Head kicker={kicker} title={title} hl={hl} lead={lead} center={false} />
          {side}
        </div>
        <svg className="imap__svg" viewBox={INDIA_VIEWBOX} role="img" aria-label="Map of India with our routes">
          <path d={INDIA_PATH} fill="#E3E8F0" stroke="#C9D2E0" strokeWidth="1.5" strokeLinejoin="round" />
          {hubs.flatMap((h) =>
            h.to.filter((t) => CITY_COORDS[t] && CITY_COORDS[h.from]).map((t) => {
              const [x1, y1] = project(CITY_COORDS[h.from]);
              const [x2, y2] = project(CITY_COORDS[t]);
              const mx = (x1 + x2) / 2 - (y2 - y1) * 0.18;
              const my = (y1 + y2) / 2 + (x2 - x1) * 0.18;
              return <path key={h.from + t} d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none" stroke="#F2611D" strokeWidth="2.5" strokeDasharray="7 6" opacity=".75" />;
            })
          )}
          {pts.map((n) => {
            const [x, y] = project(CITY_COORDS[n]);
            const hub = hubs.some((h) => h.from === n);
            const left = LABEL_LEFT.has(n);
            return (
              <g key={n} transform={`translate(${x} ${y})`}>
                <circle r={hub ? 10 : 6.5} fill={hub ? "#0B1F3A" : "#F2611D"} stroke="#fff" strokeWidth="3" />
                <text x={left ? (hub ? -14 : -10) : hub ? 14 : 10} y="5" textAnchor={left ? "end" : "start"} fontSize={hub ? 19 : 15} fontWeight="700" fill="#0b1f3a" fontFamily="var(--f-display)" paintOrder="stroke" stroke="#fff" strokeWidth="4">{n}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </Sec>
  );
}

/* 8 ─ Price factors with impact meter */
export function FactorMeter({ kicker = "What sets the price", title = "Price", hl = "factors", lead, items, tint }) {
  const lvl = { Low: 1, Medium: 2, High: 3 };
  return (
    <Sec tint={tint}>
      <Head kicker={kicker} title={title} hl={hl} lead={lead} />
      <div className="factors">
        {items.map((f) => (
          <div key={f.title} className="factor">
            <span className="factor__ico"><Icon name={f.icon} size={24} /></span>
            <div className="factor__body">
              <b>{f.title}</b>
              <p>{f.text}</p>
            </div>
            <div className="factor__meter" aria-label={`Impact: ${f.impact}`}>
              {[1, 2, 3].map((n) => <i key={n} className={n <= lvl[f.impact] ? "on" : ""} />)}
              <small>{f.impact} impact</small>
            </div>
          </div>
        ))}
      </div>
    </Sec>
  );
}

/* 9 ─ Day-by-day plan */
export function DayPlan({ kicker, title, hl, lead, days, tint }) {
  return (
    <Sec tint={tint}>
      <Head kicker={kicker} title={title} hl={hl} lead={lead} />
      <ol className="days">
        {days.map((d) => (
          <li key={d.when} className="day">
            <span className="day__when">{d.when}</span>
            <span className="day__ico"><Icon name={d.icon} size={24} /></span>
            <b>{d.title}</b>
            <p>{d.text}</p>
          </li>
        ))}
      </ol>
    </Sec>
  );
}

/* 10 ─ Glossary */
export function Glossary({ kicker = "Jargon buster", title = "Words you’ll", hl = "hear", lead, items, tint }) {
  return (
    <Sec tint={tint}>
      <Head kicker={kicker} title={title} hl={hl} lead={lead} />
      <dl className="gloss">
        {items.map(([t, d]) => (
          <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
        ))}
      </dl>
    </Sec>
  );
}

/* 11 ─ Who it's for */
export function UseCases({ kicker = "Who we help", title = "Made for", hl = "moments like these", lead, items, tint }) {
  return (
    <Sec tint={tint}>
      <Head kicker={kicker} title={title} hl={hl} lead={lead} />
      <div className="uses">
        {items.map((u) => (
          <div key={u.title} className="use">
            <span className="use__ico"><Icon name={u.icon} size={30} /></span>
            <h3>{u.title}</h3>
            <p>{u.text}</p>
            {u.tip && <span className="use__tip"><Icon name="bolt" size={14} /> {u.tip}</span>}
          </div>
        ))}
      </div>
    </Sec>
  );
}

/* 12 ─ Side-by-side rating comparison */
export function VsCards({ kicker = "Compare", title = "Open vs", hl = "enclosed", lead, a, b, rows, tint }) {
  return (
    <Sec tint={tint}>
      <Head kicker={kicker} title={title} hl={hl} lead={lead} />
      <div className="vs">
        <div className="vs__head"><span /><b>{a}</b><i>VS</i><b>{b}</b></div>
        {rows.map((r) => (
          <div key={r.label} className="vs__row">
            <span className="vs__label">{r.label}</span>
            <span className="vs__dots">{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= r.a ? "on" : ""} />)}</span>
            <span />
            <span className="vs__dots vs__dots--b">{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= r.b ? "on" : ""} />)}</span>
          </div>
        ))}
        <div className="vs__foot">
          <span />
          <QuoteButton className="btn btn--ghost btn--sm" vehicle="Sedan">Quote: {a}</QuoteButton>
          <span />
          <QuoteButton className="btn btn--primary btn--sm" vehicle="Luxury car">Quote: {b}</QuoteButton>
        </div>
      </div>
    </Sec>
  );
}
