import React from 'react';
import { Section, Reveal } from '../ui/Base';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const Hero = () => {
  const { t } = useLanguage();
  return (
    <Section className="min-h-[80vh] flex items-center">
      <div className="max-w-4xl">
        <Reveal>
          <span className="mono-label mb-6 block text-accent">{t('hero.subtitle')}</span>
          <h1 className="text-5xl md:text-8xl font-medium leading-[0.9] mb-8">
            {t('hero.title')}
          </h1>
        </Reveal>
        
        <Reveal delay={0.2}>
          <p className="text-xl md:text-2xl text-[var(--text)] opacity-60 font-light leading-relaxed mb-12 max-w-2xl">
            {t('hero.description')}
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#projects" 
              className="px-8 py-4 bg-[var(--text)] text-[var(--bg)] rounded-full font-medium hover:bg-accent transition-all flex items-center gap-2 group"
            >
              {t('hero.cta_primary')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border border-[var(--card-border)] rounded-full font-medium hover:bg-[var(--card-bg)] transition-colors"
            >
              {t('hero.cta_secondary')}
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};
