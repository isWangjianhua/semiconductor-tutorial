import { useMDXComponents as getDocsMDXComponents } from 'nextra-theme-docs';
import { BookNote, ChapterAttribution, ExperimentEntry } from './components/book';

const components = getDocsMDXComponents();
export const useMDXComponents = overrides => ({ ...components, BookNote, ChapterAttribution, ExperimentEntry, ...overrides });
