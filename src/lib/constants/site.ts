/** The stories, newest first. Their words are in `site.json` and their pictures in `public/stories`. */
export const STORIES = [
  { slug: 'mountains', day: '2020-04-16' },
  { slug: 'cityscapes', day: '2020-04-14' },
  { slug: '18-days-voyage', day: '2020-04-11' },
  { slug: 'architecturals', day: '2020-04-09' },
  { slug: 'world-tour', day: '2020-04-07' },
  { slug: 'unforeseen-corners', day: '2020-04-03' },
  { slug: 'king-on-africa', day: '2020-03-29' },
  { slug: 'trip-to-nowhere', day: '2020-03-21' },
  { slug: 'rage-of-the-sea', day: '2020-03-19' },
  { slug: 'running-free', day: '2020-03-16' },
  { slug: 'behind-the-waves', day: '2020-03-11' },
  { slug: 'calm-waters', day: '2020-03-09' },
  { slug: 'milky-way', day: '2020-03-05' },
  { slug: 'dark-forest', day: '2020-03-04' },
  { slug: 'somwarpet', day: '2020-03-01' },
  { slug: 'land-of-dreams', day: '2020-02-25' },
] as const;

/** Last month's, which opens the stories page. */
export const FEATURED = { slug: 'moon-of-appalachia', day: '2020-03-02' } as const;

export const FEATURES = ['responsive', 'noLimit', 'embed', 'domain', 'exposure', 'drag'] as const;

/** Dollars a month, or a year. */
export const PLANS = [
  { id: 'basic', monthly: 19, yearly: 190 },
  { id: 'pro', monthly: 39, yearly: 390 },
  { id: 'business', monthly: 99, yearly: 990 },
] as const;

/** What each plan comes with: the first plan that has it, and every one above. */
export const COMPARED = [
  { id: 'posting', from: 0 },
  { id: 'upload', from: 0 },
  { id: 'embedding', from: 1 },
  { id: 'metadata', from: 1 },
  { id: 'metrics', from: 2 },
  { id: 'downloads', from: 2 },
  { id: 'indexing', from: 2 },
  { id: 'analytics', from: 2 },
] as const;
