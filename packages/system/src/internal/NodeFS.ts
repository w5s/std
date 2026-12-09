import * as nodeFS from 'node:fs';

export const NodeFS = { ...nodeFS.promises, ...nodeFS.constants };
