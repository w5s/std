export function objectGetOrInsertComputed<R>(hostObject: object, key: string | symbol, create: () => R): R {
  const target = hostObject as Record<string | symbol, unknown>;

  return (target[key] as R | undefined) ?? (target[key] = create());
}
