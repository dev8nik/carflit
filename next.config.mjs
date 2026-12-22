/** @type {import('next').NextConfig} */
const security = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  trailingSlash: false,
  async headers() {
    return [
      { source: "/:path*", headers: security },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
      { source: "/brand/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    ];
  },
  async redirects() {
    return [
      // One preferred address: every www.carflit.com URL → https://carflit.com (same path).
      { source: "/:path*", has: [{ type: "host", value: "www.carflit.com" }], destination: "https://carflit.com/:path*", permanent: true },
      // Old bike page now points to car transport.
      { source: "/bike-transport", destination: "/car-transport", permanent: true },
      // Common alternative spellings of route URLs → the canonical route page.
      { source: "/car-transport/:from(.*)-to-bangalore", destination: "/car-transport/:from-to-bengaluru", permanent: true },
      { source: "/car-transport/bangalore-to-:to(.*)", destination: "/car-transport/bengaluru-to-:to", permanent: true },
      { source: "/car-transport/:from(.*)-to-cochin", destination: "/car-transport/:from-to-kochi", permanent: true },
      { source: "/car-transport/cochin-to-:to(.*)", destination: "/car-transport/kochi-to-:to", permanent: true },
    ];
  },
};
export default nextConfig;
