import type { APIRoute } from 'astro';
import { absoluteUrl, indexablePaths, localeAlternates } from '@core/seo/site';

/** 검색에 내보내는 페이지와, 페이지마다 같은 내용의 다른 언어 주소(hreflang) */
export const GET: APIRoute = () => {
  const alternates = localeAlternates()
    .map(({ hreflang, href }) => `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`)
    .join('');
  const urls = indexablePaths()
    .map((path) => `<url><loc>${absoluteUrl(path)}</loc>${alternates}</url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
