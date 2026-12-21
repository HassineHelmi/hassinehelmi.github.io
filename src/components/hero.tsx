'use client';

import Image from 'next/image';
import { ArrowDown, Download, MapPin, Sparkles } from 'lucide-react';
import { GlassBadge } from './liquid-glass/glass-badge';
import { GlassButton } from './liquid-glass/glass-button';
import { GlassCard } from './liquid-glass/glass-card';
import { useTranslation } from '../context/LanguageContext';
import { contactInfo } from '../data/data';
import { scrollToSection } from '../lib/scroll';
import { Orb, Reveal } from './ui';
import { containerClass, resumePath } from './styles';

export function Hero() {
  const { t, language } = useTranslation();

  const facts = [
    { label: t('Hero.focus'), value: t('Hero.focusValue') },
    { label: t('Hero.status'), value: t('Hero.statusValue'), live: true },
    { label: t('Contact.channels.email'), value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  ];

  return (
    <section id="home" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* The colour field */}
      <div aria-hidden className="grid-field absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_60%,transparent)]" />
      <Orb color={1} className="-z-10 -top-40 -left-40 size-[46rem]" />
      <Orb color={2} className="-z-10 top-20 -right-48 size-[40rem]" />
      <Orb color={3} className="-z-10 top-[55%] left-[20%] size-[38rem]" />
      <Orb color={4} className="-z-10 -bottom-40 right-[10%] size-[34rem]" />

      <div className={containerClass}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <Reveal>
              <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                <Sparkles className="size-3.5 text-accent-text" aria-hidden />
                {t('Hero.greeting')}
              </p>
            </Reveal>

            <h1 className="relative mt-6">
              <span className="block text-[clamp(4.5rem,13vw,10.5rem)] leading-[0.82] font-semibold tracking-[-0.065em]">
                Helmi
              </span>{' '}
              <span className="block text-[clamp(4.5rem,13vw,10.5rem)] leading-[0.9] font-semibold tracking-[-0.065em]">
                Hassine<span className="text-accent">.</span>
              </span>{' '}
              <span className="mt-4 block font-serif text-[clamp(2.25rem,5vw,4rem)] leading-none tracking-[-0.02em] italic">
                <span className="text-gradient pr-2">{t('Hero.title')}</span>
              </span>
            </h1>

            <Reveal as="p" delay={300} className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {t('Hero.lede')}
            </Reveal>

            <Reveal delay={380} className="mt-10 flex flex-wrap items-center gap-3">
              <GlassButton
                material="tinted"
                size="xl"
                className="bg-accent text-white"
                icon={<ArrowDown aria-hidden />}
                onClick={() => scrollToSection('work', 96)}
              >
                {t('Hero.viewProjects')}
              </GlassButton>
              <GlassButton asChild size="xl" icon={<Download aria-hidden />}>
                <a href={resumePath(language)} download>
                  {t('Hero.downloadCv')}
                </a>
              </GlassButton>
            </Reveal>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <GlassCard className="rounded-[44px] p-3">
              <div className="relative overflow-hidden rounded-[34px]">
                <Image
                  src="/img/portrait.webp"
                  alt={t('Hero.portraitAlt')}
                  width={1012}
                  height={810}
                  priority
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="aspect-[4/5] w-full object-cover object-[72%_18%]"
                />
              </div>

              {/* Glass over the photograph: it bends the portrait itself. */}
              <GlassCard blur={6} tint={0.55} className="absolute right-6 bottom-6 left-6 rounded-[26px] px-5 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-60">{t('Hero.based')}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-base font-semibold tracking-[-0.02em]">
                      <MapPin className="size-4" aria-hidden />
                      {t('About.location')}
                    </p>
                  </div>
                  <span className="relative flex size-3">
                    <span className="live-dot size-3 rounded-full bg-emerald-500" />
                  </span>
                </div>
              </GlassCard>
            </GlassCard>

            <div className="absolute -top-3 -right-2 z-10 sm:-right-4">
              <GlassBadge className="bg-accent" speed={0.5}>
                {t('Hero.statusValue')}
              </GlassBadge>
            </div>
          </div>
        </div>

        <dl className="mt-20 grid gap-3 sm:grid-cols-3">
          {facts.map((fact) => (
            <GlassCard key={fact.label} className="rounded-[24px] px-6 py-5">
              <dt className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-60">{fact.label}</dt>
              <dd className="mt-2 flex items-center gap-2 text-base font-medium tracking-[-0.01em]">
                {fact.live ? <span className="live-dot size-2 rounded-full bg-emerald-500" aria-hidden /> : null}
                {fact.href ? (
                  <a href={fact.href} className="break-all underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current">
                    {fact.value}
                  </a>
                ) : (
                  fact.value
                )}
              </dd>
            </GlassCard>
          ))}
        </dl>
      </div>
    </section>
  );
}
