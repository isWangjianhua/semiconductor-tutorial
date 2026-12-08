import { generateStaticParamsFor, importPage } from 'nextra/pages';
import { useMDXComponents as getMDXComponents } from '../../../mdx-components';

export const generateStaticParams = generateStaticParamsFor('mdxPath');
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { mdxPath, lang } = await params;
  const { metadata } = await importPage(mdxPath, lang);
  return mdxPath?.some(Boolean) ? metadata : { ...metadata, title: { absolute: metadata.title } };
}

const Wrapper = getMDXComponents().wrapper;

export default async function Page({ params }) {
  const { mdxPath, lang } = await params;
  const { default: Content, toc, metadata, sourceCode } = await importPage(mdxPath, lang);
  return <Wrapper toc={toc} metadata={metadata} sourceCode={sourceCode}><Content /></Wrapper>;
}
