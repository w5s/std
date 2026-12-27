import { some } from './some.js';

/**
 * Determines whether an iterable contains a certain item.
 *
 * @example
 * ```typescript
 * const iterable = Iterable.of('a', 'b', 'c');
 * Iterable.includes(iterable, 'b'); // true
 * Iterable.includes(iterable, 'absent'); // false
 * ```
 * @category Predicate
 * @param self The iterable to search.
 * @param searchItem The item to search for.
 */
export function includes<Item>(self: Iterable<Item>, searchItem: Item): boolean {
  return some(
    self,
    (currentValue) =>
      currentValue === searchItem || (currentValue !== currentValue && searchItem !== searchItem),
  );
}
