import { cva } from 'class-variance-authority';

/** The design's button: black or white, silver under the pointer. */
export const siteButton = cva(
  'type-link focus-ring hover:bg-silver flex min-h-10 cursor-pointer items-center justify-center px-6 text-center transition-colors hover:text-black disabled:pointer-events-none disabled:opacity-50',
  { variants: { look: { black: 'bg-black text-white', white: 'bg-white text-black' } }, defaultVariants: { look: 'black' } },
);
