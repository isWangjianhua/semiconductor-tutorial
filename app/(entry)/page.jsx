import { withBasePath } from '../../lib/site-path.mjs';

export const metadata = { title: '半导体制造概论' };
export default function EntryPage() {
  const href = withBasePath('/zh-CN/');
  return <><meta httpEquiv="refresh" content={`0;url=${href}`} /><main data-pagefind-ignore><a href={href}>进入《半导体制造概论》教程</a></main></>;
}
