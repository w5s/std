import { describe, expect, it } from 'vitest';

import { Storage } from './Storage.js';

describe('Storage', () => {
  describe(Storage.create, () => {
    it('should create a new Storage instance', () => {
      const storage = Storage.create();
      expect(storage).toBeInstanceOf(Map);
    });
  });
  describe(Storage.hasInstance, () => {
    it('should correctly identify Storage instances', () => {
      expect(Storage.hasInstance(undefined)).toBe(false);
      expect(Storage.hasInstance(null)).toBe(false);
      expect(Storage.hasInstance({})).toBe(false);
      expect(Storage.hasInstance(new Map())).toBe(true);
    });
  });
});
