import nextra from 'nextra';

const withNextra = nextra({ search: { codeblocks: false }, unstable_shouldAddLocaleToLinks: true });
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

export default withNextra({
  output: 'export',
  basePath,
  i18n: { locales: ['zh-CN', 'zh-TW', 'en', 'ja', 'ko'], defaultLocale: 'zh-CN' },
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  devIndicators: false
});
