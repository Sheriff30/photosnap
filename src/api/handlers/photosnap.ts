import type { InviteForCreateDto, StorySlug } from '@app-types';

// Loaded when someone asks for an invite or signs in, so looking around the site never downloads Supabase.
const client = async () => (await import('@api/config/SupabaseClient')).supabase;

export const invitesApi = {
  /** Answers with the place in the line. */
  async request(invite: InviteForCreateDto): Promise<number> {
    const { data, error } = await (await client()).rpc('request_invite', invite);
    if (error) throw error;
    return data;
  },
};

export const savesApi = {
  /** What the signed-in person saved, newest first. */
  async getMine(): Promise<string[]> {
    const { data, error } = await (await client()).from('saves').select('slug').order('created_at', { ascending: false });
    if (error) throw error;
    return data.map(({ slug }) => slug);
  },

  async set({ slug, isSaved }: { slug: StorySlug; isSaved: boolean }): Promise<void> {
    const table = (await client()).from('saves');
    const { error } = await (isSaved ? table.insert({ slug }) : table.delete().eq('slug', slug));
    // Already saved, in another tab: that is what was asked for.
    if (error && error.code !== '23505') throw error;
  },
};
