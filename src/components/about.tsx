'use client';

import { Boxes, Code2, Database, LayoutTemplate, type LucideIcon } from 'lucide-react';
import { GlassCard } from './liquid-glass/glass-card';
import { useTranslation } from '../context/LanguageContext';
import { getSkillCategories } from '../data/data';
import { Orb, Reveal, SectionHeader } from './ui';
import { containerClass } from './styles';

const ICONS: LucideIcon[] = [Code2, LayoutTemplate, Database, Boxes];

export function About() {
  const { t } = useTranslation();
  const categories = getSkillCategories(t);

  return (
    <section id="about" className="relative isolate overflow-hidden py-24 sm:py-32">
      <Orb color={1} className="-z-10 top-[30%] left-[-10%] size-[40rem]" />
      <Orb color={3} className="-z-10 top-[5%] right-[-10%] size-[38rem]" />

      <div className={containerClass}>
        <SectionHeader index="04" eyebrow={t('About.eyebrow')} title={t('About.title')} summary={t('About.subtitle')} />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal as="p" className="text-2xl leading-[1.35] font-medium tracking-[-0.02em] sm:text-3xl lg:col-span-6">
            {t('About.bio')}
          </Reveal>

          <div className="lg:col-span-6">
            <h3 className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">{t('Skills.title')}</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {categories.map((category, index) => {
                const Icon = ICONS[index] ?? Code2;
                return (
                  <GlassCard key={category.title} blur={8} tint={0.5} className="rounded-[28px] p-6">
                    <div className="flex items-center gap-2.5">
                      <Icon className="size-4 text-accent-text" aria-hidden />
                      <h4 className="text-sm font-semibold tracking-[-0.01em]">{category.title}</h4>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full bg-current/[0.07] px-3 py-1.5 text-[13px] font-medium"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
