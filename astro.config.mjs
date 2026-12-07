// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 배포 주소가 정해지면 SITE 환경변수나 아래 기본값을 바꾸세요.
export default defineConfig({
  site: process.env.SITE || 'https://dxd.yonsei.ac.kr',
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
