'use client';

import { useQuery } from '@tanstack/react-query';

import { useAuth } from '@hooks/shared';

import { savesApi } from '@api/handlers/photosnap';

/** The slugs the signed-in person saved. Nobody signed in, nothing asked. */
export const useSavesQuery = () => {
  const { currentUser } = useAuth();
  const email = currentUser?.email;
  return useQuery({ queryKey: ['saves', email], queryFn: savesApi.getMine, enabled: !!email });
};
