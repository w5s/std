import { mapGetOrInsertComputed } from './internal/mapGetOrInsertComputed.js';
import { shadowStorageRegistry } from './internal/shadowStorageRegistry.js';
import { Storage } from './Storage.js';

/**
 * Get or create a {@link Storage} for `hostObject`.
 *
 * The shadow storage has the following properties:
 *   ✓ Does not mutate the host object. (Can be used with frozen objects)
 *   ✓ Does not expose the storage on the host object. (JSON.stringify safe)
 *   ✓ Compatible with hot module reload (HMR)
 *
 * @example
 * ```typescript
 * const object = {};
 * const objectStorage = shadowStorageFor(object);// returns Storage instance
 * shadowStorageFor(object);// === objectStorage;
 * // object is still {}
 * ```
 * @param hostObject the object hosting the storage
 */
export function shadowStorageFor(hostObject: object): Storage {
  return mapGetOrInsertComputed(shadowStorageRegistry, hostObject, Storage.create);
}
