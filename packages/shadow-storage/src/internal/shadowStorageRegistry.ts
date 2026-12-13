import type { Storage } from '../Storage.js';

import { globalFor } from '../globalFor.js';
import { $shadowStorageRegistry } from './$shadowStorageRegistry.js';

export const shadowStorageRegistry = globalFor($shadowStorageRegistry, () => new WeakMap<object, Storage>());
