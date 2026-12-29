import { Spinner } from '@components/ui';
import { Conditional } from '@components/utils';

import { useSavesQuery } from '@hooks/queries';
import { useAppTranslation } from '@hooks/shared';

import { storyOf } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { ArrowLink, siteButton } from '@views/site';
import { StoryCard } from '@views/stories';

/** The stories a person kept. */
function SavedPage() {
  const { t } = useAppTranslation('site');
  const { data, isPending, isError, refetch } = useSavesQuery();
  const stories = data?.flatMap((slug) => storyOf(slug) ?? []) ?? [];

  return (
    <>
      <section className="column tablet:py-20 py-12">
        <h1 className="type-title text-black">{t('saved.title')}</h1>
        <Conditional.If condition={isPending}>
          <Spinner size="lg" className="mx-auto my-24" />
        </Conditional.If>
        <Conditional.If condition={isError}>
          <div role="alert" className="mt-8 flex flex-col items-start gap-6">
            <p className="type-body text-fg-muted">{t('saved.failed')}</p>
            <button type="button" onClick={() => void refetch()} className={siteButton()}>
              {t('saved.retry')}
            </button>
          </div>
        </Conditional.If>
        <Conditional.If condition={data?.length === 0}>
          <div className="mt-6 flex flex-col items-start gap-10">
            <p className="type-body text-fg-muted">{t('saved.none')}</p>
            <ArrowLink href={FULL_ROUTES_PATH.SITE.STORIES}>{t('home.view')}</ArrowLink>
          </div>
        </Conditional.If>
      </section>
      <ul className="tablet:grid-cols-2 desktop:grid-cols-4 grid empty:hidden">
        {stories.map((story, index) => (
          <li key={story.slug}>
            <StoryCard hasDay story={story} step={index % 4} heading="h2" />
          </li>
        ))}
      </ul>
    </>
  );
}

export default SavedPage;
