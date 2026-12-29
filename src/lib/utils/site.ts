import type { Billing, Story } from '@app-types';
import { FEATURED, LANGUAGES, PLANS, STORIES } from '@constants';

import { formatMoney } from './formatMoney';

export const storyOf = (slug: string | undefined): Story | undefined => [FEATURED, ...STORIES].find((story) => story.slug === slug);

export const priceOf = (plan: (typeof PLANS)[number], billing: Billing) => plan[billing];

/** `$19.00`, the same way round inside an Arabic sentence. */
export const dollars = (amount: number, language: string) => {
  const text = formatMoney(amount, LANGUAGES.EN, { currency: 'USD' });
  return language === LANGUAGES.AR ? `\u2066${text}\u2069` : text;
};

const ordinal = new Intl.PluralRules('en', { type: 'ordinal' });
const ENDINGS = { zero: 'th', one: 'st', two: 'nd', few: 'rd', many: 'th', other: 'th' } as const;

/** "April 16th 2020", as the design writes it. */
export const storyDay = (day: string, language: string) => {
  const date = new Date(`${day}T00:00:00Z`);
  if (language === LANGUAGES.AR) {
    return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
  }
  const month = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' }).format(date);
  const number = date.getUTCDate();
  return `${month} ${number}${ENDINGS[ordinal.select(number)]} ${date.getUTCFullYear()}`;
};
