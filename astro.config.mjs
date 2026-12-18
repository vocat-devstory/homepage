// @ts-check
import { defineConfig } from 'astro/config';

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

export default defineConfig({
  integrations: [devOnlyDesignSystem],
});
