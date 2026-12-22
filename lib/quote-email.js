// Builds the lead email (simple plain text) for a quote request.
import { SITE } from "./site";

const fmtDate = (d) => {
  if (!d) return "";
  const x = new Date(d + "T00:00:00");
  return isNaN(x) ? d : x.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

export function buildQuoteEmail({ form, client = {}, device, geo, ip, origin }) {
  const base = origin || SITE.url;
  const abs = (u) => base + (u?.startsWith("/") ? u : "/" + (u || ""));
  const pages = (client.journey?.pages || []).slice().reverse(); // newest first
  const line = "----------------------------------------";

  const text = [
    `New "Car Transport Quote" request from ${SITE.name} (${base.replace(/^https?:\/\//, "")}):`,
    "",
    `Name: ${form.name}`,
    `Mobile: ${form.mobile}`,
    `Email: ${form.email}`,
    `Car Type: ${form.vehicle}`,
    `Car Model: ${form.model}`,
    `Shifting Date: ${fmtDate(form.date)}`,
    `Shifting From City: ${form.from}`,
    `Shifting To City: ${form.to}`,
    "",
    line,
    "CUSTOMER DEVICE & LOCATION INFORMATION",
    line,
    "",
    `IP Address: ${ip || ""}`,
    "",
    `Approximate City: ${geo?.city || ""}`,
    `State / Region: ${geo?.region || ""}`,
    `Country: ${geo?.country || ""}`,
    "",
    `Browser: ${device.browser.replace(/ [\d.]+$/, "")}`,
    `Operating System: ${device.os}`,
    `Device Type: ${device.type}`,
    line,
    "",
    "RECENT PAGES VISITED",
    line,
    "",
    pages.length ? pages.map((p) => abs(p.u)).join("\n") : "Not available",
    line,
  ].join("\n");

  const who = form.name || form.mobile;
  const subject = `${SITE.name} - New Car Transport Quote - ${who}`;
  return { subject, text };
}
