import en from './en.json';
import pl from './pl.json';

export const languages = ['pl', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

export type Dict = typeof en;
const dictionaries: Record<Lang, Dict> = { en, pl };

/** Localised string pair used in content frontmatter. */
export type Localized<T = string> = Record<Lang, T>;

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (languages as readonly string[]).includes(value);
}

export function useTranslations(lang: Lang): Dict {
  return dictionaries[lang];
}

export function getStaticLangPaths() {
  return languages.map((lang) => ({ params: { lang } }));
}

/** Build a localised URL: `localePath('pl', 'projects/beeco')` → `/pl/projects/beeco/`. */
export function localePath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}

/** Same page in another language: `/pl/projects/beeco/` → `/en/projects/beeco/`. */
export function switchLangPath(pathname: string, target: Lang): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length && isLang(parts[0])) parts.shift();
  return localePath(target, parts.join('/'));
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : 'en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}
