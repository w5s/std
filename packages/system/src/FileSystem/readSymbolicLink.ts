import type { Option } from '@w5s/core/Option';
import type { Task } from '@w5s/task/Task';

import type { FileError } from '../FileError.js';
import type { FilePath } from '../FilePath.js';

import { errnoTask } from '../internal/errnoTask.js';
import { NodeFS } from '../internal/NodeFS.js';

/**
 * Reads the contents of the symbolic link referred to by path.
 *
 * @example
 * ```typescript
 * const task = readSymbolicLink(FilePath('/path/to/symlink'));
 * await Task.run(task); // Result.Ok(FilePath('...'))
 * ```
 * @param path The path to the file.
 * @param options The options to use.
 */
export function readSymbolicLink(path: FilePath, options?: readSymbolicLink.Options): Task<FilePath, FileError> {
  return errnoTask(NodeFS.readlink)(path, options) as Task<FilePath, FileError>;
}
export namespace readSymbolicLink {
  export interface Options {
    /**
     * The file encoding
     */
    encoding?: Option<BufferEncoding>;
  }
}
