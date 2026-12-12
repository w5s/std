import { $globalStorage } from '../$globalStorage.js';
import { Storage } from '../Storage.js';

export function getOrCreateGlobalStorage(hostObject: object): Storage {
  const target = hostObject as Record<string | symbol, unknown>;

  return (target[$globalStorage] as Storage | undefined) ?? (target[$globalStorage] = Storage.create());
}
