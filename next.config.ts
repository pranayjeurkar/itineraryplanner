import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  async redirects() {
    return [
      // GitHub Pages keeps the /itineraryplanner/ prefix; local dev does not.
      // Redirects are ignored when building with `output: "export"`, so these
      // only affect dev/start, never the deployed site.
      {
        source: "/itineraryplanner/:path*",
        destination: "/:path*",
        permanent: false,
      },
      // In dev, /munich/ gets a 308 to /munich which 404s (public/ folder
      // URLs need the explicit file). Map each city folder to its index.html.
      // Add a line for every new city page.
      { source: "/munich", destination: "/munich/index.html", permanent: false },
      { source: "/salzburg", destination: "/salzburg/index.html", permanent: false },
      { source: "/prague", destination: "/prague/index.html", permanent: false },
      { source: "/vienna", destination: "/vienna/index.html", permanent: false },
      { source: "/budapest", destination: "/budapest/index.html", permanent: false },
    ];
  },
  /* config options here */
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
