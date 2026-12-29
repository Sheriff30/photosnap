import type { FC } from 'react';

import type { Billing } from '@app-types';

import { useAppTranslation } from '@hooks/shared';

import { cn } from '@utils';

type BillingSwitchProps = { value: Billing; onChange: (billing: Billing) => void };

/** By the month or by the year. */
export const BillingSwitch: FC<BillingSwitchProps> = ({ value, onChange }) => {
  const { t } = useAppTranslation('site');
  const isYearly = value === 'yearly';
  const handleSwitch = () => onChange(isYearly ? 'monthly' : 'yearly');

  return (
    <div className="type-name flex items-center justify-center gap-8 text-black">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        onClick={() => onChange('monthly')}
        className={cn('cursor-pointer transition-opacity', isYearly && 'opacity-50')}
      >
        {t('pricing.monthly')}
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={isYearly}
        aria-label={`${t('pricing.billing')}: ${t(`pricing.${value}`)}`}
        onClick={handleSwitch}
        className={cn('focus-ring flex h-8 w-16 cursor-pointer rounded-full p-1 transition-colors', isYearly ? 'bg-black' : 'bg-silver')}
      >
        <span className={cn('size-6 rounded-full transition-all', isYearly ? 'translate-x-8 bg-white rtl:-translate-x-8' : 'bg-black')} />
      </button>
      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        onClick={() => onChange('yearly')}
        className={cn('cursor-pointer transition-opacity', !isYearly && 'opacity-50')}
      >
        {t('pricing.yearly')}
      </button>
    </div>
  );
};
