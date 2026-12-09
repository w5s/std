import { Symbol } from '@w5s/core/Symbol';
import { TaskCanceler } from '@w5s/task';
import { withTask } from '@w5s/task/Testing';
import { describe, expect, it, vi } from 'vitest';

import { FilePath } from '../FilePath.js';
import { NodeFS } from '../internal/NodeFS.js';
import { readFile } from './readFile.js';

describe(readFile, () => {
  const expectTask = withTask(expect);

  it('should call fs.promises.readFile', async () => {
    const readFileMocked = vi.spyOn(NodeFS, 'readFile').mockImplementation(async () => 'content');
    const args = [FilePath('myPath'), { encoding: 'utf8' }] as const;
    const task = readFile(...args);
    await expectTask(task).toResolveAsync('content');
    expect(readFileMocked).toHaveBeenCalledWith(
      FilePath('myPath'),
      expect.objectContaining({ encoding: 'utf8' }),
    );
  });

  it('should be cancelable', async () => {
    let aborted = false;
    vi.spyOn(NodeFS, 'readFile').mockImplementation((_file: any, options: any) =>
      new Promise((resolve) => {
        options.signal.addEventListener('abort', () => {
          aborted = true;
          resolve('');
        });
      }));

    const canceler = new TaskCanceler();
    const task = readFile(FilePath('myPath'));
    task[Symbol.run]({
      canceler,
      reject: () => {},
      resolve: () => {},
    });

    canceler.cancel();
    expect(aborted).toBe(true);
  });
});
