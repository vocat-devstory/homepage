import type { APIRoute, GetStaticPaths } from 'astro';
import { renderAppIcon } from '@core/brand/brand-images';
import { type AppIconSize, appIconSizes } from '@core/brand/brand-image-sizes';

export const getStaticPaths = (() => appIconSizes.map((size) => ({ params: { size: String(size) }, props: { size } }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ size: AppIconSize }> = async ({ props }) =>
  new Response(await renderAppIcon(props.size), { headers: { 'Content-Type': 'image/png' } });
