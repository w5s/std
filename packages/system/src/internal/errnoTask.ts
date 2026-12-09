import type { Task } from '@w5s/task';

import { from as taskFrom } from '@w5s/task/Task/from';

import type { FileError } from '../FileError.js';

import { errnoExceptionHandler } from './errnoExceptionHandler.js';

export function errnoTask<A extends Array<unknown>, R>(fn: (...args: A) => Promise<R>) {
  return (...args: A): Task<Awaited<R>, FileError> => taskFrom(async ({ reject, resolve }) => {
    try {
      resolve(await fn(...args));
    } catch (error_: unknown) {
      reject(errnoExceptionHandler(error_));
    }
  });
}
