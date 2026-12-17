export function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[’‘`]/g, "'")
    .replace(/[?!.,;:"“”()]/g, " ")
    .replace(/\.\.\./g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function lev(a: string, b: string) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}

/** "exact" | "close" (small typo) | "wrong" */
export function checkAnswer(given: string, expected: string): "exact" | "close" | "wrong" {
  const g = normalize(given), e = normalize(expected);
  if (!g) return "wrong";
  if (g === e) return "exact";
  const dist = lev(g, e);
  const allowed = e.length >= 12 ? 2 : e.length >= 5 ? 1 : 0;
  return dist <= allowed ? "close" : "wrong";
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
