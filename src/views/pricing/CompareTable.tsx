import type { FC } from 'react';

import { useAppTranslation } from '@hooks/shared';

import { TickIcon } from '@assets/icons';
import { COMPARED, PLANS } from '@constants';
import { cn } from '@utils';

/** What comes with which plan. On a phone each row stacks, with the plans named again. */
export const CompareTable: FC = () => {
  const { t } = useAppTranslation('site');

  return (
    <table className="tablet:mt-14 desktop:max-w-182.75 mx-auto block w-full text-black">
      <thead className="block">
        <tr className="tablet:grid-cols-compare type-link tablet:pb-6 tablet:ps-6 grid border-b border-black pb-6">
          <th scope="col" className="text-start">
            {t('pricing.features')}
          </th>
          {PLANS.map(({ id }) => (
            <th key={id} scope="col" className="max-tablet:sr-only text-center">
              {t(`pricing.${id}.name`)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block">
        {COMPARED.map(({ id, from }) => (
          <tr
            key={id}
            className="border-silver tablet:grid-cols-compare tablet:gap-y-0 tablet:ps-6 hover:bg-mist grid grid-cols-3 gap-y-4 border-b py-6 transition-colors"
          >
            <th scope="row" className="type-link max-tablet:col-span-3 text-start">
              {t(`pricing.row.${id}`)}
            </th>
            {PLANS.map((plan, index) => {
              const isIn = index >= from;
              return (
                <td key={plan.id} className="tablet:flex tablet:h-4 tablet:items-center tablet:justify-center">
                  <span aria-hidden className="type-tiny tablet:hidden block opacity-60">
                    {t(`pricing.${plan.id}.name`)}
                  </span>
                  <TickIcon className={cn('max-tablet:mt-2', !isIn && 'invisible')} />
                  <span className="sr-only">{t(isIn ? 'pricing.yes' : 'pricing.no')}</span>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
