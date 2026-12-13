import { describe, expect, it } from 'vitest';

import { shadowStorageFor } from './shadowStorageFor.js';

describe(shadowStorageFor, () => {
  it('should be a map', () => {
    const host = {};
    const storage = shadowStorageFor(host);

    expect(storage).toBeInstanceOf(Map);
    expect(shadowStorageFor(host)).toBe(storage);
  });
  it('should not modify the host object', () => {
    const host = Object.freeze({});
    shadowStorageFor(host);
    expect(host).toEqual({});
  });
});
