import type { FC } from 'react';

import { useAppTranslation } from '@hooks/shared';

import { FULL_ROUTES_PATH } from '@routes';

import { ArrowLink } from './ArrowLink';
import { Reveal } from './Reveal';

/** The last word on a page: come in. */
export const Beta: FC = () => {
  const { t } = useAppTranslation('site');

  return (
    <section className="tablet:h-70 relative overflow-hidden bg-black text-white">
      <picture className="contents">
        <source media="(width >= 70rem)" srcSet="/assets/shared/desktop/bg-beta.jpg" />
        <source media="(width >= 48rem)" srcSet="/assets/shared/tablet/bg-beta.jpg" />
        <img src="/assets/shared/mobile/bg-beta.jpg" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      </picture>
      <span aria-hidden className="light-up max-tablet:hidden absolute inset-y-0 start-0 w-1.5" />
      <Reveal className="column tablet:flex-row tablet:items-center tablet:justify-between tablet:py-0 relative flex h-full flex-col gap-6 py-16">
        <span aria-hidden className="light-across tablet:hidden absolute start-0 top-0 h-1.5 w-32" />
        <h2 className="type-title max-w-100 whitespace-pre-line">{t('beta.title')}</h2>
        <ArrowLink href={FULL_ROUTES_PATH.SITE.INVITE}>{t('nav.invite')}</ArrowLink>
      </Reveal>
    </section>
  );
};
