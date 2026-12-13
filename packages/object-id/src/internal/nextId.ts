import type { ObjectId } from '../objectId.js';

import { state } from './state.js';

export function nextId(): ObjectId {
  const returnValue = state.currentId;
  state.currentId = (returnValue + 1) as ObjectId;
  return returnValue;
}
