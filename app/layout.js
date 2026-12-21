import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/800.css";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";
import "@fontsource/figtree/600.css";
import "@fontsource/figtree/700.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import PageTracker from "@/components/PageTracker";
import { SITE } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Car Shifting Services Across India | Cloud Movers", template: "%s | Cloud Movers" },
  description:
    "Door-to-door car transport between Indian cities: doorstep pickup, inspection at both ends, transit insurance and a fixed price. Get a free quote in a minute.",
  openGraph: { siteName: SITE.name, type: "website", locale: "en_IN" },
};

export const viewport = { themeColor: "#1e8e3e" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <QuoteModal />
        <PageTracker />
      </body>
    </html>
  );
}
