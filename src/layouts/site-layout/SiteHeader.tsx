import { type FC, useState } from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';

import { KitLink } from '@contexts';
import { useAppTranslation } from '@hooks/shared';

import { CloseIcon, MenuIcon, PhotosnapLogo } from '@assets/icons';
import { FULL_ROUTES_PATH } from '@routes';
import { siteButton } from '@views/site';

import { AccountMenu } from './AccountMenu';
import { SiteLinks } from './SiteLinks';

const LINK =
  'type-link focus-ring text-black transition-opacity hover:opacity-30 aria-[current]:underline aria-[current]:underline-offset-6';

export const SiteHeader: FC = () => {
  const { t } = useAppTranslation('site');
  const [isOpen, setIsOpen] = useState(false);
  const handlePick = () => setIsOpen(false);

  return (
    <header className="bg-white">
      <div className="column relative flex h-18 items-center">
        <KitLink href={FULL_ROUTES_PATH.HOME.INDEX} aria-label={t('nav.logo')} className="focus-ring shrink-0 text-black">
          <PhotosnapLogo />
        </KitLink>
        <nav
          aria-label={t('nav.main')}
          className="max-tablet:hidden desktop:absolute desktop:start-1/2 desktop:ms-0 desktop:-translate-x-1/2 desktop:rtl:translate-x-1/2 ms-auto"
        >
          <SiteLinks className="desktop:gap-10 flex gap-6" linkClassName={LINK} />
        </nav>
        <div className="ms-auto flex shrink-0 items-center gap-4">
          <AccountMenu />
          <KitLink href={FULL_ROUTES_PATH.SITE.INVITE} className={siteButton({ className: 'max-tablet:hidden' })}>
            {t('nav.invite')}
          </KitLink>

          <DialogPrimitive.Root open={isOpen} onOpenChange={setIsOpen}>
            <DialogPrimitive.Trigger
              aria-label={t('nav.menu')}
              className="focus-ring tablet:hidden -me-3 cursor-pointer px-3 py-4 text-black"
            >
              <MenuIcon />
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
              <DialogPrimitive.Overlay className="veil bg-overlay tablet:hidden fixed inset-0 top-18 z-40" />
              <DialogPrimitive.Content
                aria-describedby={undefined}
                className="veil tablet:hidden fixed inset-x-0 top-0 z-50 bg-white outline-none"
              >
                <DialogPrimitive.Title className="sr-only">{t('nav.menu')}</DialogPrimitive.Title>
                <div className="column flex h-18 items-center justify-between">
                  <PhotosnapLogo />
                  <DialogPrimitive.Close aria-label={t('nav.close')} className="focus-ring -me-3 cursor-pointer p-3 text-black">
                    <CloseIcon />
                  </DialogPrimitive.Close>
                </div>
                <nav aria-label={t('nav.main')} className="column flex flex-col pt-8 pb-8 text-center">
                  <SiteLinks className="flex flex-col gap-5" linkClassName={LINK} onPick={handlePick} />
                  <KitLink
                    href={FULL_ROUTES_PATH.SITE.INVITE}
                    onClick={handlePick}
                    className={siteButton({ className: 'mt-5 min-h-12 w-full' })}
                  >
                    {t('nav.invite')}
                  </KitLink>
                </nav>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>
        </div>
      </div>
    </header>
  );
};
