import { describe, expect, it } from 'vitest';

import { globalFor } from './globalFor.js';

describe(globalFor, () => {
  const anyKey = Symbol('anyKey');
  it('returns a new value', () => {
    const myState = globalFor(anyKey, () => ({ foo: true }));

    expect(myState).toEqual({ foo: true });
    expect(globalFor(anyKey, () => ({ foo: true }))).toBe(myState);
  });
});
