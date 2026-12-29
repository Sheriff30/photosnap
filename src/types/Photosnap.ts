import type { FEATURED, PLANS, STORIES } from '@constants';

export type Story = (typeof STORIES)[number] | typeof FEATURED;
export type StorySlug = Story['slug'];

export type PlanId = (typeof PLANS)[number]['id'];
export type Billing = 'monthly' | 'yearly';

export type InviteForCreateDto = { name: string; email: string; plan: PlanId; billing: Billing };
