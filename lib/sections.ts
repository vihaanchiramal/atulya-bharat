/**
 * Friendlier names and a colour for each of the nine sections.
 *
 * The formal section titles in the content ("Food, Agriculture and Natural
 * Produce") are right for a contents page and wrong for a menu, so the menu
 * uses `menu` and the page headings use the real title.
 *
 * Every colour clears 4.5:1 against the cream ground, so it can carry text
 * rather than only decoration. Colour is never the only signal — the section
 * name always sits beside it.
 */
export type SectionMeta = {
  menu: string;
  colour: string;
  tint: string;      // the same hue, faint, for backgrounds
  blurb: string;
};

export const SECTIONS: Record<number, SectionMeta> = {
  1:  { menu: "Food & Produce",       colour: "#B4552A", tint: "#F6EDE6",
        blurb: "What India eats, grows and drinks." },
  2:  { menu: "Craft & Cloth",        colour: "#35548A", tint: "#EAEEF5",
        blurb: "Weaving, embroidery, metal, stone and gems." },
  3:  { menu: "Painting",             colour: "#9B3A5C", tint: "#F5EAEE",
        blurb: "Folk, courtly and ritual painting traditions." },
  4:  { menu: "Stage & Screen",       colour: "#9A6520", tint: "#F6F0E4",
        blurb: "Dance, music, instruments, theatre and cinema." },
  5:  { menu: "Places & Monuments",   colour: "#3A6076", tint: "#EAEFF3",
        blurb: "Temples, forts, palaces, heritage and pilgrimage." },
  6:  { menu: "Science & Invention",  colour: "#2C6A61", tint: "#E8F1EF",
        blurb: "Mathematics, astronomy, medicine and engineering." },
  7:  { menu: "Words & Writing",      colour: "#74642B", tint: "#F3F1E5",
        blurb: "Scripts, writers, poets and the great texts." },
  9:  { menu: "Land & Journeys",      colour: "#3D6639", tint: "#EBF1EA",
        blurb: "Wildlife, natural wonders and the railways." },
  10: { menu: "History & Traditions", colour: "#8A3A33", tint: "#F4EAE9",
        blurb: "Dynasties, festivals, sport and games." },
};

export const sectionMeta = (n: number): SectionMeta =>
  SECTIONS[n] ?? { menu: "Other", colour: "#6B6256", tint: "#F1EEE7", blurb: "" };
