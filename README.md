# Cloud Movers: car transport website (Next.js)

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
- `lib/site.js`: name, phone, email, domain, menu, YouTube video ID, social links, indicative prices, car types
- `lib/content.js`: shared copy (home services, why-choose points, steps, FAQs …) and **REVIEWS**
- `lib/cities.js`: city content, localities, routes (add a city here to get a new page)
- `components/sections/index.jsx`: all reusable sections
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
| `MAIL_TO` | `info@cloudmovers.in` (where leads go) |

Each email is plain text with: name, mobile, email, car type & model, shifting date, from/to city,
then the customer's IP address, approximate city / state / country, browser, operating system and device type,
and finally the list of recent pages of your site they visited (newest first).

Location comes from your host's geo headers on Vercel, Netlify or Cloudflare. On other hosts it uses the free
ipwho.is lookup. IP location is approximate (often the nearest big city).

The page history is kept in the visitor's own browser and only sent with a quote request. The form tells customers
this in one line. Mention it in your privacy policy as well.

If SMTP isn't set up, leads are printed to the server log instead, so nothing is lost while you test.
