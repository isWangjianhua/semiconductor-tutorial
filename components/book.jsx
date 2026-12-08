import { Callout } from 'nextra/components';
import { localizeNode } from '../lib/localization';
import { CMP_EXPERIMENT, FIRST_CHAPTER } from '../lib/routes';

function Arrow({ diagonal = false }) {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h15m-6-6 6 6-6 6'} /></svg>;
}
export function BookNote({ kind, title, children }) {
  return <Callout type={kind === 'term' ? 'info' : 'default'}><strong className="book-note-title">{title}</strong>{children}</Callout>;
}
export function ChapterAttribution({ href, lang = 'zh-CN' }) {
  const credit = { 'zh-CN': '正文改编自《半导体制造概论》。本站增加阅读排版与交互讲解。', 'zh-TW': '正文改編自《半導體製造概論》。本站增加閱讀排版與互動講解。', en: 'Adapted from Introduction to Semiconductor Manufacturing, with reading layouts and interactive explanations.', ja: '『半導体製造入門』をもとに、読みやすいレイアウトとインタラクティブな説明を追加しています。', ko: '『반도체 제조 입문』을 바탕으로 읽기 레이아웃과 인터랙티브 설명을 추가했습니다.' }[lang];
  return localizeNode(<div className="chapter-attribution"><a href={href} target="_blank" rel="noreferrer">阅读本章原文<Arrow diagonal /></a><p>{credit} © 2026 the authors and contributors · <a href="/about/">CC BY-NC-SA 4.0</a></p></div>, lang);
}
export function ExperimentEntry({ lang = 'zh-CN' }) {
  return localizeNode(<a className="book-experiment-entry" href={CMP_EXPERIMENT}><div><strong>在同一台机台上，看表面如何变平</strong><p>改变接触与运动条件，对照三维工作面和高度曲线。</p></div><Arrow /></a>, lang);
}
