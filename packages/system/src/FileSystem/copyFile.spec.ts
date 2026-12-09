import { withTask } from '@w5s/task/Testing';
import { describe, expect, it, vi } from 'vitest';

import { FilePath } from '../FilePath.js';
import { NodeFS } from '../internal/NodeFS.js';
import { copyFile } from './copyFile.js';

describe(copyFile, () => {
  const expectTask = withTask(expect);
  it('should call fs.promises.rename', async () => {
    const copyFileMocked = vi.spyOn(NodeFS, 'copyFile').mockImplementation(() => Promise.resolve(undefined));
    const args = [FilePath('oldPath'), FilePath('newPath')] as const;
    const task = copyFile(...args);
    await expectTask(task).toResolveAsync(undefined);
    expect(copyFileMocked).toHaveBeenCalledWith(...args);
  });
});
