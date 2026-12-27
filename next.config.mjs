const isGithubPages = process.env.GITHUB_ACTIONS === "true";
const basePath = isGithubPages ? "/AI-Portfolio" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Keep static export strictly for GitHub Pages CI; Vercel runs full Next.js server + API routes!
  ...(isGithubPages ? { output: "export" } : {}),
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
