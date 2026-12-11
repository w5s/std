import { globalStorage } from './globalStorage.js';
import { shadowStorageGetterFor } from './shadowStorageGetterFor.js';

const getGlobalValue = shadowStorageGetterFor(globalStorage);

/**
 * Return a new global value from {@link globalStorage} if not previously set.
 * This is handful when using hot module reload.
 *
 * @example
 * ```typescript
 * const myModuleState = globalFor('@my-org/my-module', () => ({ foo: true }));
 * const mySymbolState = globalFor(Symbol.for('@my-org/my-module'), () => ({ bar: true }));
 * ```
 * @param key the value key
 * @param initialValue the value initializer
 */
export function globalFor<Value>(key: unknown, initialValue: () => Value): Value {
  return getGlobalValue(key, initialValue);
}
