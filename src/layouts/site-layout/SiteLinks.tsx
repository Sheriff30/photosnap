import type { FC } from 'react';
import { useLocation } from 'react-router';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { FULL_ROUTES_PATH } from '@routes';

const { HOME, SITE } = FULL_ROUTES_PATH;
const LINKS = [
  { key: 'home', href: HOME.INDEX },
  { key: 'stories', href: SITE.STORIES },
  { key: 'features', href: SITE.FEATURES },
  { key: 'pricing', href: SITE.PRICING },
] as const;

type SiteLinksProps = {
  /** The footer also leads home. */
  hasHome?: boolean;
  className: string;
  linkClassName: string;
  onPick?: () => void;
};

/** The site's pages, for the header, the phone menu and the footer. */
export const SiteLinks: FC<SiteLinksProps> = ({ hasHome = false, className, linkClassName, onPick }) => {
  const { t } = useAppTranslation('site');
  const { pathname } = useLocation();

  return (
    <ul className={className}>
      {LINKS.slice(hasHome ? 0 : 1).map(({ key, href }) => (
        <li key={key}>
          <KitLink href={href} onClick={onPick} aria-current={pathname === href ? 'page' : undefined} className={linkClassName}>
            {t(`nav.${key}`)}
          </KitLink>
        </li>
      ))}
    </ul>
  );
};
