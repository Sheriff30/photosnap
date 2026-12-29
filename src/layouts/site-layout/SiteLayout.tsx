import { Suspense } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';

import { Spinner } from '@components/ui';

import { Toaster } from '@components/shared';

import { useAppTranslation } from '@hooks/shared';

import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

/** The site's frame: the header, the page and the footer. */
export default function SiteLayout() {
  const { pathname } = useLocation();
  const { t } = useAppTranslation('site');

  return (
    <>
      <Toaster />
      <a
        href="#main"
        className="focus-ring type-link sr-only z-50 bg-black px-4 py-3 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t('nav.skip')}
      </a>
      <div className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex grow flex-col outline-none">
          <Suspense
            fallback={
              <div className="flex h-dvh items-center justify-center">
                <Spinner size="lg" />
              </div>
            }
          >
            <div key={pathname} className="page-in flex grow flex-col">
              <Outlet />
            </div>
          </Suspense>
        </main>
        <SiteFooter />
      </div>
      <ScrollRestoration />
    </>
  );
}
