export type Lang = "en" | "af";
export type T = { en: string; af: string };

export type Item = {
  id: string;
  st: string; // Sesotho
  en: string;
  af: string;
  say: string; // rough pronunciation guide
  note?: T;
  noType?: boolean; // skip typing exercises (e.g. contains "...")
};

export type Grammar = {
  title: T;
  body: T;
  examples?: { st: string; en: string; af: string }[];
};

export type DialogueLine = { who: string; st: string; en: string; af: string };

export type Unit = {
  id: string;
  num: number;
  icon: string;
  title: { st: string; en: string; af: string };
  intro: T;
  items: Item[];
  grammar: Grammar[];
  dialogue: { title: T; lines: DialogueLine[] };
  sentences: { st: string; en: string; af: string }[];
};

export type Course = {
  code: string;
  name: string;
  nameEn: string;
  nameAf: string;
  units: Unit[];
};
