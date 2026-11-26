// The live domain, from NEXT_PUBLIC_SITE_URL (set it when deploying). Used for metadata, sitemap and robots.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
