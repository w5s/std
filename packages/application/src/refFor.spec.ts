import { Ref } from '@w5s/core/Ref';
import { shadowStorageFor } from '@w5s/shadow-storage';
import { describe, expect, it } from 'vitest';

import { refFor } from './refFor.js';

describe(refFor, () => {
  describe('+ Storage', () => {
    const anyStorage = shadowStorageFor({});

    it('should initialize with initial value', () => {
      const ref = refFor(anyStorage, 'some_test_ref', 0);
      expect(ref.current).toBe(0);
      expect(anyStorage.get('some_test_ref')).toBe(0);
    });
    it('should implement set', () => {
      const ref = refFor(anyStorage, 'some_test_ref', 0);
      ref.current += 1;
      expect(ref.current).toBe(1);
      expect(anyStorage.get('some_test_ref')).toBe(1);
    });
    it('should return same ref for same host and key', () => {
      const first = refFor(anyStorage, 'memoized_ref', 0);
      const second = refFor(anyStorage, 'memoized_ref', 42);
      first.current += 1;

      expect(first).toBe(second);
      expect(second.current).toBe(1);
      expect(anyStorage.get('memoized_ref')).toBe(1);
    });
    it('should return different refs for different keys', () => {
      const first = refFor(anyStorage, 'memoized_ref_a', 0);
      const second = refFor(anyStorage, 'memoized_ref_b', 0);

      expect(first).not.toBe(second);
    });
  });

  describe('+ Ref', () => {
    it('should initialize value with initialValue', () => {
      const ref = Ref({});
      const prop = refFor(ref, 'counter', 2);
      expect(prop).toEqual({ current: 2 });
      expect(ref).toEqual({ current: { counter: 2 } });
    });
    it('should not set initialValue if already set', () => {
      const ref = Ref({ counter: 1 });
      const prop = refFor(ref, 'counter', 2);
      expect(prop).toEqual({ current: 1 });
      expect(ref).toEqual({ current: { counter: 1 } });
    });
    it('should setup getter/setter', () => {
      const ref = Ref({});
      const prop = refFor(ref, 'counter', 1);
      prop.current += 1;

      expect(prop).toEqual({ current: 2 });
      expect(ref).toEqual({ current: { counter: 2 } });
    });
    it('should return same ref for same host and key', () => {
      const ref = Ref({});
      const first = refFor(ref, 'counter', 1);
      const second = refFor(ref, 'counter', 42);
      first.current += 1;

      expect(first).toBe(second);
      expect(second).toEqual({ current: 2 });
      expect(ref).toEqual({ current: { counter: 2 } });
    });
    it('should return different refs for different keys', () => {
      const ref = Ref({});
      const first = refFor(ref, 'counter_a', 1);
      const second = refFor(ref, 'counter_b', 1);

      expect(first).not.toBe(second);
    });
  });
});
