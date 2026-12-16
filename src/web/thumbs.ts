// Small copies of posters for lists (ADR-051). A list of thirty collections must not fetch thirty 1000 × 1500 posters,
// so each is resized once to the width asked for and kept in memory. The keys include what the poster is (its address,
// file or revision), so a changed poster is a new entry and the old one ages out.
import { loadSharp } from '../overlays/render.js';

export type Image = { bytes: Uint8Array; type: string };

/** The widths a page may ask for, in CSS pixels × 2 for sharp screens. Anything else is refused, so the cache stays small. */
export const THUMB_WIDTHS = [96, 192, 320] as const;
export const isThumbWidth = (w: number): w is (typeof THUMB_WIDTHS)[number] => (THUMB_WIDTHS as readonly number[]).includes(w);

const MAX = 400;
const kept = new Map<string, Promise<Image | null>>();

/** A WebP copy of an image, `width` pixels wide. `load` is only called when the copy isn't already kept. */
export function thumb(key: string, width: number, load: () => Promise<Image | null>): Promise<Image | null> {
  const k = `${width}:${key}`;
  const hit = kept.get(k);
  if (hit) {
    // Most recently used last, so the oldest is the first to go.
    kept.delete(k);
    kept.set(k, hit);
    return hit;
  }
  const made = (async (): Promise<Image | null> => {
    const src = await load();
    if (!src) return null;
    const sharp = await loadSharp();
    const bytes = await sharp(src.bytes).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
    return { bytes: new Uint8Array(bytes), type: 'image/webp' };
  })();
  kept.set(k, made);
  // A failure (an address that's down, say) isn't kept: the next page tries again.
  made.then((v) => { if (!v) kept.delete(k); }, () => kept.delete(k));
  if (kept.size > MAX) kept.delete(kept.keys().next().value!);
  return made;
}
