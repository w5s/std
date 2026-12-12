import { getOrCreateGlobalStorage } from './internal/getOrCreateGlobalStorage.js';

/**
 * Get or create a storage {@link Map} at `globalThis[Symbol.for('w5s.globalStorage')]`.
 * This storage is persistent through hot module reload and shared across modules.
 *
 * ```text
 * globalThis
 *   [Symbol.for('w5s.globalStorage')]: Map<any, any>;// <- globalStorage
 * ```
 *
 * @example
 * ```typescript
 * const key = Symbol('someKey');
 * if (!globalStorage.has(key)) {
 *   globalStorage.set(key, ['foo', 'bar']);
 * }
 * globalStorage.get();// ['foo', 'bar']
 * ```
 */
export const globalStorage = getOrCreateGlobalStorage(globalThis);
