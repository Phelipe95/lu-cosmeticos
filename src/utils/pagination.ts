export type PageItem = number | 'gap';

const SIBLING_COUNT = 1;

/**
 * Builds the zero-based page numbers to display, collapsing distant pages into gaps.
 * Example: page 5 of 10 -> [0, 'gap', 4, 5, 6, 'gap', 9]
 */
export function buildPageItems(currentPage: number, totalPages: number): PageItem[] {
  const lastPage = totalPages - 1;
  const items: PageItem[] = [];

  for (let page = 0; page <= lastPage; page++) {
    const isEdge = page === 0 || page === lastPage;
    const isNearCurrent = Math.abs(page - currentPage) <= SIBLING_COUNT;

    if (isEdge || isNearCurrent) {
      items.push(page);
    } else if (items.at(-1) !== 'gap') {
      items.push('gap');
    }
  }

  return items;
}
