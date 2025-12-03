export function measure<T>(name: string, fn: () => T): T {
  const start = performance.now();
  const result = fn();
  const end = performance.now();

  const seconds = ((end - start) / 1000).toFixed(3);
  const message = `${name} took ${seconds} seconds`;

  console.log(message);

  return result;
}

export async function measureAsync<T>(
  name: string,
  fn: () => Promise<T>
): Promise<T> {
  const start = performance.now();
  const result = await fn();
  const end = performance.now();

  const seconds = ((end - start) / 1000).toFixed(3);
  const message = `${name} took ${seconds} seconds`;

  console.log(message);

  return result;
}
