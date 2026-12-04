import type { MetadataRoute } from "next";
import { isProduction, siteUrl } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return isProduction ? [{ url: `${siteUrl}/` }] : [];
}
