import type { FC } from 'react';

import { Conditional } from '@components/utils';

import type { Billing } from '@app-types';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import type { PLANS } from '@constants';
import { cn, dollars, priceOf } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { siteButton } from '@views/site';

type PlanCardProps = { plan: (typeof PLANS)[number]; billing: Billing };

/** One plan. Pro is the one in the light. */
export const PlanCard: FC<PlanCardProps> = ({ plan, billing }) => {
  const { t, currentLanguage: language } = useAppTranslation('site');
  const { id } = plan;
  const isPro = id === 'pro';
  const name = t(`pricing.${id}.name`);

  return (
    <div
      className={cn(
        'tablet:max-desktop:grid tablet:max-desktop:grid-cols-2 tablet:max-desktop:text-start tablet:max-desktop:items-start relative px-5 text-center tablet:px-11 desktop:px-10',
        isPro
          ? 'desktop:pt-19.75 desktop:pb-19.5 tablet:py-10 bg-black py-14 text-white'
          : 'desktop:py-11.75 tablet:py-10 bg-mist py-14 text-black',
      )}
    >
      <Conditional.If condition={isPro}>
        <span aria-hidden className="light-across tablet:max-desktop:hidden absolute inset-x-0 top-0 h-1.5" />
        <span aria-hidden className="light-up tablet:max-desktop:block absolute inset-y-0 start-0 hidden w-1.5" />
      </Conditional.If>
      <div className="tablet:max-desktop:mx-0 mx-auto w-full max-w-67.5">
        <h2 className="type-plan">{name}</h2>
        <p className="type-body mt-5 opacity-70">{t(`pricing.${id}.text`)}</p>
      </div>
      <p className="tablet:max-desktop:row-span-2 tablet:max-desktop:mt-0 tablet:max-desktop:text-end mt-10">
        <span key={billing} className="type-price roll-price block">
          {dollars(priceOf(plan, billing), language)}
        </span>
        <span className="type-body opacity-70">{t(billing === 'monthly' ? 'pricing.perMonth' : 'pricing.perYear')}</span>
      </p>
      <KitLink
        href={`${FULL_ROUTES_PATH.SITE.INVITE}?plan=${id}&billing=${billing}`}
        aria-label={t('pricing.pickOne', { name })}
        className={siteButton({
          look: isPro ? 'white' : 'black',
          className: 'tablet:max-desktop:mx-0 tablet:max-desktop:mt-7.5 mx-auto mt-10 w-full max-w-67.5',
        })}
      >
        {t('pricing.pick')}
      </KitLink>
    </div>
  );
};
