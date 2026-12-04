import type { MetadataRoute } from "next";
import { isProduction, siteUrl } from "./lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // Crawlers need access to read the noindex directive on previews.
    rules: { userAgent: "*", allow: "/" },
    ...(isProduction ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
