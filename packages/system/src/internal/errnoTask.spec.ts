import { withTask } from '@w5s/task/Testing';
import { describe, expect, it } from 'vitest';

import { anyError } from '../_test/config.js';
import { errnoExceptionHandler } from '../internal/errnoExceptionHandler.js';
import { errnoTask } from '../internal/errnoTask.js';

const expectTask = withTask(expect);

describe(errnoTask, () => {
  it('should transform return value', async () => {
    const original = async () => true;
    const transformed = errnoTask(original);

    const task = transformed();
    await expectTask(task).toResolveAsync(true);
  });
  it('should transform thrown error with errnoExceptionHandler', async () => {
    const original = async () => {
      throw anyError;
    };
    const transformed = errnoTask(original);

    const task = transformed();
    await expectTask(task).toRejectAsync(errnoExceptionHandler(anyError));
  });
});
