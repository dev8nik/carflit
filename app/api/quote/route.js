import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";
import { getIp, getGeo, parseDevice } from "@/lib/visitor";
import { buildQuoteEmail } from "@/lib/quote-email";
import { sendMail, verifyMail } from "@/lib/mailer";
import { screen } from "@/lib/antispam";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const clip = (v, n = 200) => String(v ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, n);

// Receives quote requests from every form on the site and emails them to you.
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const ref = "CF-" + Date.now().toString(36).toUpperCase().slice(-6);

  const form = {
    vehicle: clip(body.vehicle, 60),
    from: clip(body.from, 80),
    to: clip(body.to, 80),
    mobile: String(body.mobile || "").replace(/\D/g, "").slice(-10),
    name: clip(body.name, 80),
    email: clip(body.email, 120),
    model: clip(body.model, 80),
    date: /^\d{4}-\d{2}-\d{2}$/.test(body.date || "") ? body.date : "",
    source: clip(body.source, 60),
  };
  if (!/^[6-9]\d{9}$/.test(form.mobile)) return NextResponse.json({ error: "Please enter a valid mobile number." }, { status: 422 });
  if (!form.vehicle || !form.from || !form.to) return NextResponse.json({ error: "Please fill in the car type and both cities." }, { status: 422 });
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) form.email = "";

  // Invisible spam & bot protection (see lib/antispam.js). Bots get a fake "success" so they don't retry.
  const verdict = screen({ body, form, headers: req.headers, ip: getIp(req.headers) });
  if (verdict.action === "drop") {
    console.warn("[quote] blocked as spam:", verdict.reason, ref);
    return NextResponse.json({ ok: true, ref });
  }
  if (verdict.action === "reject") return NextResponse.json({ error: verdict.message }, { status: verdict.status });

  // What the browser told us (journey, screen …). Treated as untrusted display text.
  const c = body.client && typeof body.client === "object" ? body.client : {};
  const j = c.journey && typeof c.journey === "object" ? c.journey : null;
  const client = {
    page: clip(c.page, 300),
    screen: clip(c.screen, 20),
    viewport: clip(c.viewport, 20),
    language: clip(c.language, 20),
    timezone: clip(c.timezone, 50),
    touch: typeof c.touch === "boolean" ? c.touch : undefined,
    connection: clip(c.connection, 10),
    journey: j && {
      firstSeen: Number(j.firstSeen) || 0,
      sessions: Number(j.sessions) || 0,
      referrer: clip(j.referrer, 300),
      lastReferrer: clip(j.lastReferrer, 300),
      landing: clip(j.landing, 300),
      utm: Object.fromEntries(Object.entries(j.utm || {}).slice(0, 8).map(([k, v]) => [clip(k, 20), clip(v, 120)])),
      lastUtm: Object.fromEntries(Object.entries(j.lastUtm || {}).slice(0, 8).map(([k, v]) => [clip(k, 20), clip(v, 120)])),
      pages: (Array.isArray(j.pages) ? j.pages : [])
        .slice(-25)
        .filter((p) => p && typeof p.u === "string" && p.u.startsWith("/")) // only pages on this site
        .map((p) => ({ u: clip(p.u, 300), ti: clip(p.ti, 120), t: Number(p.t) || 0 })),
    },
  };
  const hints = c.hints && typeof c.hints === "object" ? { mobile: c.hints.mobile === true, platform: clip(c.hints.platform, 30), platformVersion: clip(c.hints.platformVersion, 20), model: clip(c.hints.model, 60) } : null;

  const headers = req.headers;
  const ua = clip(headers.get("user-agent"), 400);
  const ip = getIp(headers);
  const geo = await getGeo(ip, headers);
  const device = parseDevice(ua, hints);
  const host = headers.get("x-forwarded-host") || headers.get("host");
  const proto = headers.get("x-forwarded-proto") || (host?.startsWith("localhost") ? "http" : "https");
  const origin = host ? `${proto}://${host}` : SITE.url;

  const mail = buildQuoteEmail({ ref, form, client, device, geo, ip, origin, ua });
  try {
    const info = await sendMail({ subject: mail.subject, text: mail.text, replyTo: form.email, fromName: SITE.name });
    console.log("[quote] email sent", ref, info.messageId);
  } catch (err) {
    console.error("[quote] EMAIL FAILED", ref, err?.message || err);
    console.log(mail.text); // keep the lead in the server logs so it isn't lost
    return NextResponse.json({ error: "Sorry, we couldn’t send your request just now. Please try again in a few minutes." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, ref });
}

// Setup check: open /api/quote?check=YOUR_MAIL_CHECK_KEY in the browser.
// It logs in to your mail server (without sending) and shows what's wrong, if anything.
// Set MAIL_CHECK_KEY in your environment variables to turn it on.
export async function GET(req) {
  const key = process.env.MAIL_CHECK_KEY?.trim();
  const given = new URL(req.url).searchParams.get("check");
  if (!key || given !== key) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const result = await verifyMail();
  if (new URL(req.url).searchParams.get("send") === "1" && result.ok) {
    try {
      await sendMail({ subject: `${SITE.name}: test email`, text: "This is a test from your website. If you can read this, quote emails will arrive.", fromName: SITE.name });
      result.testEmail = "sent";
    } catch (e) {
      result.ok = false;
      result.testEmail = "failed";
      result.error = e?.message || String(e);
    }
  }
  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}
