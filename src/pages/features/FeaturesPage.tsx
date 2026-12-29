import { useAppTranslation } from '@hooks/shared';

import { FEATURES } from '@constants';
import { Beta, Features, Split } from '@views/site';

function FeaturesPage() {
  const { t } = useAppTranslation('site');

  return (
    <>
      <Split isFirst picture="features/hero" title={t('feature.title')} text={t('feature.text')} height="tablet:h-122.5 h-73.5" />
      <section aria-label={t('feature.title')} className="desktop:py-40 tablet:py-28 py-16">
        <Features
          count={FEATURES.length}
          heading="h2"
          className="tablet:grid-cols-2 desktop:gap-y-26 tablet:gap-x-3 tablet:gap-y-20.5 gap-14"
        />
      </section>
      <Beta />
    </>
  );
}

export default FeaturesPage;
