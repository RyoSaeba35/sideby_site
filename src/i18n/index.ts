import type { Locale, Strings } from './types';
import { LOCALES, DEFAULT_LOCALE } from './types';
import en from './en'; import fr from './fr'; import de from './de'; import es from './es';
import it from './it'; import nl from './nl'; import pl from './pl'; import pt from './pt';
import el from './el'; import sv from './sv'; import no from './no'; import fi from './fi';
import zh from './zh'; import ja from './ja'; import ko from './ko';

export * from './types';

export const STRINGS: Record<Locale, Strings> = { en, fr, de, es, it, nl, pl, pt, el, sv, no, fi, zh, ja, ko };

export const PACKAGE_ID = 'com.galernestudio.sideby';
export const CONTACT_EMAIL = 'contact@galernestudio.com';

const PLAY_HL: Record<Locale, string> = {
  en: 'en', fr: 'fr', de: 'de', es: 'es', it: 'it', nl: 'nl', pl: 'pl', pt: 'pt-PT', el: 'el', sv: 'sv', no: 'no', fi: 'fi', zh: 'zh-CN', ja: 'ja', ko: 'ko',
};
export const playUrl = (l: Locale) =>
  `https://play.google.com/store/apps/details?id=${PACKAGE_ID}&hl=${PLAY_HL[l]}`;

export const APP_STORE_ID = '6841928588';
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

/** Path of the home page for a locale: English at the root, others under /xx/ */
export const homePath = (l: Locale) => (l === DEFAULT_LOCALE ? '/' : `/${l}/`);

/** Privacy policy path for a locale */
export const privacyPath = (l: Locale) => (l === DEFAULT_LOCALE ? '/privacy/' : `/${l}/privacy/`);

export const OTHER_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

