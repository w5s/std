import { globalFor } from '@w5s/shadow-storage';

import { meta } from '../meta.js';

export type SecretState = WeakMap<object, any>;

export const state = globalFor(
  meta.name,
  (): SecretState => (new WeakMap<object, any>()),
);
