import type { FilePath } from '../FilePath.js';

import { FileError } from '../FileError.js';
import { ErrnoException } from './ErrnoException.js';

/**
 * Converts an ErrnoException to a FileError.
 *
 * @param error
 */

export function errnoExceptionHandler(error: unknown): FileError {
  return FileError.hasInstance(error)
    ? error
    : ErrnoException.hasInstance(error)
      ? new FileError({
          cause: error,
          code: error.code,
          errno: error.errno,
          fileErrorType: 'OtherError',
          path: error.path as FilePath,
          syscall: error.syscall,
        })
      : new FileError({
          cause: error,
          code: undefined,
          errno: undefined,
          fileErrorType: 'OtherError',
          path: undefined,
          syscall: undefined,
        });
}
