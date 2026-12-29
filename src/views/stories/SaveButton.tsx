import type { FC } from 'react';
import { useLocation } from 'react-router';

import { Conditional } from '@components/utils';

import type { StorySlug } from '@app-types';

import { KitLink } from '@contexts';
import { useSaveStoryMutation } from '@hooks/mutations';
import { useSavesQuery } from '@hooks/queries';
import { useAppTranslation, useAuth, useToast } from '@hooks/shared';

import { cn } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { siteButton } from '@views/site';

import { Bookmark } from 'lucide-react';

/** Keeps a story in the person's own list. A visitor is shown the way to an account. */
export const SaveButton: FC<{ slug: StorySlug }> = ({ slug }) => {
  const { t } = useAppTranslation('site');
  const { toast } = useToast();
  const { currentUser, isAuthed } = useAuth();
  const { pathname } = useLocation();
  const { data = [] } = useSavesQuery();
  const save = useSaveStoryMutation(currentUser?.email);
  const isSaved = data.includes(slug);

  const handleSave = () => save.mutate({ slug, isSaved: !isSaved }, { onError: () => toast({ title: t('story.failed'), tone: 'danger' }) });

  return (
    <Conditional>
      <Conditional.If condition={isAuthed}>
        <button type="button" aria-pressed={isSaved} onClick={handleSave} className={siteButton({ className: 'gap-3' })}>
          <Bookmark aria-hidden className={cn('size-4', isSaved && 'fill-current')} />
          {t(isSaved ? 'story.saved' : 'story.save')}
        </button>
      </Conditional.If>
      <Conditional.Else>
        <KitLink
          href={`${FULL_ROUTES_PATH.AUTH.LOGIN}?next=${encodeURIComponent(pathname)}`}
          className={siteButton({ className: 'gap-3' })}
        >
          <Bookmark aria-hidden className="size-4" />
          {t('story.signIn')}
        </KitLink>
      </Conditional.Else>
    </Conditional>
  );
};
