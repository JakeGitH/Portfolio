import type { Tab } from '@/components/Tabs.astro';
import { localePath, useTranslations, type Lang } from '@/i18n/utils';

export const sectionIds = ['home', 'projects', 'now', 'about', 'cv', 'contact'] as const;

/** Editor tabs for the one-page home: one tab per section. */
export function homeTabs(lang: Lang): Tab[] {
  const t = useTranslations(lang);
  return sectionIds.map((id, i) => ({
    id,
    label: t.sections[id],
    href: `${localePath(lang)}#${id}`,
    active: i === 0,
  }));
}
