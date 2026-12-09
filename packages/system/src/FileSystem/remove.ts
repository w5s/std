import type { Task } from '@w5s/task/Task';
import type * as nodeFS from 'node:fs';

import type { FileError } from '../FileError.js';
import type { FilePath } from '../FilePath.js';

import { errnoTask } from '../internal/errnoTask.js';
import { NodeFS } from '../internal/NodeFS.js';

/**
 * Removes files and directories (modeled on the standard POSIX `rm` utility).
 *
 * @example
 * ```typescript
 * const task = remove(FilePath('/path/to/file.txt'));
 * Task.run(task);
 * ```
 * @param filePath The path to the file to be removed.
 * @param options The options to be used when removing the file.
 */
export function remove(filePath: FilePath, options?: remove.Options): Task<void, FileError> {
  return errnoTask(NodeFS.rm)(filePath, options);
}
export namespace remove {
  export type Options = nodeFS.RmOptions;
}
