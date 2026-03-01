/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sunnahlifestyle.brittosoft.site",
        // port: "8000",
        pathname: "/storage/**",
      },
    ],
  },
};

export default nextConfig;