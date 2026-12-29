import type { FC } from 'react';

import { Conditional } from '@components/utils';

import type { Story } from '@app-types';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { ArrowIcon } from '@assets/icons';
import { storyDay } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { Reveal } from '@views/site';

type StoryCardProps = { story: Story; step: number; heading: 'h2' | 'h3'; hasDay?: boolean };

/** One story: its photo, who took it, and the way in. It rises under the pointer, with light along its foot. */
export const StoryCard: FC<StoryCardProps> = ({ story: { slug, day }, step, heading: Heading, hasDay = false }) => {
  const { t, currentLanguage: language } = useAppTranslation('site');

  return (
    <Reveal as="picture" step={step} className="h-full">
      <KitLink
        href={`${FULL_ROUTES_PATH.SITE.STORIES}/${slug}`}
        className="group desktop:hover:-translate-y-6 focus-visible:outline-blue tablet:h-125 tablet:aspect-auto relative flex aspect-square w-full flex-col justify-end overflow-hidden text-white transition-transform outline-none hover:z-10 focus-visible:outline-4 focus-visible:-outline-offset-4"
      >
        <picture className="contents">
          <source media="(width >= 48rem)" srcSet={`/stories/${slug}.jpg`} />
          <img src={`/stories/${slug}-square.jpg`} alt="" loading="lazy" className="developing absolute inset-0 size-full object-cover" />
        </picture>
        <span aria-hidden className="foot-shade absolute inset-0" />
        <span className="tablet:px-10 relative block px-8 pb-10">
          <Conditional.If condition={hasDay}>
            <time dateTime={day} className="type-small mb-1 block">
              {storyDay(day, language)}
            </time>
          </Conditional.If>
          <Heading className="type-name">{t(`stories.${slug}.title`)}</Heading>
          <span className="type-small mt-1 block">{t('story.by', { name: t(`stories.${slug}.by`) })}</span>
          <span aria-hidden className="mt-4 block h-px bg-white/25" />
          <span className="type-link mt-5 flex items-center justify-between">
            {t('story.read')}
            <ArrowIcon className="rtl:-scale-x-100" />
          </span>
        </span>
        <span
          aria-hidden
          className="light-across absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 transition-transform group-hover:scale-x-100 rtl:origin-right"
        />
      </KitLink>
    </Reveal>
  );
};
