import { describe, expect, it } from 'vitest';
import { buildPageItems } from './pagination';

describe('buildPageItems', () => {
  it('lists every page when there are few pages', () => {
    expect(buildPageItems(0, 3)).toEqual([0, 1, 2]);
  });

  it('collapses distant pages around the current one', () => {
    expect(buildPageItems(5, 10)).toEqual([0, 'gap', 4, 5, 6, 'gap', 9]);
  });

  it('keeps a single gap at the end when on the first page', () => {
    expect(buildPageItems(0, 8)).toEqual([0, 1, 'gap', 7]);
  });

  it('keeps a single gap at the start when on the last page', () => {
    expect(buildPageItems(7, 8)).toEqual([0, 'gap', 6, 7]);
  });

  it('returns a single page', () => {
    expect(buildPageItems(0, 1)).toEqual([0]);
  });
});
