import type { Task } from '@w5s/task/Task';

import { from as taskFrom } from '@w5s/task/Task/from';

import type { FileError } from './FileError.js';
import type { FilePath } from './FilePath.js';

import { errnoTaskSync } from './internal/errnoTaskSync.js';

/**
 * @namespace
 */
export const Process = {
  /**
   * Exits the process with the specified exit `code`.
   *
   * @example
   * ```typescript
   * const exitTask = Process.exit(0);
   * Task.run(exitTask);// Will exit program with code 0
   * ```
   * @param code the exit code
   */
  exit(code: number): Task<never, never> {
    return taskFrom(({ resolve }) => resolve(process.exit(code)));
  },

  /**
   * Returns the current working directory of the process
   *
   * @example
   * ```typescript
   * const task = Process.getCurrentDirectory();
   * Task.run(task);// Result.Ok(FilePath('current/working/directory'))
   * ```
   */
  getCurrentDirectory(): Task<FilePath, never> {
    return taskFrom(({ resolve }) => resolve(process.cwd() as FilePath));
  },

  /**
   * Sets the current working directory of the process or rejects an error if doing so fails (for instance, if the specified `directory` does not exist).
   *
   * @example
   * ```typescript
   * const task = Process.setCurrentDirectory(FilePath('other/directory'));
   * Task.run(task);// Result.Ok(undefined)
   * ```
   * @param directory the directory to set as the current working directory
   */
  setCurrentDirectory(directory: FilePath): Task<void, FileError> {
    // eslint-disable-next-line ts/unbound-method
    return errnoTaskSync(process.chdir)(directory);
  },
};
