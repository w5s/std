import type { Ref } from '@w5s/core/Ref';

import type { ConfigurationRef } from './ConfigurationRef.js';
import type { Meta } from './meta.js';
import type { State } from './State.js';

import { namespaceFor } from './namespaceFor.js';
import { refFor } from './refFor.js';

/**
 *
 * @example
 * ```typescript
 * const app = { name: 'my-app' };
 * const configRef = configurationFor(app, { mode: 'light', retries: 3 });
 * configRef.update({ retries: 4 });
 * console.log(configRef.current); // { mode: 'light', retries: 4 }
 * ```
 * @param meta
 * @param initial
 * @param store
 */
export function configurationFor<Configuration>(
  meta: Meta,
  initial: Configuration,
  store?: Ref<State>,
): ConfigurationRef<Configuration> {
  const namespace = namespaceFor(meta, store);
  const configuration = refFor(namespace, 'configuration', initial);

  function modify(fn: (current: Configuration) => Configuration): void {
    configuration.current = fn(configuration.current);
  }

  function update(patch: Partial<Configuration>) {
    configuration.current = { ...configuration.current, ...patch };
  }

  function get<Key extends keyof Configuration>(key: Key): Configuration[Key] {
    return configuration.current[key];
  }

  return Object.assign(configuration, {
    get,
    initial,
    modify,
    update,
  });
}
