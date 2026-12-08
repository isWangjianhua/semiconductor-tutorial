'use client';
import { usePathname } from 'next/navigation';
import { LANGUAGES, localeFromPath } from '../lib/locales';
import { BASE_PATH, withBasePath } from '../lib/site-path.mjs';
export function LanguageSwitch() {
  const pathname = usePathname(), lang = localeFromPath(pathname);
  return <label className="course-language-switch"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z" /></svg><select aria-label="Language / 语言" value={lang} onChange={event => {
    const target = event.target.value;
    document.cookie = `NEXT_LOCALE=${target}; path=${BASE_PATH || ''}/; max-age=31536000; SameSite=Lax`;
    const suffix = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), '') || '/';
    location.href = withBasePath(`/${target}${suffix}${location.hash.startsWith('#cmp-') ? location.hash : ''}`);
  }}>{LANGUAGES.map(item => <option key={item.locale} value={item.locale}>{item.short}</option>)}</select></label>;
}
