import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images as-is from public/ (Vercel's Image Optimization quota on this account is used up:
  // /_next/image returned 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED, so the logo broke).
  // Photos are already web-sized JPGs (~250 KB). Remove this line if the plan gets optimization quota.
  images: { unoptimized: true },
  // Courses are not launched yet: old course detail links go to the Courses page.
  // Restore app/courses/[slug] from notes/archive/pre-coming-soon/ when they launch, and remove this.
  async redirects() {
    return [{ source: "/courses/:slug", destination: "/courses", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
