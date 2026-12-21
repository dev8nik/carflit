/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Old bike page now points to car transport.
  async redirects() {
    return [{ source: "/bike-transport", destination: "/car-transport", permanent: true }];
  },
};
export default nextConfig;
