/**
 * Static-export image loader. Images under /img/ are pre-resized to WebP, one file per width
 * bucket (`/img/<name>-<bucket>.webp`, the file at most that wide); next/image picks one per
 * screen through srcset and `sizes`. Anything else is served as it is.
 */
const DEFAULT = [640, 1080, 1920];

/** Buckets for images that do not have the default set (first match wins). */
const BUCKETS: Array<[RegExp, number[]]> = [
  [/^iron-school-app-/, [640]],
  [/^iron-school-admin-(students|results|analytics|communication|users)$/, [640, 1080, 1280]],
  [/^(portrait|deal-hub|iron-school-(timetables|exams|payments|admin-mobile|mobile-[\w-]+))$/, [640, 1080]],
  [/^iron-erp-(daily|schedule)$/, [640, 1080, 1280]],
  [/^iron-erp-(?!cover$|dash-sales$)[\w-]+$/, [640, 1080]],
];

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const match = /^\/img\/([\w-]+)\.webp$/.exec(src);
  if (!match) return src;
  const name = match[1];
  const buckets = BUCKETS.find(([pattern]) => pattern.test(name))?.[1] ?? DEFAULT;
  const size = buckets.find((bucket) => bucket >= width) ?? buckets[buckets.length - 1];
  return `/img/${name}-${size}.webp`;
}
