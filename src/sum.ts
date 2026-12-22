export function sum(a: number, b: number): number {
  if (a < 0 || b < 0) {
    throw new Error("les nombres doivent être positifs");
  }
  return a + b;
}
