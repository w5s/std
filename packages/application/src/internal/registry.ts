import type { Ref } from '@w5s/core/Ref';

import { globalFor } from '@w5s/shadow-storage';

import type { StateKey } from '../StateKey.js';

import { meta } from '../meta.js';

export const registry = globalFor(meta.name + '/refForRegistry', () => new WeakMap<object, Map<StateKey, Ref<unknown>>>());
