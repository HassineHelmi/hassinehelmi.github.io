'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Expand, Github } from 'lucide-react';
import { GlassButton } from './liquid-glass/glass-button';
import { GlassCard } from './liquid-glass/glass-card';
import { useTranslation } from '../context/LanguageContext';
import { getProjects, type Project } from '../data/data';
import { Chip, Highlight, Orb, Reveal, SectionHeader } from './ui';
import { containerClass } from './styles';

const ScreenshotViewer = dynamic(() => import('./screenshot-viewer'), { ssr: false });

const ORBS: Array<[1 | 2 | 3 | 4 | 5, 1 | 2 | 3 | 4 | 5]> = [
  [1, 3],
  [4, 2],
  [5, 1],
  [3, 4],
];

/**
 * The screenshot in a window of glass. Hovering pans down a tall capture; the button opens it whole,
 * or, for a project with a case study, the whole picture leads to it.
 */
function Showcase({ project, index }: { project: Project; index: number }) {
  const { t } = useTranslation();
  const [a, b] = ORBS[index % ORBS.length];
  // Mounted on first open, then kept so the pane can animate out.
  const [viewer, setViewer] = useState<'closed' | 'open' | 'idle'>('idle');
  const alt = `${project.title} — ${project.type}`;

  return (
    <div className="relative isolate">
      <Orb color={a} className="-z-10 -top-24 -left-24 size-[28rem] sm:size-[36rem]" />
      <Orb color={b} className="-z-10 -right-24 -bottom-24 size-[24rem] sm:size-[32rem]" />

      <GlassCard blur={6} tint={0.45} className="group rounded-[30px] p-2 sm:p-2.5">
        {/* Window chrome */}
        <div className="flex items-center gap-3 px-3 pt-1.5 pb-3">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="mx-auto truncate rounded-full bg-current/[0.07] px-3 py-1 font-mono text-[11px] opacity-70">
            {project.slug}.app
          </span>
          <span aria-hidden className="w-[46px]" />
        </div>

        <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] bg-white">
          {project.caseStudy ? (
            <Link
              href={project.caseStudy}
              aria-label={`${t('Projects.labels.caseStudy')}: ${project.title}`}
              className="absolute inset-0 z-10 rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
          ) : null}

          {project.screenshot ? (
            <Image
              src={project.screenshot}
              alt={alt}
              width={1600}
              height={1200}
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="size-full object-cover object-top transition-[object-position] duration-[5s] ease-in-out group-hover:object-bottom motion-reduce:transition-none"
            />
          ) : null}

          {project.caseStudy ? (
            <span
              aria-hidden
              className="pointer-events-none absolute right-3 bottom-3 z-20 inline-flex h-9 items-center gap-2 rounded-full bg-black/70 px-4 text-sm font-medium text-white backdrop-blur transition-transform group-hover:translate-x-[-2px]"
            >
              {t('Projects.labels.caseStudy')}
              <ArrowRight className="size-4" />
            </span>
          ) : project.screenshot ? (
            <div className="absolute right-3 bottom-3">
              <GlassButton size="sm" icon={<Expand aria-hidden />} onClick={() => setViewer('open')}>
                {t('Projects.labels.expand')}
              </GlassButton>
              {viewer !== 'idle' ? (
                <ScreenshotViewer
                  open={viewer === 'open'}
                  onOpenChange={(open) => setViewer(open ? 'open' : 'closed')}
                  title={project.title}
                  src={project.screenshot}
                  alt={alt}
                />
              ) : null}
            </div>
          ) : null}
        </div>
      </GlassCard>
    </div>
  );
}

/** Case study, demo and source buttons; any may be missing. The first one carries the accent. */
function ProjectLinks({ project }: { project: Project }) {
  const { t } = useTranslation();
  const accent = { material: 'tinted', className: 'bg-accent text-white' } as const;
  return (
    <div className="flex flex-wrap gap-2">
      {project.caseStudy ? (
        <GlassButton asChild size="md" {...accent} icon={<ArrowRight aria-hidden />}>
          <Link href={project.caseStudy}>{t('Projects.labels.caseStudy')}</Link>
        </GlassButton>
      ) : null}
      {project.demo ? (
        <GlassButton asChild size="md" {...(project.caseStudy ? {} : accent)} icon={<ArrowUpRight aria-hidden />}>
          <a href={project.demo} target="_blank" rel="noopener noreferrer">
            {t('Projects.labels.demo')}
          </a>
        </GlassButton>
      ) : null}
      {project.github ? (
        <GlassButton asChild size="md" icon={<ArrowUpRight aria-hidden />}>
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <Github aria-hidden />
            {t('Projects.sourceCode')}
          </a>
        </GlassButton>
      ) : null}
    </div>
  );
}

export function Work() {
  const { t } = useTranslation();
  const projects = getProjects(t);

  return (
    <section id="work" className="relative isolate overflow-x-clip py-24 sm:py-32">
      <div aria-hidden className="ghost-word absolute top-6 right-0 -z-10 text-[28vw] sm:text-[22vw]">
        WORK
      </div>

      <div className={containerClass}>
        <SectionHeader
          index="01"
          eyebrow={t('Projects.eyebrow')}
          title={t('Projects.title')}
          summary={t('Projects.subtitle')}
        />

        <div className="mt-14 sm:mt-20">
          {projects.map((project, index) => {
            const flipped = index % 2 === 1;
            const meta = [
              { label: t('Projects.labels.type'), value: project.type },
              { label: t('Projects.labels.role'), value: project.role },
              ...(project.context ? [{ label: t('Projects.labels.context'), value: project.context }] : []),
            ];

            return (
              <article
                key={project.title}
                aria-labelledby={`project-${project.slug}`}
                className="border-t border-border py-14 first:border-t-0 first:pt-0 sm:py-20"
              >
                {/* Title row */}
                <div className="flex items-end justify-between gap-6">
                  <Reveal className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-serif text-5xl leading-none text-accent-text italic sm:text-7xl">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3
                      id={`project-${project.slug}`}
                      className="text-4xl leading-[0.95] font-semibold tracking-[-0.05em] sm:text-6xl lg:text-7xl"
                    >
                      {project.caseStudy ? (
                        <Link
                          href={project.caseStudy}
                          className="decoration-accent decoration-[0.06em] underline-offset-[0.12em] hover:underline"
                        >
                          {project.title}
                        </Link>
                      ) : (
                        project.title
                      )}
                    </h3>
                  </Reveal>
                  {project.github || project.demo || project.caseStudy ? (
                    <div className="hidden shrink-0 sm:block">
                      <ProjectLinks project={project} />
                    </div>
                  ) : null}
                </div>

                <div className="mt-8 grid items-start gap-10 sm:mt-10 lg:grid-cols-12 lg:gap-14">
                  <div className={`lg:col-span-7 ${flipped ? 'lg:order-2' : ''}`}>
                    <Showcase project={project} index={index} />
                  </div>

                  <div className={`lg:col-span-5 ${flipped ? 'lg:order-1' : ''}`}>
                    <p className="text-xl leading-snug tracking-[-0.015em] text-muted-foreground sm:text-2xl">
                      <Highlight text={project.summary} />
                    </p>

                    <dl
                      className={`mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border ${meta.length === 3 ? 'sm:grid-cols-3' : ''}`}
                    >
                      {meta.map((item) => (
                        <div
                          key={item.label}
                          className="bg-background px-4 py-3.5 last:odd:col-span-2 sm:last:odd:col-span-1"
                        >
                          <dt className="font-mono text-[10px] tracking-[0.2em] text-subtle-foreground uppercase">
                            {item.label}
                          </dt>
                          <dd className="mt-1 text-sm font-medium">{item.value}</dd>
                        </div>
                      ))}
                    </dl>

                    <h4 className="mt-10 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                      {t(project.team ? 'Projects.labels.features' : 'Projects.labels.built')}
                    </h4>
                    <ol className="mt-4 space-y-3">
                      {project.highlights.map((highlight, i) => (
                        <li key={highlight} className="flex gap-4 text-[15px] leading-relaxed text-muted-foreground">
                          <span className="mt-0.5 font-mono text-[11px] text-accent-text tabular-nums">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>
                            <Highlight text={highlight} />
                          </span>
                        </li>
                      ))}
                    </ol>

                    <h4 className="mt-10 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                      {t('Projects.labels.stack')}
                    </h4>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <Chip key={tech}>{tech}</Chip>
                      ))}
                    </div>

                    {project.github || project.demo || project.caseStudy ? (
                      <div className="mt-8 sm:hidden">
                        <ProjectLinks project={project} />
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
