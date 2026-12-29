import { z } from 'zod';

export type InviteForm = { name: string; email: string };
export type InviteMessages = Record<'required' | 'badEmail' | 'tooLong', string>;

/** The same limits the database checks. */
export const inviteSchema = (messages: InviteMessages) => {
  const text = (max: number) => z.string().trim().min(1, messages.required).max(max, messages.tooLong);
  return z.object({ name: text(100), email: text(254).pipe(z.email(messages.badEmail)) }) satisfies z.ZodType<InviteForm>;
};
