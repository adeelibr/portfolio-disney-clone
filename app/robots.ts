import type { MetadataRoute } from "next";

// Search and genre pages can be generated for any term, and each one calls
// TMDB. Keep crawlers on the home page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/search/", "/genre/"],
    },
  };
}
