import type { Item, Unit } from "./content/types";

export const PART_SIZE = 6;

export function unitParts(u: Unit): Item[][] {
  const parts: Item[][] = [];
  for (let i = 0; i < u.items.length; i += PART_SIZE) parts.push(u.items.slice(i, i + PART_SIZE));
  // avoid a tiny last part
  if (parts.length > 1 && parts[parts.length - 1].length < 3) {
    const last = parts.pop()!;
    parts[parts.length - 1].push(...last);
  }
  return parts;
}

/** total lessons in a unit = word parts + 1 final (sentences & conversation) */
export function lessonCount(u: Unit) {
  return unitParts(u).length + 1;
}
