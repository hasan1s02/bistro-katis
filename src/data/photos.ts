// Photos in /public/fotos. Each entry is credited on the Impressum page.
// Stock photos from Wikimedia Commons stand in until the restaurant's own photos arrive.
import credits from "./photo-credits.json";

export type PhotoCredit = { file: string; title: string; author: string; license: string; source: string };

export const photoCredits: PhotoCredit[] = credits;

const files = new Set(photoCredits.map((c) => c.file));

/** File name for a photo slot (a dish id or a place like "terrace"), if one exists. */
export function photoFor(name: string): string | undefined {
  const file = `${name}.jpg`;
  return files.has(file) ? file : undefined;
}
