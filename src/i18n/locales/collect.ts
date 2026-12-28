/** Turns an import.meta.glob of `<namespace>.<lang>.json` files into { namespace: data }. */
export function collect(modules: Record<string, unknown>): Record<string, object> {
  const namespaces: Record<string, object> = {};
  for (const [file, data] of Object.entries(modules)) {
    const ns = file.split('/').pop()!.split('.')[0];
    namespaces[ns] = data as object;
  }
  return namespaces;
}
