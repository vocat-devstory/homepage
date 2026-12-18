// @ts-check
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

/** 빌드한 CSS·JS·이미지·폰트가 들어가는 폴더입니다. 기본값 `_astro` 대신 씁니다. */
const ASSETS_DIR = 'assets';

/** Astro가 컴포넌트 스타일 범위를 표시하는 속성 이름 앞부분과, 빌드 결과에서 바꿔 쓸 이름입니다. */
const SCOPE_ATTRIBUTE = { from: 'data-astro-cid-', to: 'data-s-' };

/** 범위 속성 이름을 바꿔 써야 하는 빌드 파일 확장자입니다. */
const SCOPE_REWRITE_EXTENSIONS = new Set(['.html', '.css', '.js']);

/** 디자인 시스템 미리보기는 개발 서버(make design)에서만 열고, 빌드 결과에는 넣지 않습니다. */
const devOnlyDesignSystem = {
  name: 'dev-only-design-system',
  hooks: {
    /** @param {import('astro').HookParameters<'astro:config:setup'>} params */
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return;
      injectRoute({
        pattern: '/design-system',
        entrypoint: './src/features/design-system-preview/presentation/DesignSystemPreviewView.astro',
      });
    },
  },
};

/** 빌드 결과의 `data-astro-cid-*` 속성을 HTML과 CSS 양쪽에서 같은 짧은 이름으로 바꿉니다. 컴파일러에는 이 이름을 바꾸는 설정이 없습니다. */
const renameScopeAttribute = {
  name: 'rename-scope-attribute',
  hooks: {
    /** @param {import('astro').HookParameters<'astro:build:done'>} params */
    'astro:build:done': async ({ dir }) => {
      const outDir = fileURLToPath(dir);
      const entries = await readdir(outDir, { recursive: true, withFileTypes: true });
      await Promise.all(
        entries
          .filter((entry) => entry.isFile() && SCOPE_REWRITE_EXTENSIONS.has(extname(entry.name)))
          .map(async (entry) => {
            const path = join(entry.parentPath, entry.name);
            const text = await readFile(path, 'utf8');
            if (!text.includes(SCOPE_ATTRIBUTE.from)) return;
            await writeFile(path, text.replaceAll(SCOPE_ATTRIBUTE.from, SCOPE_ATTRIBUTE.to));
          }),
      );
    },
  },
};

/**
 * 컴포넌트 스크립트 파일 이름을 `ScrollTopButton.astro_astro_type_script_index_0_lang.[hash].js`에서
 * `scroll-top-button.[hash].js`로 줄입니다.
 * @param {{ name: string }} chunk
 */
const scriptFileName = ({ name }) => {
  const base = name.split('.')[0].replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  return `${ASSETS_DIR}/${base}.[hash].js`;
};

export default defineConfig({
  build: { assets: ASSETS_DIR },
  integrations: [devOnlyDesignSystem, renameScopeAttribute],
  vite: {
    environments: {
      client: {
        build: {
          rolldownOptions: {
            output: { entryFileNames: scriptFileName, chunkFileNames: scriptFileName },
          },
        },
      },
    },
  },
});
