import { Option } from '@w5s/core/Option';
import { describe, expect, it } from 'vitest';

import type { FilePath } from '../FilePath.js';

import { anyErrnoException } from '../_test/config.js';
import { FileError } from '../FileError.js';
import { errnoExceptionHandler } from '../internal/errnoExceptionHandler.js';

describe(errnoExceptionHandler, () => {
  it('should convert anything to "OtherError"', () => {
    expect(errnoExceptionHandler('anything')).toEqual(
      new FileError({
        cause: 'anything',
        code: Option.None,
        errno: Option.None,
        fileErrorType: 'OtherError',
        path: Option.None,
        syscall: Option.None,
      }),
    );
  });
  it('should convert any ErrnoException to "OtherError" and forward properties', () => {
    expect(errnoExceptionHandler(anyErrnoException)).toEqual(
      new FileError({
        cause: anyErrnoException,
        code: anyErrnoException.code,
        errno: anyErrnoException.errno,
        fileErrorType: 'OtherError',
        path: anyErrnoException.path as FilePath,
        syscall: anyErrnoException.syscall,
      }),
    );
  });
});
