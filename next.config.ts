import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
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
