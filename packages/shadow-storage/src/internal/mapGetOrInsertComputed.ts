interface MapLike {
  get(key: unknown): unknown;
  getOrInsertComputed(key: unknown, compute: () => unknown): unknown;
  has(key: unknown): boolean;
  set(key: unknown, value: unknown): void;
}

export const mapGetOrInsertComputed: <K, V>(map: MapLike, key: K, compute: () => V) => V =
  // eslint-disable-next-line ts/unbound-method
  Boolean(Map.prototype.getOrInsertComputed)
    ? (
        map,
        key,
        compute,
      // eslint-disable-next-line ts/no-unsafe-return
      ) => (map.getOrInsertComputed(key, compute) as any)
    : (map, key, compute) => {
      // eslint-disable-next-line ts/no-non-null-assertion, ts/no-unsafe-return
        if (map.has(key)) return map.get(key)! as any;
        const value = compute();
        map.set(key, value);
        return value;
      };
