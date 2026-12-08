export const LOCALES = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko'];
export const LANGUAGES = [
  { locale: 'zh-CN', name: '简体中文', short: '简中' },
  { locale: 'zh-TW', name: '繁體中文', short: '繁中' },
  { locale: 'en', name: 'English', short: 'EN' },
  { locale: 'ja', name: '日本語', short: '日本語' },
  { locale: 'ko', name: '한국어', short: '한국어' }
];
export const localeFromPath = path => LOCALES.includes(path?.split('/')[1]) ? path.split('/')[1] : 'zh-CN';
export function localHref(href, lang) {
  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//') || LOCALES.includes(href.split('/')[1]) || /^\/(?:api|_next|fonts|book-images)\//.test(href) || /\.[a-z0-9]+(?:#.*)?$/i.test(href)) return href;
  return `/${lang}${href}`;
}
