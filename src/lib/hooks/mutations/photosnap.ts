'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { invitesApi, savesApi } from '@api/handlers/photosnap';

export const useRequestInviteMutation = () => useMutation({ mutationFn: invitesApi.request });

/** Shows at once, and goes back if it couldn't be kept. */
export const useSaveStoryMutation = (email: string | undefined) => {
  const queryClient = useQueryClient();
  const queryKey = ['saves', email];

  return useMutation({
    mutationFn: savesApi.set,
    onMutate: async ({ slug, isSaved }) => {
      await queryClient.cancelQueries({ queryKey });
      const before = queryClient.getQueryData<string[]>(queryKey);
      queryClient.setQueryData<string[]>(queryKey, (last = []) => (isSaved ? [slug, ...last] : last.filter((other) => other !== slug)));
      return { before };
    },
    onError: (_error, _change, context) => queryClient.setQueryData(queryKey, context?.before),
    onSettled: () => queryClient.invalidateQueries({ queryKey }),
  });
};
