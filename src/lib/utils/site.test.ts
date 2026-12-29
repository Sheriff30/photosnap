import { describe, expect, it } from 'vite-plus/test';

import { FEATURED, STORIES } from '@constants';
import ar from '../../locales/ar/site.json';
import en from '../../locales/en/site.json';

import { storyDay, storyOf } from './site';

describe('storyDay', () => {
  it.each([
    ['2020-03-01', 'March 1st 2020'],
    ['2020-03-02', 'March 2nd 2020'],
    ['2020-04-03', 'April 3rd 2020'],
    ['2020-04-11', 'April 11th 2020'],
    ['2020-03-21', 'March 21st 2020'],
  ])('writes %s as %s', (day, words) => expect(storyDay(day, 'en')).toBe(words));
});

describe('stories', () => {
  it('have their words in both languages', () => {
    const slugs = [FEATURED, ...STORIES].map(({ slug }) => slug).toSorted();
    expect(Object.keys(en.stories).toSorted()).toEqual(slugs);
    expect(Object.keys(ar.stories).toSorted()).toEqual(slugs);
  });

  it('are found by their address, and only then', () => {
    expect(storyOf('milky-way')?.day).toBe('2020-03-05');
    expect(storyOf('nothing')).toBeUndefined();
  });
});
