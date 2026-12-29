import { useAppTranslation } from '@hooks/shared';

import { STORIES } from '@constants';
import { FULL_ROUTES_PATH } from '@routes';
import { ArrowLink, Features, Split } from '@views/site';
import { StoryCard } from '@views/stories';

const { SITE } = FULL_ROUTES_PATH;

function HomePage() {
  const { t } = useAppTranslation('site');

  return (
    <>
      <Split
        isFirst
        picture="home/create-and-share"
        title={t('home.create.title')}
        text={t('home.create.text')}
        height="tablet:h-162.5 h-73.5"
      >
        <ArrowLink href={SITE.INVITE} className="rise-in tablet:mt-12 mt-6 [--step:2]">
          {t('nav.invite')}
        </ArrowLink>
      </Split>
      <Split
        isFlipped
        picture="home/beautiful-stories"
        title={t('home.beautiful.title')}
        text={t('home.beautiful.text')}
        height="tablet:h-150 h-67.75"
      >
        <ArrowLink href={SITE.STORIES} className="tablet:mt-12 mt-6">
          {t('home.view')}
        </ArrowLink>
      </Split>
      <Split
        picture="home/designed-for-everyone"
        title={t('home.everyone.title')}
        text={t('home.everyone.text')}
        height="tablet:h-150 h-67.75"
      >
        <ArrowLink href={SITE.STORIES} className="tablet:mt-12 mt-6">
          {t('home.view')}
        </ArrowLink>
      </Split>

      <section aria-label={t('story.title')}>
        <ul className="tablet:grid-cols-2 desktop:grid-cols-4 grid">
          {STORIES.slice(0, 4).map((story, index) => (
            <li key={story.slug}>
              <StoryCard story={story} step={index} heading="h2" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-label={t('feature.title')} className="desktop:py-30 tablet:py-30 py-20">
        <Features count={3} heading="h2" className="tablet:gap-20 gap-14" />
      </section>
    </>
  );
}

export default HomePage;
