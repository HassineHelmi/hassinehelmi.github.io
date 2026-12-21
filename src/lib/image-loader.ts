/**
 * Static-export image loader. Images under /img/ are pre-resized to WebP at the widths below
 * (`/img/<name>-<width>.webp`); next/image picks one per screen through srcset and `sizes`.
 * Anything else is served as it is.
 */
const WIDTHS = [640, 1080, 1920] as const;

/** Images whose source is narrower than the largest width stop at this one. */
const MAX: Record<string, number> = { portrait: 1080, 'deal-hub': 1080 };

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const match = /^\/img\/([\w-]+)\.webp$/.exec(src);
  if (!match) return src;
  const name = match[1];
  const cap = MAX[name] ?? WIDTHS[WIDTHS.length - 1];
  const size = Math.min(WIDTHS.find((w) => w >= width) ?? cap, cap);
  return `/img/${name}-${size}.webp`;
}
