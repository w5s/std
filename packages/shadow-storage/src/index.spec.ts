import { describe, expect, it } from 'vitest';

import * as Module from './index.js';

describe('index', () => {
  it('exports', () => {
    expect(new Set(Object.keys(Module))).toEqual(
      // Public API
      new Set([
        '$globalStorage',
        '$shadowStorage',
        'globalFor',
        'globalStorage',
        'meta',
        'shadowStorageFor',
        'Storage',
      ]),
    );
  });
});
