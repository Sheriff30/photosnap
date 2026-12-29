import type { FC } from 'react';

import { useAppTranslation } from '@hooks/shared';

import { DomainIcon, DragIcon, EmbedIcon, ExposureIcon, NoLimitIcon, ResponsiveIcon } from '@assets/icons';
import { FEATURES } from '@constants';
import { cn } from '@utils';

import { Reveal } from './Reveal';

const ICONS = {
  responsive: ResponsiveIcon,
  noLimit: NoLimitIcon,
  embed: EmbedIcon,
  domain: DomainIcon,
  exposure: ExposureIcon,
  drag: DragIcon,
} as const;

type FeaturesProps = { count: number; heading: 'h2' | 'h3'; className: string };

/** What Photosnap does: the first three on the home page, all six on their own. */
export const Features: FC<FeaturesProps> = ({ count, heading: Heading, className }) => {
  const { t } = useAppTranslation('site');

  return (
    <ul className={cn('column desktop:grid-cols-3 desktop:gap-x-7.5 grid', className)}>
      {FEATURES.slice(0, count).map((id, index) => {
        const Icon = ICONS[id];
        return (
          <li key={id} className="text-center">
            <Reveal step={index % 3}>
              <span className="flex h-18 items-center justify-center">
                <Icon />
              </span>
              <Heading className="type-name mt-12 text-black">{t(`feature.${id}.name`)}</Heading>
              <p className="type-body text-fg-muted tablet:max-w-114.25 mx-auto mt-4">{t(`feature.${id}.text`)}</p>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
};
