import type { APIRoute } from 'astro';
import { absoluteUrl, sitePaths } from '@core/seo/site';

// 검색에서 뺄 페이지는 막지 않고 noindex 메타로 뺍니다. 막으면 noindex를 읽지 못합니다.
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl(sitePaths.sitemap)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
