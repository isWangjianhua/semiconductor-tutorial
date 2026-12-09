import { useMDXComponents as getDocsMDXComponents } from 'nextra-theme-docs';
import { Callout } from 'nextra/components';

const components = getDocsMDXComponents();
export const useMDXComponents = overrides => ({ ...components, Callout, ...overrides });
