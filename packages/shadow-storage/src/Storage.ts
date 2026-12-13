/**
 * Type for the Storage Map that holds all application states
 */
export interface Storage extends Map<unknown, unknown> {}

/**
 * @namespace
 */
export const Storage = {
  /**
   * Creates a new Storage instance
   *
   * @returns A new instance of Storage
   */
  create(this: void): Storage {
    return new Map<unknown, unknown>();
  },

  /**
   * Checks if a value is a Storage instance
   *
   * @example
   * ```ts
   * Storage.hasInstance({}); // false
   * Storage.hasInstance(new Map()); // true
   * ```
   * @param value The value to check if it is a Storage instance
   */
  hasInstance(value: unknown): value is Storage {
    return Object.prototype.toString.call(value) === '[object Map]';
  },
};
