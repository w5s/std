import { $shadowStorage } from './$shadowStorage.js';
import { Storage } from './Storage.js';

/**
 * Get or create a map object storage for `hostObject`
 *
 * @example
 * ```typescript
 * const object = {};
 * const objectStorage = shadowStorageFor(object);// returns object[$shadowStorage] or set if it doesn't exist;
 *
 * ```
 * @param hostObject the object hosting the storage
 */
export function shadowStorageFor(hostObject: object): Storage {
  const target = hostObject as Record<string | symbol, unknown>;

  return (target[$shadowStorage] as Storage | undefined) ?? (target[$shadowStorage] = Storage.create());
}
