// Browser-side visitor journey: which pages of this site the visitor opened, where they came from,
// and some basic device facts. It's stored only in the visitor's own browser (localStorage) and is
// sent to us together with a quote request, so the team knows what the customer was reading.

const KEY = "cm_journey_v1";
const MAX_PAGES = 25;

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || null;
  } catch {
    return null;
  }
}
function save(j) {
  try {
    localStorage.setItem(KEY, JSON.stringify(j));
  } catch {
    /* storage full or blocked: ignore */
  }
}

function utmFrom(search) {
  const p = new URLSearchParams(search);
  const out = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"]) {
    if (p.get(k)) out[k] = p.get(k).slice(0, 120);
  }
  return out;
}

/** Record one page view. Called by <PageTracker /> on every route change. */
export function trackPage(url, title) {
  if (typeof window === "undefined") return;
  const now = Date.now();
  let j = load();
  if (!j) {
    const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : "";
    j = { firstSeen: now, referrer: ref, landing: url, utm: utmFrom(location.search), sessions: 0, pages: [] };
  }
  // count a new session once per browser tab session
  try {
    if (!sessionStorage.getItem(KEY)) {
      sessionStorage.setItem(KEY, "1");
      j.sessions = (j.sessions || 0) + 1;
      const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : "";
      if (ref) j.lastReferrer = ref;
      const utm = utmFrom(location.search);
      if (Object.keys(utm).length) j.lastUtm = utm;
    }
  } catch {
    /* ignore */
  }
  const last = j.pages[j.pages.length - 1];
  if (last && last.u === url && now - last.t < 3000) return; // React strict-mode double call
  j.pages.push({ u: url, ti: (title || "").slice(0, 120), t: now });
  if (j.pages.length > MAX_PAGES) j.pages = j.pages.slice(-MAX_PAGES);
  save(j);
}

/** Update the title of the latest entry (titles change a moment after navigation). */
export function retitleLast(url, title) {
  const j = load();
  if (!j || !j.pages.length) return;
  const last = j.pages[j.pages.length - 1];
  if (last.u === url && title) {
    last.ti = title.slice(0, 120);
    save(j);
  }
}

/** Everything sent along with a quote request. */
export async function collectClientInfo() {
  const info = { journey: load(), page: location.pathname + location.search };
  try {
    info.screen = `${screen.width}×${screen.height}`;
    info.viewport = `${innerWidth}×${innerHeight}`;
    info.pixelRatio = window.devicePixelRatio;
    info.language = navigator.language;
    info.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    info.touch = navigator.maxTouchPoints > 0;
    if (navigator.connection?.effectiveType) info.connection = navigator.connection.effectiveType;
    const uad = navigator.userAgentData;
    if (uad?.getHighEntropyValues) {
      const hi = await Promise.race([
        uad.getHighEntropyValues(["model", "platformVersion", "fullVersionList"]),
        new Promise((r) => setTimeout(() => r(null), 800)),
      ]);
      if (hi) {
        info.hints = {
          mobile: hi.mobile,
          platform: hi.platform,
          platformVersion: hi.platformVersion,
          model: hi.model,
          brands: (hi.fullVersionList || []).filter((b) => !/Not.?A.?Brand/i.test(b.brand)).map((b) => `${b.brand} ${b.version}`),
        };
      }
    }
  } catch {
    /* best effort */
  }
  return info;
}
