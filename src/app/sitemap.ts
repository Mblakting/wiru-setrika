import type { MetadataRoute } from "next";
import { publicSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = publicSiteUrl();
  if (!siteUrl) return [];
  const base = siteUrl.origin.replace(/\/$/, "");
  return ["/", "/tracking", "/smart-care"].map((path) => ({ url: `${base}${path}` }));
}
