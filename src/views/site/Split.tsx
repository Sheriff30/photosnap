import type { FC, ReactNode } from 'react';

import { Conditional } from '@components/utils';

import { cn } from '@utils';

import { Reveal } from './Reveal';

type SplitProps = {
  /** `home/create-and-share`: the page and the photo's name. It comes in three cuts, one for each layout. */
  picture: string;
  title: string;
  text: string;
  height: string;
  /** How a page opens: black, with a strip of light, loaded at once. */
  isFirst?: boolean;
  /** The photo comes before the words. */
  isFlipped?: boolean;
  children?: ReactNode;
};

/** Words on one side, a photo to the edge of the window on the other. On a phone the photo is on top. */
export const Split: FC<SplitProps> = ({ picture, title, text, height, isFirst = false, isFlipped = false, children }) => {
  const [page, name] = picture.split('/');
  const source = (size: 'mobile' | 'tablet' | 'desktop') => `/assets/${page}/${size}/${name}.jpg`;
  const Heading = isFirst ? 'h1' : 'h2';

  return (
    <section
      className={cn(
        'grid',
        isFlipped ? 'tablet:grid-cols-split-flip desktop:grid-cols-split-wide-flip' : 'tablet:grid-cols-split desktop:grid-cols-split-wide',
      )}
    >
      <Reveal
        as={isFirst ? 'plain' : 'picture'}
        className={cn('overflow-hidden', height, isFirst && 'shutter', !isFlipped && 'tablet:order-1')}
      >
        <picture className="contents">
          <source media="(width >= 70rem)" srcSet={source('desktop')} />
          <source media="(width >= 48rem)" srcSet={source('tablet')} />
          <img
            src={source('mobile')}
            alt=""
            loading={isFirst ? 'eager' : 'lazy'}
            fetchPriority={isFirst ? 'high' : 'auto'}
            className={cn('size-full object-cover', isFirst ? 'develop' : 'developing')}
          />
        </picture>
      </Reveal>
      <div
        className={cn(
          'tablet:px-13.5 desktop:ps-28 relative flex flex-col justify-center px-7.25 py-18',
          isFirst ? 'bg-black text-white' : 'bg-white text-black',
        )}
      >
        <Reveal as="plain" className="relative max-w-96.75">
          <Conditional.If condition={isFirst}>
            <span aria-hidden className="light-up light-on tablet:block desktop:-start-28 absolute inset-y-0 -start-13.5 hidden w-1.5" />
            <span aria-hidden className="light-across light-on tablet:hidden absolute start-0 -top-18 block h-1.5 w-32" />
          </Conditional.If>
          <Heading className={cn('type-title whitespace-pre-line', isFirst && 'rise-in')}>{title}</Heading>
          <p className={cn('type-body tablet:mt-5 mt-4 opacity-60', isFirst && 'rise-in [--step:1]')}>{text}</p>
          {children}
        </Reveal>
      </div>
    </section>
  );
};
