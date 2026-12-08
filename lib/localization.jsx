import { cloneElement, isValidElement } from 'react';
import words from './i18n-data/words.json';
import traditional from './i18n-data/zh-TW.json';
import { localHref } from './locales';
import { withBasePath } from './site-path.mjs';

export function textFor(value, lang) {
  if (typeof value !== 'string' || lang === 'zh-CN') return value;
  const key = value.trim();
  const dictionary = lang === 'zh-TW' ? traditional : null;
  const translation = dictionary?.[key] || words[key]?.[lang];
  if (translation) return value.replace(key, translation);
  const numbered = key.match(/^(\d+\. )(.+)$/);
  if (numbered) return numbered[1] + textFor(numbered[2], lang);
  return value;
}

// Translate authored interface nodes, leaving input values and model/user answers intact.
export function localizeNode(node, lang) {
  if (typeof node === 'string') return textFor(node, lang);
  if (Array.isArray(node)) return node.map(child => localizeNode(child, lang));
  if (!isValidElement(node) || node.props['data-no-translate']) return node;
  const props = {};
  for (const key of ['aria-label', 'title', 'placeholder']) if (typeof node.props[key] === 'string') props[key] = textFor(node.props[key], lang);
  if (typeof node.props.href === 'string') { const href = localHref(node.props.href, lang); props.href = node.type === 'a' ? withBasePath(href) : href; }
  if ('children' in node.props) props.children = localizeNode(node.props.children, lang);
  return cloneElement(node, props);
}
