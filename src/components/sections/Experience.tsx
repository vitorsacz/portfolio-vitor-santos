import React from 'react';
import { Section, Reveal } from '../ui/Base';
import { useLanguage } from '../../context/LanguageContext';

export const Experience = () => {
  const { t } = useLanguage();
  const items = t('experience.items');

  return (
    <Section id="experience">
      <Reveal>
        <span className="mono-label mb-4 block">{t('experience.label')}</span>
        <h2 className="text-4xl font-medium mb-16 italic font-serif">{t('experience.title')}</h2>
      </Reveal>

      <div className="space-y-24">
        {items.map((exp: any, idx: number) => (
          <div key={idx}>
            <Reveal>
              <div className="grid md:grid-cols-[1fr_2fr] gap-12 border-t border-[var(--card-border)] pt-12">
                <div>
                  <p className="mono-label text-accent mb-2">{exp.period}</p>
                  <h3 className="text-2xl font-medium mb-1">{exp.company}</h3>
                  <p className="text-[var(--text)] opacity-40 font-mono text-xs uppercase tracking-widest">{exp.role}</p>
                </div>
                
                <div>
                  <p className="text-xl text-[var(--text)] opacity-70 leading-relaxed mb-8">
                    {exp.description}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {exp.highlights.map((highlight: string, hIdx: number) => (
                      <div key={hIdx} className="flex gap-4">
                        <div className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        <p className="text-sm text-[var(--text)] opacity-50 leading-relaxed">{highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </Section>
  );
};
