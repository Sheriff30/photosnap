/** The part of the shared Supabase project that belongs to this app: the `photosnap` schema. */
export type Database = {
  photosnap: {
    Tables: {
      saves: {
        Row: { user_id: string; slug: string; created_at: string };
        Insert: { slug: string };
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      request_invite: { Args: { name: string; email: string; plan: string; billing: string }; Returns: number };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
