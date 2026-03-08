import React from 'react';
import { Section, Reveal } from '../ui/Base';
import { useLanguage } from '../../context/LanguageContext';

export const Expertise = () => {
  const { t } = useLanguage();
  const items = t('expertise.items');

  return (
    <Section id="expertise" className="bg-white/[0.01]">
      <Reveal>
        <span className="mono-label mb-4 block">{t('expertise.label')}</span>
        <h2 className="text-4xl font-medium mb-16 italic font-serif">{t('expertise.title')}</h2>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-12">
        {items.map((item: any, idx: number) => (
          <div key={item.category}>
            <Reveal delay={idx * 0.1}>
              <div className="p-8 glass-card h-full">
                <h3 className="text-lg font-medium mb-6 flex items-center gap-3">
                  <span className="text-accent font-mono text-xs">0{idx + 1}</span>
                  {item.category}
                </h3>
                <ul className="space-y-3">
                  {item.skills.map((skill: string) => (
                    <li key={skill} className="text-[var(--text)] opacity-50 text-sm font-light flex items-center gap-2">
                      <div className="w-1 h-1 bg-[var(--text)] opacity-20 rounded-full" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </Section>
  );
};
