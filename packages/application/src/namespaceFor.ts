import type { Ref } from '@w5s/core/Ref';

import { shadowStorageFor } from '@w5s/shadow-storage';

import type { Meta } from './meta.js';
import type { State } from './State.js';

import { refFor } from './refFor.js';

/**
 * Return a new `Ref` containing the namespace for the given `meta.name`.
 *
 * @example
 * ```typescript
 * const app = { name: 'my-app' };
 * const namespace = namespaceFor(app);
 * namespace.current == {
 *   ...namespace.current,
 *   configuration: {},
 *   state: {},
 * };
 * ```
 * @param meta the meta info containing the name
 * @param store
 */
export function namespaceFor(
  meta: Meta,
  store?: Ref<State>,
): Ref<State> {
  const initialState = Object.freeze({});
  return refFor(store ?? shadowStorageFor(globalThis), meta.name, initialState);
}
