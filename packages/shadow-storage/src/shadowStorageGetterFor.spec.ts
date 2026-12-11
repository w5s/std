import { describe, expect, it } from 'vitest';

import { shadowStorageGetterFor } from './shadowStorageGetterFor.js';

describe(shadowStorageGetterFor, () => {
  const anyHostObject = {};
  const anyKey = Symbol('anyKey');
  it('returns a new value', () => {
    const getMyState = shadowStorageGetterFor(anyHostObject);
    const myState = getMyState(anyKey, () => ({ foo: true }));

    expect(myState).toEqual({ foo: true });
    expect(getMyState(anyKey, () => ({ foo: true }))).toBe(myState);
  });
});
