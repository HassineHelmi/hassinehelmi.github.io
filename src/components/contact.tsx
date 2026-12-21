'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Check, Copy, Github, Linkedin, MessageCircle, Phone } from 'lucide-react';
import { GlassButton } from './liquid-glass/glass-button';
import { GlassCard } from './liquid-glass/glass-card';
import { useTranslation } from '../context/LanguageContext';
import { contactInfo } from '../data/data';
import { Eyebrow, GlassBar, Orb, Reveal, barItemClass } from './ui';
import { containerClass } from './styles';

/** The slider sits at the foot of the page: its code comes in after the page is up. Same size meanwhile. */
const GlassSlideToConfirm = dynamic(
  () => import('./liquid-glass/glass-slide-to-confirm').then((m) => m.GlassSlideToConfirm),
  {
    ssr: false,
    loading: () => <div aria-hidden className="h-14 w-full rounded-full bg-black/[0.06] dark:bg-white/10" />,
  },
);

function CopyEmail() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <GlassButton
      size="lg"
      icon={copied ? <Check aria-hidden /> : <Copy aria-hidden />}
      onClick={async () => {
        await navigator.clipboard.writeText(contactInfo.email);
        setCopied(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), 2200);
      }}
    >
      {copied ? t('Contact.copied') : t('Contact.copy')}
    </GlassButton>
  );
}

export function Contact() {
  const { t } = useTranslation();

  const channels = [
    {
      label: t('Contact.channels.phone'),
      href: `tel:${contactInfo.phone.replace(/\s/g, '')}`,
      icon: Phone,
    },
    {
      label: t('Contact.channels.whatsapp'),
      href: contactInfo.whatsapp,
      icon: MessageCircle,
      external: true,
    },
    {
      label: t('Contact.channels.linkedin'),
      href: contactInfo.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: t('Contact.channels.github'),
      href: contactInfo.github,
      icon: Github,
      external: true,
    },
  ];

  return (
    <section id="contact" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div className={containerClass}>
        <div className="relative isolate overflow-hidden rounded-[48px] px-3 py-3 sm:px-5 sm:py-5">
          {/* A dense colour field for the glass to bend: the loudest one on the page. */}
          <div aria-hidden className="absolute inset-0 -z-20 bg-white dark:bg-[#0b0b10]" />
          <Orb color={1} className="-z-10 -top-1/2 -left-1/4 size-[60rem] !opacity-100" />
          <Orb color={2} className="-z-10 top-1/4 left-1/3 size-[44rem] !opacity-100" />
          <Orb color={3} className="-z-10 -right-1/4 -bottom-1/2 size-[56rem] !opacity-100" />
          <Orb color={4} className="-z-10 -top-1/3 right-0 size-[36rem] !opacity-90" />
          <Orb color={5} className="-z-10 -bottom-1/3 -left-1/4 size-[44rem] !opacity-80" />

          <GlassCard blur={14} tint={0.42} className="rounded-[40px] px-6 py-14 sm:px-14 sm:py-20">
            <Reveal>
              <Eyebrow index="05">{t('Contact.eyebrow')}</Eyebrow>
            </Reveal>
            <Reveal
              as="h2"
              delay={80}
              className="mt-6 max-w-4xl text-5xl leading-[0.95] font-semibold tracking-[-0.05em] sm:text-8xl"
            >
              {t('Contact.title')}
              <span className="text-accent">.</span>
            </Reveal>
            <Reveal
              as="p"
              delay={160}
              className="mt-6 max-w-xl font-serif text-2xl leading-snug italic opacity-75 sm:text-3xl"
            >
              {t('Contact.subtitle')}
            </Reveal>

            <a
              href={`mailto:${contactInfo.email}`}
              className="mt-12 inline-block text-xl font-semibold tracking-[-0.04em] break-all underline decoration-accent decoration-2 underline-offset-[10px] transition-colors hover:decoration-current sm:text-5xl"
            >
              {contactInfo.email}
            </a>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <div className="w-full sm:w-[21rem]">
                <GlassSlideToConfirm
                  size="lg"
                  fillClassName="bg-accent text-white"
                  pendingLabel={t('Contact.opening')}
                  successLabel={t('Contact.opened')}
                  resetAfter={2400}
                  onConfirm={async () => {
                    window.location.href = `mailto:${contactInfo.email}`;
                    await new Promise((resolve) => setTimeout(resolve, 500));
                  }}
                >
                  {t('Contact.slide')}
                </GlassSlideToConfirm>
              </div>

              <CopyEmail />
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-current/10 pt-8">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-60">{t('Contact.or')}</p>
              <GlassBar className="flex flex-wrap items-center gap-0.5">
                {channels.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    aria-label={channel.label}
                    className={barItemClass}
                    {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <channel.icon aria-hidden />
                    <span className="hidden sm:inline">{channel.label}</span>
                  </a>
                ))}
              </GlassBar>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
