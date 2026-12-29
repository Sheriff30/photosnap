import { useState } from 'react';

import type { Billing } from '@app-types';

import { useAppTranslation } from '@hooks/shared';

import { PLANS } from '@constants';
import { Beta, Reveal, Split } from '@views/site';
import { BillingSwitch, CompareTable, PlanCard } from '@views/pricing';

function PricingPage() {
  const { t } = useAppTranslation('site');
  const [billing, setBilling] = useState<Billing>('monthly');

  return (
    <>
      <Split isFirst picture="pricing/hero" title={t('pricing.title')} text={t('pricing.text')} height="tablet:h-122.5 h-73.5" />
      <section aria-label={t('pricing.title')} className="column desktop:pt-30 tablet:pt-28 pt-16">
        <BillingSwitch value={billing} onChange={setBilling} />
        <ul className="desktop:grid-cols-3 desktop:items-center desktop:gap-7.5 desktop:mt-12 mt-10 grid gap-6">
          {PLANS.map((plan, index) => (
            <li key={plan.id}>
              <Reveal step={index}>
                <PlanCard plan={plan} billing={billing} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="compare" className="column desktop:py-40 tablet:py-28 py-16">
        <h2 id="compare" className="type-title max-tablet:sr-only text-center text-black">
          {t('pricing.compare')}
        </h2>
        <CompareTable />
      </section>
      <Beta />
    </>
  );
}

export default PricingPage;
