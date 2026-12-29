import type { NextConfig } from "next";

// app.najmulmyself.com serves the static app pages in public/apps/.
const appHost = [{ type: "host" as const, value: "app.najmulmyself.com" }];

const nextConfig: NextConfig = {
  images: {
    // Adds 384 and 480 to Next's defaults, so the About photo (380px wide on
    // desktop) isn't served at 640px.
    deviceSizes: [384, 480, 640, 750, 828, 1080, 1200, 1920],
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: appHost, destination: "/apps/index.html" },
        { source: "/:app([a-z0-9-]+)", has: appHost, destination: "/apps/:app/index.html" },
        { source: "/:app([a-z0-9-]+)/:page([a-z0-9-]+)", has: appHost, destination: "/apps/:app/:page.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
