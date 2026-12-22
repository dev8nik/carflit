import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";
import "@fontsource/figtree/600.css";
import "@fontsource/figtree/700.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import PageTracker from "@/components/PageTracker";
import Analytics from "@/components/Analytics";
import { JsonLd } from "@/components/sections/seo";
import { orgLd, websiteLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "CarFlit | Car Shifting Services Across India", template: "%s | CarFlit" },
  description:
    "Door-to-door car transport between Indian cities: doorstep pickup, inspection at both ends, transit insurance and a fixed price. Get a free quote in a minute.",
  openGraph: { siteName: SITE.name, type: "website", locale: "en_IN", images: ["/brand/carflit-og.png"] },
  applicationName: SITE.name,
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: "#0B1F3A" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <JsonLd data={[orgLd(), websiteLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
        <QuoteModal />
        <PageTracker />
        <Analytics />
      </body>
    </html>
  );
}
