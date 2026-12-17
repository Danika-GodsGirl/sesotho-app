export type ItemState = { box: number; due: number; seen: number; right: number; wrong: number };

const DAY = 24 * 60 * 60 * 1000;
const INTERVALS = [0, 1, 3, 7, 14, 30, 60]; // days per box

export function fresh(now = Date.now()): ItemState {
  return { box: 1, due: now + DAY, seen: 1, right: 0, wrong: 0 };
}

export function grade(s: ItemState | undefined, correct: boolean, now = Date.now()): ItemState {
  const cur = s ?? { box: 0, due: now, seen: 0, right: 0, wrong: 0 };
  if (correct) {
    const box = Math.min(cur.box + 1, INTERVALS.length - 1);
    return { ...cur, box, due: now + INTERVALS[box] * DAY, seen: cur.seen + 1, right: cur.right + 1 };
  }
  return { ...cur, box: 0, due: now + 10 * 60 * 1000, seen: cur.seen + 1, wrong: cur.wrong + 1 };
}

export function isDue(s: ItemState, now = Date.now()) {
  return s.due <= now;
}

export function strength(s?: ItemState) {
  if (!s) return 0;
  return Math.min(1, s.box / 5);
}
