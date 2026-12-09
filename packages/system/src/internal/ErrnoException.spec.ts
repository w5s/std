import { describe, expect, it } from 'vitest';

import { anyErrnoException, anyError } from '../_test/config.js';
import { ErrnoException } from '../internal/ErrnoException.js';

describe('ErrnoException', () => {
  describe('.hasInstance', () => {
    it('should return true for ErrnoException', () => {
      expect(ErrnoException.hasInstance(anyErrnoException)).toBe(true);
      expect(ErrnoException.hasInstance(anyError)).toBe(true);
    });

    it('should return false for ErrnoException', () => {
      expect(ErrnoException.hasInstance({})).toBe(false);
      expect(ErrnoException.hasInstance(undefined)).toBe(false);
    });
  });
});
