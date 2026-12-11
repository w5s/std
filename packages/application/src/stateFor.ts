import type { Ref } from '@w5s/core/Ref';

import type { Meta } from './meta.js';
import type { State } from './State.js';
import type { StateKey } from './StateKey.js';

import { namespaceFor } from './namespaceFor.js';
import { refFor } from './refFor.js';

/**
 * Return a new `Ref` containing the state for the given `meta.name` and `key`.
 *
 * @example
 * ```typescript
 * const app = { name: 'my-app' };
 * const counterRef = stateFor(app, 'counter', 1);
 * counterRef.current += 1;
 * ```
 * @param meta the meta info containing the name
 * @param key the key of the state
 * @param initial the initial value of the state
 * @param store the store containing the state, default to global storage
 */
export function stateFor<T>(meta: Meta, key: StateKey, initial: T, store?: Ref<State>): Ref<T> {
  const namespace = namespaceFor(meta, store);
  const state = refFor(namespace, 'state', Object.freeze({}));
  return refFor(state, key, initial);
}
