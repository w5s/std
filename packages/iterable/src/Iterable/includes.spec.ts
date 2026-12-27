import { describe, expect, it } from 'vitest';

import { includes } from './includes.js';
import { of } from './of.js';

describe(includes, () => {
  it('returns true when the iterable contains the item', () => {
    expect(includes(of('a', 'b', 'c'), 'b')).toBe(true);
    expect(includes(of('a', 'b', 'c'), 'absent')).toBe(false);
  });

  it('matches NaN', () => {
    expect(includes(of(1, NaN, 3), NaN)).toBe(true);
    expect(includes(of(1, 2, 3), NaN)).toBe(false);
  });

  it('short-circuits after finding the item', () => {
    let visited = 0;
    const source = {
      * [Symbol.iterator]() {
        yield 'a';
        visited += 1;
        yield 'b';
        visited += 1;
        yield 'c';
      },
    };

    expect(includes(source, 'b')).toBe(true);
    expect(visited).toBe(1);
  });
});
