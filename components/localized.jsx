'use client';
import { usePathname } from 'next/navigation';
import { localizeNode } from '../lib/localization';
import { localeFromPath } from '../lib/locales';
export function Localized({ children }) { return localizeNode(children, localeFromPath(usePathname())); }
