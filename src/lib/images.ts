import type { ImageMetadata } from 'astro';

/**
 * All images migrated from WordPress live in src/assets/uploads/YYYY/MM/…,
 * mirroring /wp-content/uploads/. Data files refer to them by that relative
 * key (e.g. "2025/02/15-yard-1-1.jpg"); this resolves the key to an
 * optimisable ImageMetadata for <Image>/<Picture>.
 */
export const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/uploads/**/*.{jpg,jpeg,png,webp,gif,avif}',
  { eager: true },
);

export function upload(key: string): ImageMetadata {
  const mod = files[`/src/assets/uploads/${key}`];
  if (!mod) throw new Error(`Missing image: src/assets/uploads/${key}`);
  return mod.default;
}
