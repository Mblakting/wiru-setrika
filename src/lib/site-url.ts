/** Parse only valid HTTP(S) site URLs; an invalid deployment env must not break a build. */
export function safeSiteUrl(raw?: string): URL | undefined {
  if (!raw?.trim()) return undefined;
  try {
    const url = new URL(raw.trim());
    if ((url.protocol !== "https:" && url.protocol !== "http:") || url.username || url.password) return undefined;
    return url;
  } catch {
    return undefined;
  }
}

export function publicSiteUrl(): URL | undefined {
  const configured = safeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  if (configured) return configured;
  const deployment = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (deployment) {
    const deployed = safeSiteUrl(`https://${deployment}`);
    if (deployed) return deployed;
  }
  // Confirmed production URL; keeps social metadata and sitemap out of localhost builds.
  return new URL("https://wiru-setrika.vercel.app");
}
