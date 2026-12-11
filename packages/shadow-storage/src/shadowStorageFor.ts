import { $shadowStorage } from './$shadowStorage.js';
import { ShadowStorage } from './ShadowStorage.js';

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
export function shadowStorageFor(hostObject: object): ShadowStorage {
  const target = hostObject as Record<string | symbol, unknown>;

  return (target[$shadowStorage] as ShadowStorage | undefined) ?? (target[$shadowStorage] = ShadowStorage.create());
}
