import type { FC } from 'react';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { FacebookIcon, InstagramIcon, PhotosnapLogo, PinterestIcon, TwitterIcon, YoutubeIcon } from '@assets/icons';
import { FULL_ROUTES_PATH } from '@routes';
import { ArrowLink } from '@views/site';

import { SiteLinks } from './SiteLinks';

const SOCIAL = [
  { site: 'Facebook', href: 'https://www.facebook.com', Icon: FacebookIcon },
  { site: 'YouTube', href: 'https://www.youtube.com', Icon: YoutubeIcon },
  { site: 'X', href: 'https://x.com', Icon: TwitterIcon },
  { site: 'Pinterest', href: 'https://www.pinterest.com', Icon: PinterestIcon },
  { site: 'Instagram', href: 'https://www.instagram.com', Icon: InstagramIcon },
] as const;

export const SiteFooter: FC = () => {
  const { t } = useAppTranslation('site');

  return (
    <footer className="bg-black text-white">
      <div className="column desktop:h-62.5 desktop:grid-cols-footer desktop:grid-rows-1 desktop:pt-15.5 desktop:pb-15.75 tablet:grid tablet:h-71 tablet:grid-cols-2 tablet:pt-15.5 tablet:pb-15 max-tablet:flex max-tablet:flex-col max-tablet:items-center max-tablet:py-14">
        <div className="tablet:max-desktop:contents desktop:h-31 max-tablet:contents flex flex-col justify-between">
          <KitLink href={FULL_ROUTES_PATH.HOME.INDEX} aria-label={t('nav.logo')} className="focus-ring h-fit w-fit text-white">
            <PhotosnapLogo />
          </KitLink>
          <ul className="tablet:max-desktop:row-start-3 max-tablet:mt-8 desktop:self-start max-tablet:self-center tablet:max-desktop:self-end tablet:max-desktop:justify-self-start flex h-fit items-center gap-3 self-end">
            {SOCIAL.map(({ site, href, Icon }) => (
              <li key={site}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={site}
                  className="hover:text-peach focus-ring block text-white transition-colors"
                >
                  <Icon width="20" height="20" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav
          aria-label={t('nav.footer')}
          className="tablet:max-desktop:col-span-2 tablet:max-desktop:row-start-2 tablet:max-desktop:pt-8 max-tablet:mt-13"
        >
          <SiteLinks
            hasHome
            className="desktop:flex-col desktop:gap-5 tablet:max-desktop:gap-6 max-tablet:flex-col max-tablet:items-center max-tablet:gap-5 flex"
            linkClassName="type-link focus-ring block text-white transition-opacity hover:opacity-30"
          />
        </nav>
        <div className="tablet:max-desktop:contents desktop:h-31.75 desktop:items-end max-tablet:contents flex flex-col justify-between">
          <ArrowLink
            href={FULL_ROUTES_PATH.SITE.INVITE}
            className="tablet:max-desktop:col-start-2 tablet:max-desktop:row-start-1 tablet:max-desktop:justify-self-end tablet:max-desktop:self-start max-tablet:mt-30"
          >
            {t('nav.invite')}
          </ArrowLink>
          <p className="type-body tablet:max-desktop:col-start-2 tablet:max-desktop:row-start-3 tablet:max-desktop:self-end tablet:text-end max-tablet:mt-8 max-tablet:text-center text-white/60">
            {t('nav.rights')}
          </p>
        </div>
      </div>
      <p lang="en" dir="ltr" className="px-6 pb-8 text-center text-sm text-white/60">
        Made with love by Sherif Fouad
      </p>
    </footer>
  );
};
