/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    const apiOrigin =
      process.env.API_ORIGIN ||
      (process.env.NODE_ENV === "production"
        ? "https://sportsync-academy-manager-api.onrender.com"
        : "http://localhost:5000");

    return [
      {
        source: "/api/:path*",
        destination: `${apiOrigin}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
