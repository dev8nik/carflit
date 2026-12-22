# CarFlit: car shifting website (Next.js)

## Run it
```bash
npm install
cp .env.example .env.local   # then fill in your email settings (see below)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```
Deploys as-is to Vercel, Netlify or any Node host.

## Pages
Home, About Us, Services, Car Transport, Our Process, Pricing, FAQs, Contact, Cities,
plus 15 city pages at /cities/[slug]. The old /bike-transport address redirects to /car-transport.

## Where to edit
- `lib/site.js`: name, domain, menu, YouTube video ID, social links, indicative prices, car types
- `lib/content.js`: shared copy (home services, why-choose points, steps, FAQs …) and **REVIEWS**
- `lib/cities.js`: city content, localities, routes (add a city here to get a new page)
- `components/sections/index.jsx`: all reusable sections
- `components/sections/infographics.jsx` + `lib/infographics.js`: infographic sections (stats, bar charts, journey flow, car inspection, protection layers, India route map, price factors, prep countdown, do's & don'ts, glossary, use cases, open vs enclosed)
- `components/Art.jsx`: the SVG illustrations (truck, cars, house, India map, logo)
- `app/globals.css`: colours, fonts, layout

### Things to fill in
- **Reviews**: the "Happy Customers" section stays hidden until you add real reviews to `REVIEWS` in `lib/content.js`.
- **Social links**: add your YouTube / Instagram / Facebook URLs in `lib/site.js`. Only the ones you add are shown.
- **Video**: add a YouTube video ID in `lib/site.js` and the hero button becomes "Watch Video".

## Quote emails
Every form posts to `app/api/quote/route.js`, which emails the lead to you using SMTP.
Set these environment variables (in `.env.local`, or in your host's settings, e.g. Vercel → Project → Settings → Environment Variables):

| Variable | Example |
|---|---|
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `yourname@gmail.com` |
| `SMTP_PASS` | a Gmail **App Password** (Google Account → Security → 2-Step Verification → App passwords) |
| `MAIL_TO` | the inbox where leads should go |
| `NEXT_PUBLIC_SITE_URL` | `https://www.carflit.in` (your live address) |
| `MAIL_CHECK_KEY` | any secret word; turns on the email setup check below |

Each email is plain text with: name, mobile, email, car type & model, shifting date, from/to city,
then the customer's IP address, approximate city / state / country, browser, operating system and device type,
and finally the list of recent pages of your site they visited (newest first).

Location comes from your host's geo headers on Vercel, Netlify or Cloudflare. On other hosts it uses the free
ipwho.is lookup. IP location is approximate (often the nearest big city).

The page history is kept in the visitor's own browser and only sent with a quote request. The form tells customers
this in one line. Mention it in your privacy policy as well.

If SMTP isn't set up, leads are printed to the server log instead, so nothing is lost while you test.

### If quote emails don't arrive
1. After adding or changing environment variables, **redeploy**. Running sites don't pick up new values.
2. On Vercel, make sure each variable is ticked for **Production**.
3. Open `https://your-site/api/quote?check=YOUR_MAIL_CHECK_KEY`. It logs in to your mail server and shows the exact problem.
   Add `&send=1` to also send a test email.
4. Gmail needs an **App Password** (16 letters), not your normal password. Check the Spam folder too.
5. Your host's function logs show `[quote] email sent` or `[quote] EMAIL FAILED` with the reason for every request.

## Brand
Logo files (SVG + HD PNG) are in `public/brand/`: primary lockup, white version for dark backgrounds,
app icon (navy and orange), stacked one-colour and wordmark only. Favicons are `app/favicon.ico`, `app/icon.svg`
and `app/apple-icon.png`. Colours: Route Navy #0B1F3A, Flit Orange #F2611D, Highway Mist #EEF1F6. Font: Space Grotesk.

## SEO structure (silo)
```
Home
├── /car-transport                 pillar: car transport service
│   └── /car-transport/{from}-to-{to}    210 route pages (e.g. /car-transport/pune-to-bengaluru)
├── /car-transport-routes          hub listing every route, grouped by city
├── /cities                        hub
│   └── /cities/{city}             15 city pages → link to all 14 routes from and to that city
├── /services · /pricing · /our-process · /about-us · /contact-us · /faqs
├── /car-transport-cost-calculator cost + distance calculator (drive vs transport)
└── /car-shifting-guide            before / during / after checklist, documents, RTO, BH series
```
- Route data: `lib/routes.js` (distances, transit days, price estimates). Route copy: `lib/route-content.js`.
- Calculator prices come from `CALC` in `lib/site.js`. **They're placeholders: put in your real rate card.**
- Guide & long-form copy: `lib/guide.js`. FAQs: `lib/content.js`, `lib/guide.js`, page files.
- Every page has a unique title, description, canonical URL, Open Graph image (`public/brand/carflit-og.png`),
  breadcrumb + Organization + WebSite schema; FAQ, Service, HowTo schema where relevant.
- `/sitemap.xml` is an index of two sitemaps: `/sitemap-pages.xml` (all web pages) and `/sitemap-posts.xml` (blog posts). Both update automatically. Submit `/sitemap.xml` in Search Console.

### After deploying
1. Add your domain in **Google Search Console**, verify with `GOOGLE_SITE_VERIFICATION`, submit `/sitemap.xml`.
2. Add `NEXT_PUBLIC_GA_ID` for Google Analytics. Quote submissions send a `generate_lead` event; mark it as a key event.
3. In your host, redirect the non-www domain to `https://www.` (or the other way round) and HTTP → HTTPS.
4. Test a few pages in Google's Rich Results Test and PageSpeed Insights.

## Blog
Posts are Markdown files in `content/blog/`. To publish a new one:
1. Copy an existing `.md` file and rename it, e.g. `content/blog/how-to-pack-your-car.md`. The file name becomes the URL: `/blog/how-to-pack-your-car`.
2. Edit the front matter at the top (`title`, `description`, `date`, `author`, `category`, `tags`, `cover`, `coverAlt`, `related` route slugs).
3. Write the article below it in Markdown. `##` headings appear in the "In this article" box automatically; tables are supported.
4. Put the cover image (1200×630) in `public/blog/` and point `cover` to it.
5. Redeploy. The post is added to `/blog`, the home page, and `sitemap.xml` automatically.

## Cities & routes
- Cities live in `lib/cities.js`. The newer cities have `tier: "regional"`: they get route pages to the main hubs and to each other,
  not to every city (rule in `lib/routes.js`). Pairs under 60 km (e.g. Bhubaneswar–Cuttack) get no route page.
- Hand-written road guides for the busiest corridors are in `lib/corridors.js`. Add more corridors there.
- Rate card: `RATE_CARD`, `PRICE_BANDS` and `CALC` in `lib/site.js`.
- Odisha hub page: `/car-transport-odisha`.

## Spam & bot protection (no captcha, no OTP)
`lib/antispam.js` checks every quote request invisibly:
honeypot field · signed form token (must be fetched by the page and be at least 3 s old) · same-site origin check ·
bot user-agent block (curl, python, scrapers, headless browsers) · links/HTML/foreign-script spam in fields ·
fake mobile numbers · rate limits per IP and per mobile · duplicate submissions within 10 minutes.
Blocked bots receive a normal "success" reply so they don't retry; your host's logs show `[quote] blocked as spam: <reason>`.
