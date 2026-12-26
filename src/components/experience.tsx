'use client';

import { useState } from 'react';
import { Award, BriefcaseBusiness, Download, GraduationCap } from 'lucide-react';
import { GlassButton } from './liquid-glass/glass-button';
import { GlassCard } from './liquid-glass/glass-card';
import { GlassTabs } from './liquid-glass/glass-tabs';
import { useTranslation } from '../context/LanguageContext';
import { getCertifications, getEducation, getExperiences } from '../data/data';
import { Chip, Orb, SectionHeader } from './ui';
import { containerClass, resumePath } from './styles';

type Pane = 'work' | 'education' | 'certs';

export function Experience() {
  const { t, language } = useTranslation();
  const [pane, setPane] = useState<Pane>('work');
  const experiences = getExperiences(t);
  const education = getEducation(t);
  const certifications = getCertifications(t);

  return (
    <section id="experience" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="ghost-word absolute bottom-0 -left-4 -z-10 text-[24vw]">
        PATH
      </div>
      <Orb color={4} className="-z-10 top-[10%] right-[-15%] size-[44rem]" />
      <Orb color={2} className="-z-10 bottom-[5%] left-[-12%] size-[40rem]" />

      <div className={containerClass}>
        <SectionHeader
          index="03"
          eyebrow={t('Experience.eyebrow')}
          title={t('Experience.title')}
          summary={t('Experience.subtitle')}
        />

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <GlassTabs<Pane>
            aria-label={t('Experience.title')}
            size="lg"
            value={pane}
            onValueChange={setPane}
            options={[
              { value: 'work', label: t('Experience.tabs.work'), icon: <BriefcaseBusiness aria-hidden /> },
              { value: 'education', label: t('Experience.tabs.education'), icon: <GraduationCap aria-hidden /> },
              { value: 'certs', label: t('Experience.tabs.certs'), icon: <Award aria-hidden /> },
            ]}
            // No scroll box: the glass draws past the tabs (its rim and glow), and a scroll box
            // would clip it and scroll. On a phone the tabs drop their icons to fit instead.
            className="max-w-full min-[360px]:max-sm:[&_[data-slot=segmented-control-item]]:px-3 max-sm:[&_[data-slot=segmented-control-item]>span:has(svg)]:hidden max-[359px]:[&_[data-slot=segmented-control-item]]:px-2 max-[359px]:[&_[data-slot=segmented-control-item]]:text-xs"
          />
          <GlassButton asChild size="lg" icon={<Download aria-hidden />}>
            <a href={resumePath(language)} download>
              {t('Resume.downloadButton')}
            </a>
          </GlassButton>
        </div>

        <div className="mt-10">
          {pane === 'work' ? (
            <ol className="relative grid gap-4">
              <span aria-hidden className="absolute top-8 bottom-8 left-[27px] hidden w-px bg-gradient-to-b from-accent via-border to-transparent md:block" />
              {experiences.map((item, index) => (
                <li key={`${item.company}-${item.period}`} className="relative md:pl-20">
                  <span
                    aria-hidden
                    className={`absolute top-9 left-[20px] hidden size-[15px] rounded-full border-[3px] border-background md:block ${index === 0 ? 'bg-accent' : 'bg-subtle-foreground'}`}
                  />
                  <GlassCard blur={8} tint={0.55} className="grid gap-4 rounded-[28px] p-7 sm:p-8 md:grid-cols-12 md:gap-8">
                    <div className="md:col-span-4">
                      <p className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-60">{item.period}</p>
                      <p className="mt-3 text-sm font-medium opacity-80">{item.company}</p>
                    </div>
                    <div className="md:col-span-8">
                      <h3 className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">{item.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed opacity-75">{item.description}</p>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.technologies.map((tech) => (
                          <Chip key={tech}>{tech}</Chip>
                        ))}
                      </div>
                    </div>
                  </GlassCard>
                </li>
              ))}
            </ol>
          ) : null}

          {pane === 'education' ? (
            <ul className="grid gap-4 md:grid-cols-2">
              {education.map((item) => (
                <li key={item.degree}>
                  <GlassCard blur={8} tint={0.55} className="flex h-full flex-col rounded-[32px] p-8">
                    <GraduationCap className="size-7 text-accent-text" aria-hidden />
                    <p className="mt-8 font-mono text-[11px] tracking-[0.2em] uppercase opacity-60">{item.period}</p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">{item.degree}</h3>
                    <p className="mt-2 font-serif text-xl italic opacity-80">{item.institution}</p>
                    <p className="mt-4 text-[15px] leading-relaxed opacity-70">{item.description}</p>
                  </GlassCard>
                </li>
              ))}
            </ul>
          ) : null}

          {pane === 'certs' ? (
            <ul className="grid gap-4 md:grid-cols-2">
              {certifications.map((item) => (
                <li key={item.title}>
                  <GlassCard blur={8} tint={0.55} className="flex h-full flex-col rounded-[32px] p-8">
                    <div className="flex items-center justify-between">
                      <Award className="size-7 text-accent-text" aria-hidden />
                      {item.credentialId ? (
                        <span className="rounded-full bg-accent px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.1em] text-white">
                          {item.credentialId}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-8 font-mono text-[11px] tracking-[0.2em] uppercase opacity-60">
                      {item.issuer} · {item.date}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.035em]">{item.title}</h3>
                  </GlassCard>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
