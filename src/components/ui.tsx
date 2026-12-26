'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { GlassLayer, followGlass } from './liquid-glass/glass-layer';

type OrbProps = {
  color: 1 | 2 | 3 | 4 | 5;
  className?: string;
  style?: CSSProperties;
};

/** A soft disc of colour: the material the glass bends. */
export function Orb({ color, className = '', style }: OrbProps) {
  return (
    <span
      aria-hidden
      className={`orb ${className}`}
      style={{ '--c': `var(--orb-${color})`, ...style } as CSSProperties}
    />
  );
}

/** A pill of clear glass that holds other controls: the nav, the dock, a row of links. */
export function GlassBar({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-glass-host=""
      className={`relative rounded-full border border-black/10 bg-white/60 p-1 backdrop-blur-md dark:border-white/15 dark:bg-white/10 ${className}`}
    >
      <GlassLayer material="clear" tint={0.35} blur={2} swell={false} optics={{ dark: { tint: 0.4 } }} />
      {children}
    </div>
  );
}

/** A round or pill button inside a GlassBar. */
export const barItemClass =
  'inline-flex h-10 min-w-10 cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors hover:bg-current/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg]:size-4 [&_svg]:shrink-0';

let shared: IntersectionObserver | null = null;

/** One observer for every Reveal on the page. */
function revealObserver() {
  shared ??= new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const node = entry.target as HTMLElement;
        node.dataset.reveal = 'in';
        observer.unobserve(node);
        // Glass inside moves with the rise: keep it measured until it settles.
        if (node.querySelector('[data-glass-host]')) {
          followGlass(node);
          node.addEventListener('animationend', () => followGlass(node), { once: true });
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  return shared;
}

/** Fades and lifts its children in once they scroll into view. Text only: glass measures itself. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'li';
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = revealObserver();
    observer.observe(node);
    return () => observer.unobserve(node);
  }, []);

  return (
    <Tag
      // @ts-expect-error -- one ref type for the few tags allowed above
      ref={ref}
      data-reveal=""
      className={className}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

export function Eyebrow({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
      <span className="text-accent-text">{index}</span>
      <span aria-hidden className="h-px w-8 bg-current opacity-40" />
      {children}
    </p>
  );
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  summary,
}: {
  index: string;
  eyebrow: string;
  title: string;
  summary?: string;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <Reveal>
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={80} as="h2" className="mt-5 text-5xl font-semibold tracking-[-0.045em] sm:text-7xl">
          {title}
        </Reveal>
      </div>
      {summary ? (
        <Reveal delay={160} as="p" className="max-w-xs font-serif text-2xl leading-tight text-muted-foreground italic">
          {summary}
        </Reveal>
      ) : null}
    </div>
  );
}

/** A small pill of text on glass: inherits the card's tone. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-7 items-center rounded-full border border-current/15 px-3 text-xs font-medium whitespace-nowrap opacity-90">
      {children}
    </span>
  );
}

/**
 * Renders copy with **keywords** marked in it: each one bold, in the page's ink, on a
 * highlighter stroke of the accent colour.
 */
export function Highlight({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong
            key={i}
            className="box-decoration-clone bg-[linear-gradient(transparent_58%,color-mix(in_oklab,var(--accent)_30%,transparent)_58%)] font-semibold text-foreground"
          >
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
