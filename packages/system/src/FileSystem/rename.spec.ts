import { withTask } from '@w5s/task/Testing';
import { describe, expect, it, vi } from 'vitest';

import { FilePath } from '../FilePath.js';
import { NodeFS } from '../internal/NodeFS.js';
import { rename } from './rename.js';

describe(rename, () => {
  const expectTask = withTask(expect);
  it('should call fs.promises.rename', async () => {
    const renameMocked = vi.spyOn(NodeFS, 'rename').mockImplementation(() => Promise.resolve(undefined));
    const args = [FilePath('oldPath'), FilePath('newPath')] as const;
    const task = rename(...args);
    await expectTask(task).toResolveAsync(undefined);
    expect(renameMocked).toHaveBeenCalledWith(...args);
  });
});
