import { describe, expect, it } from 'vitest';

import { $shadowStorage } from './$shadowStorage.js';
import { shadowStorageFor } from './shadowStorageFor.js';

describe(shadowStorageFor, () => {
  it('should be a map', () => {
    const storage = shadowStorageFor({});

    expect(storage).toBeInstanceOf(Map);
  });
  it('should attached to host[$shadowStorage]', () => {
    const host = {};
    const storage = shadowStorageFor(host);
    expect(host).toEqual(
      expect.objectContaining({
        [$shadowStorage]: storage,
      }),
    );
  });
});
