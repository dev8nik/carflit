// Server-side helpers: visitor IP, approximate location and device from a request.

/** Best guess at the visitor's public IP address. */
export function getIp(headers) {
  const xff = headers.get("x-forwarded-for");
  const ip =
    headers.get("cf-connecting-ip") ||
    headers.get("x-real-ip") ||
    headers.get("x-vercel-forwarded-for")?.split(",")[0] ||
    xff?.split(",")[0] ||
    "";
  return ip.trim().replace(/^::ffff:/, "");
}

function isPrivate(ip) {
  return (
    !ip ||
    ip === "::1" ||
    /^(127\.|10\.|192\.168\.|169\.254\.)/.test(ip) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(ip) ||
    /^f[cd]/i.test(ip) ||
    /^fe80/i.test(ip)
  );
}

const dec = (v) => {
  if (!v) return "";
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
};

/**
 * Approximate location. Uses the hosting platform's geo headers when present
 * (Vercel, Cloudflare, Netlify), otherwise a free IP lookup (ipwho.is).
 * IP location is approximate: usually the right city or the nearest big one.
 */
export async function getGeo(ip, headers) {
  // Vercel
  if (headers.get("x-vercel-ip-country")) {
    return {
      city: dec(headers.get("x-vercel-ip-city")),
      region: dec(headers.get("x-vercel-ip-country-region")),
      country: headers.get("x-vercel-ip-country"),
      postal: headers.get("x-vercel-ip-postal-code") || "",
      timezone: headers.get("x-vercel-ip-timezone") || "",
      lat: headers.get("x-vercel-ip-latitude") || "",
      lon: headers.get("x-vercel-ip-longitude") || "",
      source: "Vercel",
    };
  }
  // Netlify
  const nf = headers.get("x-nf-geo");
  if (nf) {
    try {
      const g = JSON.parse(Buffer.from(nf, "base64").toString("utf8"));
      return {
        city: g.city || "",
        region: g.subdivision?.name || "",
        country: g.country?.name || g.country?.code || "",
        postal: g.postal_code || "",
        timezone: g.timezone || "",
        lat: g.latitude ?? "",
        lon: g.longitude ?? "",
        source: "Netlify",
      };
    } catch {
      /* fall through */
    }
  }
  // Cloudflare (city/region need "Add visitor location headers" turned on)
  if (headers.get("cf-ipcountry") && headers.get("cf-ipcity")) {
    return {
      city: headers.get("cf-ipcity") || "",
      region: headers.get("cf-region") || "",
      country: headers.get("cf-ipcountry") || "",
      postal: headers.get("cf-postal-code") || "",
      timezone: headers.get("cf-timezone") || "",
      lat: headers.get("cf-iplatitude") || "",
      lon: headers.get("cf-iplongitude") || "",
      source: "Cloudflare",
    };
  }
  if (isPrivate(ip)) return null;
  try {
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}?fields=success,city,region,country,postal,latitude,longitude,timezone,connection`, {
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    });
    const g = await res.json();
    if (!g.success) return null;
    return {
      city: g.city || "",
      region: g.region || "",
      country: g.country || "",
      postal: g.postal || "",
      timezone: g.timezone?.id || "",
      lat: g.latitude ?? "",
      lon: g.longitude ?? "",
      isp: g.connection?.isp || g.connection?.org || "",
      source: "ipwho.is",
    };
  } catch {
    return null;
  }
}

/** Browser, OS and device type from the User-Agent string, improved with client hints when sent. */
export function parseDevice(ua = "", hints = null) {
  const m = (re) => ua.match(re);
  let browser = "Unknown";
  let v;
  if ((v = m(/EdgA?\/([\d.]+)/))) browser = `Edge ${v[1]}`;
  else if ((v = m(/OPR\/([\d.]+)/)) || (v = m(/Opera\/([\d.]+)/))) browser = `Opera ${v[1]}`;
  else if ((v = m(/SamsungBrowser\/([\d.]+)/))) browser = `Samsung Internet ${v[1]}`;
  else if ((v = m(/UCBrowser\/([\d.]+)/))) browser = `UC Browser ${v[1]}`;
  else if ((v = m(/FxiOS\/([\d.]+)/)) || (v = m(/Firefox\/([\d.]+)/))) browser = `Firefox ${v[1]}`;
  else if ((v = m(/CriOS\/([\d.]+)/))) browser = `Chrome ${v[1]}`;
  else if (/FBAN|FBAV/.test(ua)) browser = "Facebook in-app browser";
  else if (/Instagram/.test(ua)) browser = "Instagram in-app browser";
  else if ((v = m(/Chrome\/([\d.]+)/))) browser = `Chrome ${v[1]}`;
  else if ((v = m(/Version\/([\d.]+).*Safari/))) browser = `Safari ${v[1]}`;
  browser = browser.replace(/^(\D+ \d+)(\.[\d.]+)?$/, "$1"); // keep the major version only

  let os = "Unknown";
  if ((v = m(/Windows NT ([\d.]+)/))) os = { "10.0": "Windows 10/11", "6.3": "Windows 8.1", "6.2": "Windows 8", "6.1": "Windows 7" }[v[1]] || `Windows NT ${v[1]}`;
  else if ((v = m(/Android ([\d.]+)/))) os = `Android ${v[1]}`;
  else if ((v = m(/(?:iPhone|iPad|iPod).*? OS ([\d_]+)/))) os = `iOS ${v[1].replace(/_/g, ".")}`;
  else if ((v = m(/Mac OS X ([\d_.]+)/))) os = v[1] === "10_15_7" ? "macOS" : `macOS ${v[1].replace(/_/g, ".")}`; // browsers freeze this at 10.15.7
  else if (/CrOS/.test(ua)) os = "ChromeOS";
  else if (/Linux/.test(ua)) os = "Linux";

  let type = "Desktop";
  if (/iPad|Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua))) type = "Tablet";
  else if (/Mobi|iPhone|iPod|Android/.test(ua)) type = "Mobile";

  let model = "";
  if ((v = m(/Android [\d.]+; (?:[a-z]{2}[-_][a-z]{2}; )?([^;)]+?)(?: Build|\))/i)) && v[1] !== "K") model = v[1].trim();
  else if (/iPhone/.test(ua)) model = "iPhone";
  else if (/iPad/.test(ua)) model = "iPad";

  // Client hints (Chromium) are more precise than the frozen UA string.
  if (hints) {
    if (hints.model) model = hints.model;
    if (hints.platform === "Windows" && hints.platformVersion) {
      os = parseInt(hints.platformVersion, 10) >= 13 ? "Windows 11" : "Windows 10";
    } else if (hints.platform === "Android" && hints.platformVersion) {
      os = `Android ${hints.platformVersion}`;
    } else if (hints.platform === "macOS" && hints.platformVersion) {
      os = `macOS ${String(hints.platformVersion).replace(/_/g, ".")}`;
    }
    if (hints.mobile === true && type === "Desktop") type = "Mobile";
  }
  return { browser, os, type, model };
}
