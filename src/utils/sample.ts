export function sample<T>(items: T[], limit: number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const current = copy[i] as T;
    const target = copy[j] as T;
    copy[i] = target;
    copy[j] = current;
  }
  return copy.slice(0, limit);
}
