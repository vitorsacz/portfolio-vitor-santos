import React from 'react';
import { Section, Reveal } from '../ui/Base';
import { useLanguage } from '../../context/LanguageContext';

export const Philosophy = () => {
  const { t } = useLanguage();
  const items = t('philosophy.items');

  return (
    <Section id="philosophy">
      <div className="grid md:grid-cols-2 gap-24 items-center">
        <Reveal>
          <span className="mono-label mb-4 block">{t('philosophy.label')}</span>
          <h2 className="text-5xl font-medium mb-8 italic font-serif leading-tight">
            {t('philosophy.title').split('&').map((part: string, i: number) => (
              <React.Fragment key={i}>
                {i > 0 && <><br /><span className="text-accent">&</span><br /></>}
                {part.trim()}
              </React.Fragment>
            ))}
          </h2>
          <p className="text-[var(--text)] opacity-50 text-lg leading-relaxed max-w-md">
            {t('philosophy.description')}
          </p>
        </Reveal>

        <div className="space-y-12">
          {items.map((item: any, idx: number) => (
            <div key={idx}>
              <Reveal delay={idx * 0.1}>
                <div className="border-l-2 border-[var(--card-border)] pl-8 hover:border-accent transition-colors">
                  <h3 className="text-xl font-medium mb-2">{item.title}</h3>
                  <p className="text-[var(--text)] opacity-40 text-sm leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export const Contact = () => {
  const { t } = useLanguage();
  return (
    <Section id="contact" className="bg-white/[0.01]">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <span className="mono-label mb-6 block">{t('contact.label')}</span>
          <h2 className="text-5xl md:text-7xl font-medium mb-12 italic font-serif">
            {t('contact.title').split('Fintech').map((part: string, i: number) => (
              <React.Fragment key={i}>
                {part}
                {i === 0 && <span className="text-accent">Fintech</span>}
              </React.Fragment>
            ))}
          </h2>
          
          <div className="flex flex-col items-center gap-8">
            <a 
              href="mailto:vitorsaczfiap@gmail.com" 
              className="text-2xl md:text-4xl font-mono hover:text-accent transition-colors underline underline-offset-8 decoration-[var(--card-border)] hover:decoration-accent"
            >
              vitorsaczfiap@gmail.com
            </a>
            
            <div className="flex gap-8">
              <a href="https://www.linkedin.com/in/vitorsacz/" target="blank" className="mono-label hover:text-[var(--text)] transition-colors">{t('contact.links.linkedin')}</a>
              <a href="https://github.com/vitorsacz" target="blank" className="mono-label hover:text-[var(--text)] transition-colors">{t('contact.links.github')}</a>
              <a href="public/files" download="CVp-Vitor-Santos.pdf"className="mono-label hover:text-[var(--text)] transition-colors">{t('contact.links.resume')}</a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};
