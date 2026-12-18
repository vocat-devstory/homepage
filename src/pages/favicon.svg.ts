import type { APIRoute } from 'astro';
import { faviconSvg } from '@core/brand/brand-images';

export const GET: APIRoute = () => new Response(faviconSvg(), { headers: { 'Content-Type': 'image/svg+xml' } });
