import type { Task } from '@w5s/task';

import { from as taskFrom } from '@w5s/task/Task/from';

import type { FileError } from '../FileError.js';

import { errnoExceptionHandler } from './errnoExceptionHandler.js';

export function errnoTaskSync<A extends Array<unknown>, R>(fn: (...args: A) => R) {
  return (...args: A): Task<R, FileError> => taskFrom(({ reject, resolve }) => {
    try {
      resolve(fn(...args));
    } catch (error_: unknown) {
      reject(errnoExceptionHandler(error_));
    }
  });
}
