'use client';

import { BrainCircuit, Cloud, Code2, PenTool, Smartphone, type LucideIcon } from 'lucide-react';
import { GlassCard } from './liquid-glass/glass-card';
import { useTranslation } from '../context/LanguageContext';
import { getServices } from '../data/data';
import { Chip, Orb, SectionHeader } from './ui';
import { containerClass } from './styles';

const ICONS: LucideIcon[] = [Code2, PenTool, Smartphone, Cloud, BrainCircuit];
const SPANS = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2'];

export function Services() {
  const { t } = useTranslation();
  const services = getServices(t);

  return (
    <section id="services" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="grid-field absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      <Orb color={3} className="-z-10 top-[20%] -left-[10%] size-[44rem]" />
      <Orb color={1} className="-z-10 top-[45%] right-[-8%] size-[40rem]" />
      <Orb color={5} className="-z-10 bottom-[-10%] left-[35%] size-[36rem]" />

      <div className={containerClass}>
        <SectionHeader
          index="02"
          eyebrow={t('Services.eyebrow')}
          title={t('Services.title')}
          summary={t('Services.subtitle')}
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((service, index) => {
            const Icon = ICONS[index] ?? Code2;
            const wide = index === 0;
            return (
              <GlassCard
                key={service.title}
                blur={8}
                tint={0.5}
                className={`group flex flex-col rounded-[32px] p-7 sm:p-8 ${SPANS[index] ?? 'lg:col-span-2'} ${wide ? 'sm:col-span-2' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-white shadow-[0_10px_30px_-8px_var(--accent)]">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.22em] opacity-50">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className={`mt-8 font-semibold tracking-[-0.04em] ${wide ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed opacity-70">{service.description}</p>

                <ul className={`mt-6 grid gap-2 text-sm ${wide ? 'sm:grid-cols-2' : ''}`}>
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <span aria-hidden className="size-1 rounded-full bg-current opacity-50" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-8">
                  {service.technologies.map((tech) => (
                    <Chip key={tech}>{tech}</Chip>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
