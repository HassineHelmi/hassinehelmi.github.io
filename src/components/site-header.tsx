'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { ArrowLeft, BriefcaseBusiness, Layers, Mail, Moon, Route, Sun, UserRound } from 'lucide-react';
import { useTheme } from 'next-themes';
import { GlassButton } from './liquid-glass/glass-button';
import { GlassTabs } from './liquid-glass/glass-tabs';
import { useTranslation } from '../context/LanguageContext';
import { scrollToSection } from '../lib/scroll';
import { GlassBar, barItemClass } from './ui';
import { focusClass } from './styles';

const NAV = [
  { id: 'work', key: 'Navigation.work', icon: BriefcaseBusiness },
  { id: 'services', key: 'Navigation.services', icon: Layers },
  { id: 'experience', key: 'Navigation.experience', icon: Route },
  { id: 'about', key: 'Navigation.about', icon: UserRound },
  { id: 'contact', key: 'Navigation.contact', icon: Mail },
] as const;

type SectionId = (typeof NAV)[number]['id'];

/** The page-turn wave is a large module: fetched the first time it may be needed, not with the page. */
const loadSweep = () => import('./liquid-glass/glass-sweep');

/**
 * Which section sits across the middle of the screen. Where each section starts is measured only
 * when the page changes size; a scroll then compares numbers, with no layout read on its frames.
 */
function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const nodes = NAV.map((item) => document.getElementById(item.id)).filter((n): n is HTMLElement => n !== null);
    let tops: number[] = [];
    let frame = 0;
    let last: SectionId | null | undefined;
    const pick = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight * 0.45;
      let current: SectionId | null = null;
      for (let i = 0; i < nodes.length; i++) if (tops[i] <= line) current = nodes[i].id as SectionId;
      if (current !== last) setActive((last = current));
    };
    const measure = () => {
      tops = nodes.map((node) => node.getBoundingClientRect().top + window.scrollY);
      pick();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    measure();
    // Images loading, fonts swapping or a language change move the sections: measure again.
    const resized = new ResizeObserver(() => requestAnimationFrame(measure));
    resized.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      window.removeEventListener('scroll', schedule);
    };
  }, []);

  return active;
}

/** `case-study`: a page of its own, so the logo and a back button lead home instead of section tabs. */
export function SiteHeader({ page = 'home' }: { page?: 'home' | 'case-study' }) {
  const { t, language, setLanguage } = useTranslation();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const active = useActiveSection();

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === 'dark';
  const home = page === 'home';

  const toggleTheme = async (event: MouseEvent<HTMLButtonElement>) => {
    const control = event.currentTarget;
    const next = isDark ? 'light' : 'dark';
    const apply = () => {
      // Flip the class at once so the page is turned inside the sweep's view transition.
      document.documentElement.classList.toggle('dark', next === 'dark');
      document.documentElement.style.colorScheme = next;
      setTheme(next);
    };
    try {
      const { sweepFrom, sweepPage } = await loadSweep();
      if (sweepPage({ ...sweepFrom(control, 'center'), work: Promise.resolve(), change: apply })) return;
    } catch {
      // No wave (offline chunk, old browser): just switch.
    }
    apply();
  };

  const go = (id: string) => scrollToSection(id, 96);

  const tabs = NAV.map((item) => ({
    value: item.id,
    label: t(item.key) as string,
    icon: <item.icon aria-hidden />,
  }));

  return (
    <>
      <a
        href="#main"
        className={`fixed top-3 left-4 z-[60] -translate-y-24 rounded-full bg-background px-4 py-2 text-sm text-foreground focus:translate-y-0 ${focusClass}`}
      >
        {t('A11y.skip')}
      </a>

      {/* `data-glass-over`: glass in the page that scrolls under the header leaves it out of what it bends (it lies on top). */}
      <header data-glass-over="" className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pt-4 sm:px-6">
          <div className="pointer-events-auto">
            <GlassButton asChild size="lg" className="w-12 px-0 font-semibold tracking-[-0.04em]">
              {home ? (
                <a
                  href="#home"
                  aria-label="Helmi Hassine — home"
                  onClick={(e) => {
                    e.preventDefault();
                    go('home');
                  }}
                >
                  HH
                </a>
              ) : (
                <Link href="/" aria-label="Helmi Hassine — home">
                  HH
                </Link>
              )}
            </GlassButton>
          </div>

          {home ? null : (
            <div className="pointer-events-auto">
              <GlassButton asChild size="lg" icon={<ArrowLeft aria-hidden />} iconPosition="start">
                <Link href="/#work">{t('CaseStudy.back')}</Link>
              </GlassButton>
            </div>
          )}

          {home ? (
            <nav aria-label={t('A11y.primary')} className="pointer-events-auto hidden lg:block">
              <GlassBar>
                <GlassTabs
                  aria-label={t('A11y.primary')}
                  size="lg"
                  value={active}
                  onValueChange={go}
                  options={tabs}
                  className="!bg-transparent !p-0"
                  highlightClassName="bg-white/90 dark:bg-white/20"
                />
              </GlassBar>
            </nav>
          ) : null}

          <div className="pointer-events-auto" role="group" aria-label={t('A11y.controls')}>
            <GlassBar className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
                aria-label={`${t('A11y.language')}: ${language === 'en' ? 'Français' : 'English'}`}
                className={`${barItemClass} font-mono text-xs tracking-[0.14em]`}
              >
                {language === 'en' ? 'FR' : 'EN'}
              </button>
              <span aria-hidden className="h-4 w-px bg-current opacity-15" />
              <button
                type="button"
                onPointerEnter={loadSweep}
                onFocus={loadSweep}
                onClick={toggleTheme}
                aria-label={isDark ? t('A11y.toLight') : t('A11y.toDark')}
                className={`${barItemClass} px-0`}
              >
                {isDark ? <Sun aria-hidden /> : <Moon aria-hidden />}
              </button>
            </GlassBar>
          </div>
        </div>
      </header>

      {/* Phones and tablets: a dock at the bottom, icons only. */}
      {home ? (
        <nav
          aria-label={t('A11y.primary')}
          data-glass-over=""
          className="fixed inset-x-0 bottom-4 z-50 flex justify-center lg:hidden"
        >
          <GlassBar>
            <GlassTabs
              aria-label={t('A11y.primary')}
              size="lg"
              value={active}
              onValueChange={go}
              options={tabs.map((tab) => ({ value: tab.value, label: '', icon: tab.icon, 'aria-label': tab.label }))}
              className="!bg-transparent !p-0"
              highlightClassName="bg-white/90 dark:bg-white/20"
            />
          </GlassBar>
        </nav>
      ) : null}
    </>
  );
}
