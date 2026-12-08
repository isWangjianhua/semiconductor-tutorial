import { notFound } from 'next/navigation';
import { Layout, Navbar, Footer } from 'nextra-theme-docs';
import { Head, Search } from 'nextra/components';
import { getPageMap } from 'nextra/page-map';
import { LanguageSwitch } from '../../components/language-switch';
import { LANGUAGES, LOCALES } from '../../lib/locales';
import { textFor } from '../../lib/localization';
import courses from '../../lib/courses.json';
import { withBasePath } from '../../lib/site-path.mjs';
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
  return <html lang={lang} suppressHydrationWarning><Head /><body><Layout
    pageMap={await getPageMap(`/${lang}`)}
    navbar={<Navbar logoLink={`/${lang}/`} logo={<span className="course-brand" title={courses[lang].title}>{lang === 'en' ? 'Semiconductor' : courses[lang].title}</span>}><LanguageSwitch /></Navbar>}
    footer={<Footer><span>{courses[lang].title}</span><a href={withBasePath(`/${lang}/about/`)}>© 2026 the authors and contributors · CC BY-NC-SA 4.0</a></Footer>}
    i18n={LANGUAGES.map(({locale,name})=>({locale,name}))}
    editLink={null} feedback={{content:null}} sidebar={{defaultMenuCollapseLevel:1}}
    toc={{title:t('本章目录'),backToTop:t('回到顶部')}}
    search={<Search placeholder={t('搜索教程…')} emptyResult={t('没有找到相关内容')} loading={t('正在搜索…')} errorText={t('暂时无法载入搜索，请刷新后重试')} />}
  >{children}</Layout></body></html>;
}
