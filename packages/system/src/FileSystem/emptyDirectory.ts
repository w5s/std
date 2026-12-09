import type { Task } from '@w5s/task/Task';

import type { FileError } from '../FileError.js';
import type { FilePath } from '../FilePath.js';

import { errnoTask } from '../internal/errnoTask.js';
import { NodeFS } from '../internal/NodeFS.js';
import { NodePath } from '../internal/NodePath.js';

/**
 * Ensures that a directory is empty. Deletes directory contents if the directory is not empty. If the directory does not exist, it is created. The directory itself is not deleted.
 *
 * @example
 * ```typescript
 * const task = emptyDirectory(FilePath('/path/to/directory'));
 * await Task.run(task);// Will delete directory contents
 * ```
 * @param filePath The directory to empty
 */
export function emptyDirectory(filePath: FilePath): Task<void, FileError> {
  return errnoTask(emptyDirectoryAsync)(filePath);
}

export async function emptyDirectoryAsync(path: string): Promise<void> {
  try {
    const items = await NodeFS.readdir(path);
    await Promise.all(
      items.map((item) =>
        NodeFS.rm(NodePath.join(path, item), {
          force: true,
          recursive: true,
        })),
    );
  } catch {
    await NodeFS.mkdir(path, { recursive: true });
  }
}
