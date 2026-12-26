'use client';

import { useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  ChartColumn,
  Check,
  Cloud,
  Expand,
  Fingerprint,
  Github,
  Monitor,
  Server,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { GlassButton } from './liquid-glass/glass-button';
import { GlassCard } from './liquid-glass/glass-card';
import { useTranslation } from '../context/LanguageContext';
import type { CaseFeature, CaseStudy, Localized, Shot, SurfaceIcon } from '../data/case-studies/types';
import { Chip, Eyebrow, Highlight, Orb, Reveal } from './ui';
import { containerClass } from './styles';

const ScreenshotViewer = dynamic(() => import('./screenshot-viewer'), { ssr: false });

const ICONS: Record<SurfaceIcon, typeof Monitor> = {
  web: Monitor,
  api: Server,
  mobile: Smartphone,
  infra: Cloud,
  device: Fingerprint,
  ai: Sparkles,
  chart: ChartColumn,
};

type OpenShot = (shot: Shot, title: string) => void;

const pad = (n: number) => String(n).padStart(2, '0');

/** A screenshot that opens full size. Transparent composites keep their own shape and shadow. */
function ShotButton({ shot, title, sizes, onOpen }: { shot: Shot; title: string; sizes: string; onOpen: OpenShot }) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      onClick={() => onOpen(shot, title)}
      aria-label={`${t('CaseStudy.open')}: ${title}`}
      className="group/shot relative block w-full cursor-zoom-in rounded-[18px] transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
    >
      <Image
        src={shot.src}
        alt={title}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        className="h-auto w-full drop-shadow-[0_24px_40px_rgb(30_27_75/0.16)] dark:drop-shadow-[0_24px_40px_rgb(0_0_0/0.55)]"
      />
      <span
        aria-hidden
        className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur transition-opacity group-hover/shot:opacity-100 group-focus-visible/shot:opacity-100 [&_svg]:size-4"
      >
        <Expand />
      </span>
    </button>
  );
}

function Points({ points, l }: { points: Localized[]; l: (s: Localized) => string }) {
  if (!points.length) return null;
  return (
    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
      {points.map((point) => (
        <li key={point.en} className="flex gap-3 text-[15px] leading-snug text-muted-foreground">
          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-text" />
          {l(point)}
        </li>
      ))}
    </ul>
  );
}

/** Admin screens: copy above, the screenshot across the whole column, what it covers below. */
function WideFeature({
  feature,
  index,
  l,
  onOpen,
}: {
  feature: CaseFeature;
  index: number;
  l: (s: Localized) => string;
  onOpen: OpenShot;
}) {
  const title = l(feature.title);
  const pair = feature.images.length > 1;
  return (
    <article className="border-t border-border pt-10 sm:pt-14">
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-10">
        <Reveal className="flex items-baseline gap-4 lg:col-span-5">
          <span className="font-serif text-3xl leading-none text-accent-text italic sm:text-4xl">{pad(index + 1)}</span>
          <h3 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{title}</h3>
        </Reveal>
        <Reveal delay={80} as="p" className="text-lg leading-relaxed text-muted-foreground lg:col-span-7">
          {l(feature.body)}
        </Reveal>
      </div>

      <div className={`mt-8 sm:mt-10 ${pair ? 'grid gap-6 sm:grid-cols-2 lg:gap-10' : ''}`}>
        {feature.images.map((shot) => (
          <div key={shot.src} className={pair ? '' : 'mx-auto'} style={pair ? undefined : { maxWidth: shot.width }}>
            <ShotButton
              shot={shot}
              title={title}
              onOpen={onOpen}
              sizes={
                pair ? '(min-width: 1280px) 37rem, (min-width: 640px) 50vw, 100vw' : '(min-width: 1280px) 76rem, 100vw'
              }
            />
          </div>
        ))}
      </div>

      <div className="mt-8 sm:mt-10">
        <Points points={feature.points} l={l} />
      </div>
    </article>
  );
}

/** Features with no screenshot: a card each, two per row. */
function TextFeature({ feature, index, l }: { feature: CaseFeature; index: number; l: (s: Localized) => string }) {
  return (
    <Reveal
      as="li"
      delay={(index % 2) * 80}
      className="flex flex-col rounded-3xl border border-border bg-white/70 p-6 sm:p-8 dark:bg-white/[0.04]"
    >
      <span className="font-serif text-3xl leading-none text-accent-text italic">{pad(index + 1)}</span>
      <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">{l(feature.title)}</h3>
      <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground">{l(feature.body)}</p>
      {feature.points.length ? (
        <ul className="mt-6 space-y-3 border-t border-border pt-6">
          {feature.points.map((point) => (
            <li key={point.en} className="flex gap-3 text-[15px] leading-snug text-muted-foreground">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-text" />
              {l(point)}
            </li>
          ))}
        </ul>
      ) : null}
    </Reveal>
  );
}

/** Phone composites: the picture and its copy side by side, alternating. */
function SideFeature({
  feature,
  index,
  l,
  onOpen,
}: {
  feature: CaseFeature;
  index: number;
  l: (s: Localized) => string;
  onOpen: OpenShot;
}) {
  const title = l(feature.title);
  const flipped = index % 2 === 1;
  return (
    <article className="grid items-center gap-8 border-t border-border pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-7 ${flipped ? 'lg:order-2' : ''}`}>
        {feature.images.map((shot) => (
          <ShotButton
            key={shot.src}
            shot={shot}
            title={title}
            onOpen={onOpen}
            sizes="(min-width: 1024px) 44rem, 100vw"
          />
        ))}
      </div>
      <Reveal className={`lg:col-span-5 ${flipped ? 'lg:order-1' : ''}`}>
        <span className="font-serif text-3xl leading-none text-accent-text italic sm:text-4xl">{pad(index + 1)}</span>
        <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{l(feature.body)}</p>
        {feature.points.length ? (
          <div className="mt-6">
            <Points points={feature.points} l={l} />
          </div>
        ) : null}
      </Reveal>
    </article>
  );
}

function ExternalButton({ href, children, accent = false }: { href: string; children: ReactNode; accent?: boolean }) {
  return (
    <GlassButton
      asChild
      size="md"
      material={accent ? 'tinted' : 'clear'}
      className={accent ? 'bg-accent text-white' : ''}
      icon={<ArrowUpRight aria-hidden />}
    >
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    </GlassButton>
  );
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const { t, language } = useTranslation();
  const l = (s: Localized) => s[language];
  const [shot, setShot] = useState<{ src: string; title: string } | null>(null);
  // Mounted on first open, then kept so the pane can animate out.
  const [viewer, setViewer] = useState<'closed' | 'open' | 'idle'>('idle');
  const open: OpenShot = (next, title) => {
    setShot({ src: next.src, title });
    setViewer('open');
  };
  const { links } = study;

  return (
    <main id="main">
      {/* Hero */}
      <section id="home" className="relative isolate overflow-x-clip pt-28 pb-16 sm:pt-36 sm:pb-24">
        <Orb color={1} className="-z-10 -top-48 -left-40 size-[34rem] sm:size-[44rem]" />
        <Orb color={3} className="-z-10 top-[28rem] -right-48 size-[30rem] sm:size-[40rem]" />

        <div className={containerClass}>
          <Reveal>
            <Eyebrow index={study.index}>
              {t('CaseStudy.eyebrow')} · {l(study.type)}
            </Eyebrow>
          </Reveal>
          <Reveal
            delay={60}
            as="h1"
            className="mt-6 text-[clamp(3.25rem,12vw,9.5rem)] leading-[0.88] font-semibold tracking-[-0.06em]"
          >
            {study.title}
            <span className="text-accent">.</span>
          </Reveal>

          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
            <Reveal
              delay={120}
              as="p"
              className="font-serif text-2xl leading-snug text-muted-foreground italic sm:text-3xl lg:col-span-7"
            >
              {l(study.tagline)}
            </Reveal>
            <Reveal delay={180} className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
              {links.demo ? (
                <ExternalButton href={links.demo} accent>
                  {t('CaseStudy.demo')}
                </ExternalButton>
              ) : null}
              {links.site ? <ExternalButton href={links.site}>{t('CaseStudy.site')}</ExternalButton> : null}
              {links.appStore ? <ExternalButton href={links.appStore}>{t('CaseStudy.appStore')}</ExternalButton> : null}
              {links.playStore ? (
                <ExternalButton href={links.playStore}>{t('CaseStudy.playStore')}</ExternalButton>
              ) : null}
              {links.github ? (
                <ExternalButton href={links.github}>
                  <Github aria-hidden />
                  GitHub
                </ExternalButton>
              ) : null}
            </Reveal>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4 lg:mt-14">
            {study.facts.map((fact) => (
              <div key={fact.label.en} className="bg-background px-4 py-4 sm:px-5">
                <dt className="font-mono text-[10px] tracking-[0.2em] text-subtle-foreground uppercase">
                  {l(fact.label)}
                </dt>
                <dd className="mt-1.5 text-sm font-medium sm:text-base">{l(fact.value)}</dd>
              </div>
            ))}
          </dl>

          <GlassCard blur={6} tint={0.45} className="mt-10 rounded-[30px] p-2 sm:mt-14 sm:p-2.5">
            <Image
              src={study.cover.src}
              alt={`${study.title} — ${l(study.type)}`}
              width={study.cover.width}
              height={study.cover.height}
              sizes="(min-width: 1280px) 76rem, 100vw"
              priority
              className="h-auto w-full rounded-[22px]"
            />
          </GlassCard>
        </div>
      </section>

      {/* Overview and numbers */}
      <section aria-labelledby="overview" className="py-16 sm:py-24">
        <div className={`${containerClass} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow index="01">{study.title}</Eyebrow>
            </Reveal>
            <Reveal delay={60} as="h2" className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              <span id="overview">{l(study.overview.title)}</span>
            </Reveal>
          </div>
          <div className="space-y-6 lg:col-span-8">
            <Reveal as="p" className="text-2xl leading-snug tracking-[-0.015em] sm:text-3xl">
              <Highlight text={l(study.intro)} />
            </Reveal>
            {study.overview.body.map((paragraph, i) => (
              <Reveal
                key={paragraph.en}
                delay={60 * (i + 1)}
                as="p"
                className="text-lg leading-relaxed text-muted-foreground"
              >
                <Highlight text={l(paragraph)} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className={`${containerClass} mt-14 sm:mt-20`}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-y border-border py-10 lg:grid-cols-4">
            {study.numbers.map((item) => (
              <div key={item.label.en}>
                <dt className="sr-only">{l(item.label)}</dt>
                <dd>
                  <span className="block text-5xl font-semibold tracking-[-0.05em] sm:text-6xl">{item.value}</span>
                  <span aria-hidden className="mt-2 block max-w-[16rem] text-sm text-muted-foreground">
                    {l(item.label)}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Platform */}
      <section aria-labelledby="platform" className="relative isolate overflow-x-clip py-16 sm:py-24">
        <Orb color={4} className="-z-10 top-10 left-1/3 size-[30rem] opacity-70" />
        <div className={containerClass}>
          <Reveal>
            <Eyebrow index="02">{l(study.platform.summary)}</Eyebrow>
          </Reveal>
          <Reveal delay={60} as="h2" className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
            <span id="platform">{l(study.platform.title)}</span>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {study.platform.parts.map((part, i) => {
              const Icon = ICONS[part.icon];
              return (
                <Reveal
                  as="li"
                  key={part.name.en}
                  delay={i * 60}
                  className="flex flex-col rounded-3xl border border-border bg-white/70 p-6 dark:bg-white/[0.04]"
                >
                  <span className="grid size-11 place-items-center rounded-2xl bg-accent/10 text-accent-text [&_svg]:size-5">
                    <Icon aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em]">{l(part.name)}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">{l(part.body)}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {part.stack.map((tech) => (
                      <Chip key={tech}>{tech}</Chip>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Chapters */}
      {study.chapters.map((chapter, c) => {
        const Icon = ICONS[chapter.icon];
        const Feature = chapter.strip ? SideFeature : WideFeature;
        return (
          <section
            key={chapter.id}
            id={chapter.id}
            aria-labelledby={`${chapter.id}-title`}
            className="relative isolate overflow-x-clip py-16 sm:py-24"
          >
            <div className={containerClass}>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <Reveal>
                    <Eyebrow index={pad(c + 3)}>
                      <Icon aria-hidden className="size-3.5" />
                    </Eyebrow>
                  </Reveal>
                  <Reveal delay={60} as="h2" className="mt-5 text-5xl font-semibold tracking-[-0.045em] sm:text-7xl">
                    <span id={`${chapter.id}-title`}>{l(chapter.title)}</span>
                  </Reveal>
                </div>
                <Reveal
                  delay={120}
                  as="p"
                  className="max-w-sm font-serif text-2xl leading-tight text-muted-foreground italic"
                >
                  {l(chapter.summary)}
                </Reveal>
              </div>

              {chapter.strip ? (
                <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pt-2 pb-6 [scrollbar-width:none] sm:-mx-8 sm:mt-14 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
                  {chapter.strip.map((item) => (
                    <li key={item.src} className="w-[44%] shrink-0 snap-start sm:w-[27%] lg:w-auto">
                      <figure>
                        <Image
                          src={item.src}
                          alt={l(item.label)}
                          width={319}
                          height={642}
                          sizes="(min-width: 1024px) 13rem, 44vw"
                          className="mx-auto h-auto w-full max-w-[15rem] drop-shadow-[0_18px_26px_rgb(30_27_75/0.18)] dark:drop-shadow-[0_18px_26px_rgb(0_0_0/0.55)]"
                        />
                        <figcaption className="mt-4 text-center text-[15px] font-semibold tracking-[-0.01em]">
                          {l(item.label)}
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              ) : null}

              {chapter.features.every((feature) => !feature.images.length) ? (
                <ul className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:gap-6">
                  {chapter.features.map((feature, i) => (
                    <TextFeature key={feature.title.en} feature={feature} index={i} l={l} />
                  ))}
                </ul>
              ) : (
                <div className="mt-12 space-y-16 sm:mt-16 sm:space-y-24">
                  {chapter.features.map((feature, i) => (
                    <Feature key={feature.title.en} feature={feature} index={i} l={l} onOpen={open} />
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* Releases */}
      {study.releases ? (
        <section aria-labelledby="releases" className="py-16 sm:py-24">
          <div className={`${containerClass} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <Eyebrow index={pad(study.chapters.length + 3)}>{l(study.releases.summary)}</Eyebrow>
                </Reveal>
                <Reveal delay={60} as="h2" className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                  <span id="releases">{l(study.releases.title)}</span>
                </Reveal>
              </div>
            </div>
            <ol className="lg:col-span-8">
              {study.releases.items.map((release) => (
                <li
                  key={release.version}
                  className="grid gap-3 border-t border-border py-6 first:border-t-0 first:pt-0 sm:grid-cols-[7rem_1fr] sm:gap-6"
                >
                  <span className="h-fit w-fit rounded-full border border-border px-3 py-1 font-mono text-xs tabular-nums">
                    v{release.version}
                  </span>
                  <ul className="space-y-2">
                    {release.notes.map((note) => (
                      <li key={note.en} className="text-[15px] leading-relaxed text-muted-foreground">
                        {l(note)}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* Outro */}
      <section className="relative isolate overflow-x-clip pt-8 pb-24 sm:pb-32">
        <div className={containerClass}>
          <div className="relative isolate overflow-hidden rounded-[36px] border border-border bg-white px-6 py-14 text-center sm:px-12 sm:py-20 dark:bg-[#0b0b10]">
            <Orb color={2} className="-z-10 -top-32 -left-24 size-[26rem]" />
            <Orb color={5} className="-z-10 -right-24 -bottom-32 size-[26rem]" />
            <Reveal as="h2" className="mx-auto max-w-3xl text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
              {t('CaseStudy.outro')}
            </Reveal>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <GlassButton asChild size="lg" icon={<ArrowLeft aria-hidden />} iconPosition="start">
                <Link href="/#work">{t('CaseStudy.next')}</Link>
              </GlassButton>
              <GlassButton
                asChild
                size="lg"
                material="tinted"
                className="bg-accent text-white"
                icon={<ArrowUpRight aria-hidden />}
              >
                <Link href="/#contact">{t('CaseStudy.contact')}</Link>
              </GlassButton>
            </div>
          </div>
        </div>
      </section>

      {viewer !== 'idle' && shot ? (
        <ScreenshotViewer
          open={viewer === 'open'}
          onOpenChange={(next) => setViewer(next ? 'open' : 'closed')}
          title={`${study.title} · ${shot.title}`}
          src={shot.src}
          alt={shot.title}
        />
      ) : null}
    </main>
  );
}
