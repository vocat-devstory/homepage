import type { APIRoute } from 'astro';
import { APP_NAME } from '@core/brand/brand';
import { AppIconSize } from '@core/brand/brand-image-sizes';
import { ColorRole, colorScheme, ThemeMode } from '@core/design-system/tokens/theme';
import { appIconPath, ROOT_PATH } from '@core/seo/site';

const MANIFEST_ICON_SIZES = [AppIconSize.Manifest, AppIconSize.ManifestLarge];
const background = colorScheme[ThemeMode.Light][ColorRole.Primary];

export const GET: APIRoute = () =>
  Response.json(
    {
      name: APP_NAME,
      short_name: APP_NAME,
      start_url: ROOT_PATH,
      display: 'standalone',
      background_color: background,
      theme_color: background,
      icons: MANIFEST_ICON_SIZES.map((size) => ({ src: appIconPath(size), sizes: `${size}x${size}`, type: 'image/png' })),
    },
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
