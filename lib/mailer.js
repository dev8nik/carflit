// Email sending for quote requests (server only).
import nodemailer from "nodemailer";

// Values pasted into hosting dashboards often carry quotes, spaces or line breaks. Clean them.
const env = (...names) => {
  for (const n of names) {
    const v = process.env[n];
    if (v && v.trim()) return v.trim().replace(/^["']|["']$/g, "").trim();
  }
  return "";
};

/** Reads the mail settings. Accepts a few common variable names so a small naming slip doesn't break email. */
export function mailConfig() {
  const user = env("SMTP_USER", "EMAIL_USER", "GMAIL_USER", "MAIL_USER");
  const pass = env("SMTP_PASS", "SMTP_PASSWORD", "EMAIL_PASS", "EMAIL_PASSWORD", "GMAIL_APP_PASSWORD", "MAIL_PASS").replace(/\s+/g, "");
  const host = env("SMTP_HOST", "EMAIL_HOST", "MAIL_HOST") || (/@(gmail|googlemail)\.com$/i.test(user) ? "smtp.gmail.com" : "");
  const port = Number(env("SMTP_PORT", "EMAIL_PORT", "MAIL_PORT")) || 465;
  const to = env("MAIL_TO", "EMAIL_TO", "CONTACT_EMAIL") || user;
  const from = env("MAIL_FROM", "EMAIL_FROM") || user;
  const missing = [!host && "SMTP_HOST", !user && "SMTP_USER", !pass && "SMTP_PASS"].filter(Boolean);
  return { host, port, user, pass, to, from, missing };
}

let cached;
function transport(cfg) {
  const key = `${cfg.host}|${cfg.port}|${cfg.user}|${cfg.pass}`;
  if (!cached || cached.key !== key) {
    cached = {
      key,
      tx: nodemailer.createTransport({
        host: cfg.host,
        port: cfg.port,
        secure: cfg.port === 465, // 465 = SSL; 587 = STARTTLS
        requireTLS: cfg.port === 587,
        auth: { user: cfg.user, pass: cfg.pass },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
      }),
    };
  }
  return cached.tx;
}

/** Sends a plain-text email. Throws a readable error if it can't. */
export async function sendMail({ subject, text, replyTo, fromName = "CarFlit" }) {
  const cfg = mailConfig();
  if (cfg.missing.length) throw new Error(`Email is not set up: missing ${cfg.missing.join(", ")}`);
  // Gmail and most providers reject a "from" address that isn't your own login, so we always send from it.
  const fromAddr = /@/.test(cfg.from) ? cfg.from.replace(/^.*<([^>]+)>.*$/, "$1") : cfg.user;
  const info = await transport(cfg).sendMail({
    from: { name: fromName, address: fromAddr },
    sender: cfg.user,
    to: cfg.to.split(/[,;]\s*/).filter(Boolean),
    replyTo: replyTo || undefined,
    subject,
    text,
  });
  if (info.rejected?.length) throw new Error(`Rejected by the mail server: ${info.rejected.join(", ")}`);
  return info;
}

/** For the setup check page: tries to log in without sending anything. */
export async function verifyMail() {
  const cfg = mailConfig();
  const report = {
    host: cfg.host || null,
    port: cfg.port,
    user: cfg.user ? cfg.user.replace(/^(.{2}).*(@.*)$/, "$1***$2") : null,
    passwordSet: Boolean(cfg.pass),
    passwordLength: cfg.pass.length,
    sendsTo: cfg.to ? cfg.to.replace(/(^|,\s*)(.{2})[^@,]*(@)/g, "$1$2***$3") : null,
    missing: cfg.missing,
  };
  if (cfg.missing.length) return { ok: false, ...report, error: `Missing: ${cfg.missing.join(", ")}` };
  try {
    await transport(cfg).verify();
    return { ok: true, ...report };
  } catch (e) {
    return { ok: false, ...report, error: e?.message || String(e) };
  }
}
