import { useAppTranslation } from '@hooks/shared';

import { FEATURED, STORIES } from '@constants';
import { storyDay } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { ArrowLink } from '@views/site';
import { StoryCard } from '@views/stories';

/** Last month's story, large, and all the others. */
function StoriesPage() {
  const { t, currentLanguage: language } = useAppTranslation('site');
  const { slug, day } = FEATURED;

  return (
    <>
      <section className="tablet:h-162.5 relative overflow-hidden bg-black text-white">
        <picture className="contents">
          <source media="(width >= 70rem)" srcSet="/stories/moon-of-appalachia.jpg" />
          <source media="(width >= 48rem)" srcSet="/stories/moon-of-appalachia-tablet.jpg" />
          <img
            src="/stories/moon-of-appalachia-square.jpg"
            alt=""
            fetchPriority="high"
            className="develop tablet:absolute tablet:inset-0 tablet:size-full w-full object-cover"
          />
        </picture>
        <div className="desktop:ps-28 tablet:ps-10 tablet:pt-30.5 tablet:pb-0 relative max-w-125 px-7 py-12">
          <p className="type-link rise-in">{t('story.featured')}</p>
          <h1 className="type-title rise-in tablet:mt-6 mt-4 [--step:1]">{t(`stories.${slug}.title`)}</h1>
          <p className="type-small rise-in mt-4 [--step:2]">
            <time dateTime={day} className="me-2 opacity-75">
              {storyDay(day, language)}
            </time>
            {t('story.by', { name: t(`stories.${slug}.by`) })}
          </p>
          <p className="type-body rise-in mt-6 opacity-60 [--step:3]">{t(`stories.${slug}.text`)}</p>
          <ArrowLink href={`${FULL_ROUTES_PATH.SITE.STORIES}/${slug}`} className="rise-in mt-6 [--step:4]">
            {t('story.readThe')}
          </ArrowLink>
        </div>
      </section>
      <ul className="tablet:grid-cols-2 desktop:grid-cols-4 grid">
        {STORIES.map((story, index) => (
          <li key={story.slug}>
            <StoryCard hasDay story={story} step={index % 4} heading="h2" />
          </li>
        ))}
      </ul>
    </>
  );
}

export default StoriesPage;
