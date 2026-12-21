'use client';

import { ArrowUp } from 'lucide-react';
import { GlassButton } from './liquid-glass/glass-button';
import { useTranslation } from '../context/LanguageContext';
import { scrollToSection } from '../lib/scroll';
import { containerClass } from './styles';

export function SiteFooter() {
  const { t } = useTranslation();

  return (
    <footer className="pb-28 lg:pb-10">
      <div className={`${containerClass} flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between`}>
        <div>
          <p className="text-sm font-medium">{t('Footer.rights')}</p>
          <p className="mt-1 font-serif text-lg text-muted-foreground italic">{t('Footer.built')}</p>
        </div>
        <GlassButton size="md" icon={<ArrowUp aria-hidden />} onClick={() => scrollToSection('home', 0)}>
          {t('Footer.top')}
        </GlassButton>
      </div>
    </footer>
  );
}
