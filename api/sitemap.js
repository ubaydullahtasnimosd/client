const STATIC_ROUTES = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/books", changefreq: "weekly", priority: "0.9" },
  { path: "/articles", changefreq: "weekly", priority: "0.9" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/islam/quran-life-lessons", changefreq: "weekly", priority: "0.8" },
  { path: "/islam/hadith-life-lessons", changefreq: "weekly", priority: "0.8" },
  { path: "/islam/life-lessons", changefreq: "weekly", priority: "0.8" },
  { path: "/miscellaneous/video", changefreq: "weekly", priority: "0.7" },
  { path: "/miscellaneous/culture", changefreq: "weekly", priority: "0.7" },
  { path: "/miscellaneous/travel", changefreq: "weekly", priority: "0.7" },
  { path: "/miscellaneous/history", changefreq: "weekly", priority: "0.7" },
  { path: "/miscellaneous/politics", changefreq: "weekly", priority: "0.7" },
  { path: "/miscellaneous/worldview", changefreq: "weekly", priority: "0.7" },
  { path: "/reviews", changefreq: "weekly", priority: "0.7" },
  { path: "/readers-love", changefreq: "weekly", priority: "0.7" },
];

const escapeXml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

const fetchList = async (url) => {
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : data?.results || [];
  } catch {
    return [];
  }
};

export default async function handler(request, response) {
  const protocol = request.headers["x-forwarded-proto"] || "https";
  const host = request.headers["x-forwarded-host"] || request.headers.host || "localhost";
  const origin = `${protocol}://${host}`;
  const apiBaseUrl =
    globalThis.process?.env?.VITE_API_BASE_URL ||
    globalThis.process?.env?.API_BASE_URL;

  const urls = STATIC_ROUTES.map((route) => ({
    loc: `${origin}${route.path}`,
    changefreq: route.changefreq,
    priority: route.priority,
  }));

  if (apiBaseUrl) {
    const [books, articles] = await Promise.all([
      fetchList(`${apiBaseUrl}/book/`),
      fetchList(`${apiBaseUrl}/articles_essays/`),
    ]);

    for (const book of books) {
      if (book?.id) {
        urls.push({
          loc: `${origin}/books/${encodeURIComponent(book.id)}`,
          changefreq: "monthly",
          priority: "0.8",
        });
      }
    }

    for (const article of articles) {
      if (article?.id) {
        urls.push({
          loc: `${origin}/articles/${encodeURIComponent(article.id)}`,
          changefreq: "monthly",
          priority: "0.8",
        });
      }
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  response.setHeader("Content-Type", "application/xml; charset=utf-8");
  response.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  response.status(200).send(xml);
}
