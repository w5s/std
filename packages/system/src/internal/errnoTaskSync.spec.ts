import { withTask } from '@w5s/task/Testing';
import { describe, expect, it } from 'vitest';

import { anyError } from '../_test/config.js';
import { errnoExceptionHandler } from '../internal/errnoExceptionHandler.js';
import { errnoTaskSync } from '../internal/errnoTaskSync.js';

const expectTask = withTask(expect);

describe(errnoTaskSync, () => {
  it('should transform return value', () => {
    const original = () => true;
    const transformed = errnoTaskSync(original);

    const task = transformed();
    expectTask(task).toResolveSync(true);
  });
  it('should transform thrown error with errnoExceptionHandler', () => {
    const original = () => {
      throw anyError;
    };
    const transformed = errnoTaskSync(original);

    const task = transformed();
    expectTask(task).toRejectSync(errnoExceptionHandler(anyError));
  });
});
