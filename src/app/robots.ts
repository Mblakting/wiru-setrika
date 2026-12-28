import type { MetadataRoute } from "next";
import { publicSiteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = publicSiteUrl();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/mitra", "/api/"] }],
    ...(siteUrl ? { sitemap: `${siteUrl.origin}/sitemap.xml` } : {}),
  };
}
