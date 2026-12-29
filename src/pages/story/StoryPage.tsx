import type { FC } from 'react';
import { useParams } from 'react-router';

import type { Story } from '@app-types';

import { useAppTranslation } from '@hooks/shared';

import { FEATURED, STORIES } from '@constants';
import { storyDay, storyOf } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { ArrowLink, Reveal } from '@views/site';
import { SaveButton } from '@views/stories';

/** Where each closer look at the photo is centred. */
const DETAILS = ['origin-top-left', 'origin-center', 'origin-bottom-right'] as const;
const { SITE } = FULL_ROUTES_PATH;

const Reading: FC<{ story: Story }> = ({ story: { slug, day } }) => {
  const { t, currentLanguage: language } = useAppTranslation('site');
  const all = [FEATURED, ...STORIES];
  const next = all[(all.findIndex((story) => story.slug === slug) + 1) % all.length] ?? FEATURED;
  const photo = `/stories/${slug}-large.jpg`;

  return (
    <article>
      <header className="tablet:h-162.5 relative flex h-120 items-end overflow-hidden bg-black text-white">
        <img
          src={photo}
          alt={t(`stories.${slug}.title`)}
          fetchPriority="high"
          className="develop absolute inset-0 size-full object-cover"
        />
        <span aria-hidden className="foot-shade absolute inset-0" />
        <div className="column relative pb-12">
          <h1 className="type-title rise-in">{t(`stories.${slug}.title`)}</h1>
          <p className="type-small rise-in mt-4 [--step:1]">
            <time dateTime={day} className="me-2 opacity-75">
              {storyDay(day, language)}
            </time>
            {t('story.by', { name: t(`stories.${slug}.by`) })}
          </p>
        </div>
        <span aria-hidden className="light-across absolute inset-x-0 bottom-0 h-1.5" />
      </header>

      <div className="column desktop:grid-cols-story desktop:gap-24 grid gap-10 py-20">
        <div>
          <p className="type-link text-fg-muted">{t(`stories.${slug}.place`)}</p>
          <p className="mt-6 max-w-160 text-2xl leading-relaxed text-black">{t(`stories.${slug}.text`)}</p>
        </div>
        <div className="flex items-start">
          <SaveButton slug={slug} />
        </div>
      </div>

      <section aria-labelledby="closer" className="pb-20">
        <h2 id="closer" className="type-link column mb-8 text-black">
          {t('story.closer')}
        </h2>
        <ul className="tablet:grid-cols-3 grid">
          {DETAILS.map((place, index) => (
            <li key={place}>
              <Reveal as="picture" step={index} className="aspect-square overflow-hidden">
                <img
                  src={photo}
                  alt={t('story.detail', { number: index + 1 })}
                  loading="lazy"
                  className={`developing size-full scale-200 object-cover ${place}`}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label={t('story.next')} className="bg-mist">
        <div className="column tablet:flex-row tablet:items-center tablet:justify-between flex flex-col gap-6 py-16">
          <div>
            <p className="type-link text-fg-muted">{t('story.next')}</p>
            <p className="type-title mt-3 text-black">{t(`stories.${next.slug}.title`)}</p>
          </div>
          <ArrowLink href={`${SITE.STORIES}/${next.slug}`}>{t('story.read')}</ArrowLink>
        </div>
      </nav>
    </article>
  );
};

/** One story, read. */
function StoryPage() {
  const { t } = useAppTranslation('site');
  const { slug } = useParams();
  const story = storyOf(slug);

  if (story) return <Reading key={story.slug} story={story} />;
  return (
    <section className="column flex flex-col items-start gap-8 py-32">
      <h1 className="type-title text-black">{t('story.none')}</h1>
      <ArrowLink href={SITE.STORIES}>{t('home.view')}</ArrowLink>
    </section>
  );
}

export default StoryPage;
