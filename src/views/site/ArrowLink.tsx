import type { ComponentProps, FC } from 'react';

import { KitLink } from '@contexts';

import { ArrowIcon } from '@assets/icons';
import { cn } from '@utils';

/** The design's link: words in capitals and a long arrow, underlined under the pointer. */
export const ArrowLink: FC<ComponentProps<typeof KitLink>> = ({ className, children, ...props }) => (
  <KitLink className={cn('type-link group focus-ring inline-flex w-fit items-center gap-4', className)} {...props}>
    <span className="underline decoration-transparent decoration-1 underline-offset-6 transition-colors group-hover:decoration-current">
      {children}
    </span>
    <ArrowIcon className="transition-transform group-hover:translate-x-2 rtl:-scale-x-100 rtl:group-hover:-translate-x-2" />
  </KitLink>
);
