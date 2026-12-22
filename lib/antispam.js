// Invisible spam and bot protection for the quote form. No captcha, no OTP.
// Layers:
//  1. Honeypot: a hidden field only bots fill in.
//  2. Signed form token: the page asks the server for a token when the form loads. Bots that post
//     straight to the API don't have one, and the token must be at least 3 seconds old (humans
//     take longer than that to fill a form; bots don't).
//  3. Same-site check: requests sent from other websites are rejected.
//  4. Bot user agents (curl, python, scrapers, headless browsers) are rejected.
//  5. Content checks: links, HTML or foreign-script gibberish in the fields.
//  6. Rate limits per IP address and per mobile number, plus duplicate-submission blocking.
import crypto from "crypto";

const MIN_AGE_MS = 3000; // form must be open at least 3 s
const MAX_AGE_MS = 24 * 60 * 60 * 1000; // token valid for 24 h

const secret = () =>
  process.env.FORM_SECRET || process.env.SMTP_PASS || process.env.SMTP_PASSWORD || "carflit-form-secret-change-me";
const sign = (ts) => crypto.createHmac("sha256", secret()).update(`quote:${ts}`).digest("hex").slice(0, 32);

export function issueToken() {
  const ts = Date.now();
  return `${ts}.${sign(ts)}`;
}

function checkToken(token) {
  if (typeof token !== "string" || !token.includes(".")) return "missing token";
  const [tsStr, sig] = token.split(".");
  const ts = Number(tsStr);
  if (!ts || sig?.length !== 32) return "malformed token";
  const good = sign(ts);
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return "bad token signature";
  const age = Date.now() - ts;
  if (age < MIN_AGE_MS) return "submitted too fast";
  if (age > MAX_AGE_MS) return "token expired";
  return null;
}

const BOT_UA = /(curl|wget|python|httpclient|http-client|okhttp|java\/|go-http|libwww|scrapy|spider|crawler|\bbot\b|headless|phantom|postman|insomnia|axios|node-fetch|powershell)/i;
const LINKY = /(https?:\/\/|www\.|<[^>]*>|\[url|\[link|\.(ru|cn|xyz|top|click)\b)/i;
const FOREIGN = /[\u0400-\u04FF\u0600-\u06FF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/; // Cyrillic, Arabic, CJK, Korean

// In-memory rate limits. On serverless hosts each instance keeps its own memory, so this is a
// best-effort layer on top of the others.
const hits = new Map();
function tooMany(key, limit, windowMs) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < 3600000)) hits.delete(k);
  return list.length > limit;
}
const recent = new Map();
function duplicate(fingerprint) {
  const now = Date.now();
  for (const [k, t] of recent) if (now - t > 10 * 60 * 1000) recent.delete(k);
  if (recent.has(fingerprint)) return true;
  recent.set(fingerprint, now);
  return false;
}

/**
 * Returns { action: "ok" } | { action: "drop", reason } (silently pretend success)
 *         | { action: "reject", status, message } (show the visitor a message)
 */
export function screen({ body, form, headers, ip }) {
  // 1. honeypot
  if (body.hp_extra_info) return { action: "drop", reason: "honeypot" };
  // 2. token
  const t = checkToken(body.ft);
  if (t === "token expired") return { action: "reject", status: 400, message: "This page has been open a long time. Please refresh and try again." };
  if (t) return { action: "drop", reason: t };
  // 3. same-site
  const origin = headers.get("origin");
  const host = headers.get("x-forwarded-host") || headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host.replace(/^www\./, "") !== host.replace(/^www\./, "")) return { action: "drop", reason: `cross-site origin ${origin}` };
    } catch {
      return { action: "drop", reason: "bad origin" };
    }
  }
  // 4. user agent
  const ua = headers.get("user-agent") || "";
  if (!ua || ua.length < 20 || BOT_UA.test(ua)) return { action: "drop", reason: `bot user agent: ${ua.slice(0, 60)}` };
  // 5. content
  const text = [form.name, form.from, form.to, form.model, form.vehicle].join(" ");
  if (LINKY.test(text)) return { action: "drop", reason: "links or HTML in fields" };
  if (FOREIGN.test(text)) return { action: "drop", reason: "foreign-script text in fields" };
  if (/^(\d)\1{9}$/.test(form.mobile) || form.mobile === "9876543210" || form.mobile === "1234567890")
    return { action: "reject", status: 422, message: "Please enter your real mobile number so we can call you with the price." };
  // 6. rate limits & duplicates
  if (ip && tooMany(`ip:${ip}`, 6, 15 * 60 * 1000)) return { action: "reject", status: 429, message: "Too many requests from your connection. Please try again in a few minutes." };
  if (tooMany(`m:${form.mobile}`, 3, 60 * 60 * 1000)) return { action: "drop", reason: "same mobile more than 3 times in an hour" };
  if (duplicate(`${form.mobile}|${form.from}|${form.to}|${form.vehicle}`.toLowerCase())) return { action: "drop", reason: "duplicate within 10 minutes" };
  return { action: "ok" };
}
