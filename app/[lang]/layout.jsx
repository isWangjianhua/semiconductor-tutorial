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
  const [references, book, framework, visual, interaction] = {
    'zh-CN': ['参考项目', '原书项目', '站点框架', '画面参考', '交互参考'],
    'zh-TW': ['參考專案', '原書專案', '網站框架', '畫面參考', '互動參考'],
    en: ['References', 'Original book', 'Site framework', 'Visual reference', 'Interaction reference'],
    ja: ['参考プロジェクト', '原著', 'サイトフレームワーク', '映像の参考', 'インタラクションの参考'],
    ko: ['참고 프로젝트', '원서 프로젝트', '사이트 프레임워크', '시각 표현 참고', '인터랙션 참고']
  }[lang];
  const credits = [
    [book, `${courses[lang].title} · chenwei810`, 'https://github.com/chenwei810/Semiconductor_Manufacturing_Introduction'],
    [framework, 'Nextra', 'https://github.com/shuding/nextra'],
    [visual, 'Branch Education', 'https://www.youtube.com/watch?v=dX9CGRZwD-w&t=942s'],
    [interaction, 'Polo Club', 'https://poloclub.github.io/']
  ];
  return <html lang={lang} suppressHydrationWarning><Head /><body><Layout
    pageMap={await getPageMap(`/${lang}`)}
    navbar={<Navbar logoLink={`/${lang}/`} logo={<span className="course-brand" title={courses[lang].title}>{lang === 'en' ? 'Semiconductor' : courses[lang].title}</span>}><LanguageSwitch /></Navbar>}
    footer={<Footer><div className="course-footer" data-pagefind-ignore>
      <div className="course-footer-copyright"><span>{courses[lang].title}</span><a href={withBasePath(`/${lang}/about/`)}>© 2026 the authors and contributors · CC BY-NC-SA 4.0</a></div>
      <nav aria-label={references} className="course-footer-references">
        <p>{references}</p>
        <ul>{credits.map(([role, name, href]) => <li key={href}><span>{role}</span><a href={href}>{name}</a></li>)}</ul>
      </nav>
    </div></Footer>}
    i18n={LANGUAGES.map(({locale,name})=>({locale,name}))}
    editLink={null} feedback={{content:null}} sidebar={{defaultMenuCollapseLevel:1}}
    toc={{title:t('本章目录'),backToTop:t('回到顶部')}}
    search={<Search placeholder={t('搜索教程…')} emptyResult={t('没有找到相关内容')} loading={t('正在搜索…')} errorText={t('暂时无法载入搜索，请刷新后重试')} />}
  >{children}</Layout></body></html>;
}
