import { notFound } from 'next/navigation';
import { Layout, Navbar, LastUpdated } from 'nextra-theme-docs';
import { Head, Search } from 'nextra/components';
import { getPageMap } from 'nextra/page-map';
import { LANGUAGES, LOCALES } from '../../lib/locales';
import { textFor } from '../../lib/localization';
import courses from '../../lib/courses.json';
import 'nextra-theme-docs/style.css';
import '../globals.css';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const title = courses[lang]?.title || courses['zh-CN'].title;
  return { title: { default: title, template: `%s · ${title}` }, description: courses[lang]?.lead };
}
export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!LOCALES.includes(lang)) notFound();
  const t = key => textFor(key, lang);
  const [light, dark, system, updated] = {
    'zh-CN': ['浅色', '深色', '跟随系统', '最后更新于'],
    'zh-TW': ['淺色', '深色', '跟隨系統', '最後更新於'],
    en: ['Light', 'Dark', 'System', 'Last updated on'],
    ja: ['ライト', 'ダーク', 'システム', '最終更新日'],
    ko: ['라이트', '다크', '시스템', '최종 수정일']
  }[lang];
  return <html lang={lang} suppressHydrationWarning><Head /><body><Layout
    pageMap={await getPageMap(`/${lang}`)}
    navbar={<Navbar logoLink={`/${lang}/`} logo={<strong>{lang === 'en' ? 'Semiconductor' : courses[lang].title}</strong>} />}
    copyPageButton={false}
    i18n={LANGUAGES.map(({locale,name})=>({locale,name}))}
    lastUpdated={<LastUpdated locale={lang}>{updated}</LastUpdated>}
    themeSwitch={{light, dark, system}}
    editLink={null} feedback={{content:null}} sidebar={{defaultMenuCollapseLevel:1, autoCollapse:true, toggleButton:false}}
    toc={{title:t('本章目录'),backToTop:t('回到顶部')}}
    search={<Search placeholder={t('搜索教程…')} emptyResult={t('没有找到相关内容')} loading={t('正在搜索…')} errorText={t('暂时无法载入搜索，请刷新后重试')} />}
  >{children}</Layout></body></html>;
}
