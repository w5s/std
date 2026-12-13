import type { ObjectLike, Tag } from '@w5s/core-type';

import { nextId } from './internal/nextId.js';
import { state } from './internal/state.js';

/**
 * Type representing a unique object id
 */
export type ObjectId = number & Tag<'ObjectId'>;

/**
 * Type representing values that can have an {@link ObjectId}
 *
 * Alias of {@link ObjectLike}
 */
export type ObjectIdParameter = ObjectLike;

/**
 * Return a unique identifier for an object or function
 *
 * @example
 * ```typescript
 * const object = {};
 * objectId(object);// an integer
 * ```
 * @param objectLike a non literal object
 */
export function objectId(objectLike: ObjectIdParameter): ObjectId {
  const id = state.refs.get(objectLike);
  if (id === undefined) {
    const newId = nextId();
    state.refs.set(objectLike, newId);

    return newId;
  }

  return id;
}
