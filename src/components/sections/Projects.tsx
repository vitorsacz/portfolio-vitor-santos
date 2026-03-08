import React from 'react';
import { Section, Reveal } from '../ui/Base';
import { useLanguage } from '../../context/LanguageContext';

export const Projects = () => {
  const { t } = useLanguage();
  const items = t('projects.items');

  return (
    <Section id="projects" className="bg-white/[0.01]">
      <Reveal>
        <span className="mono-label mb-4 block">{t('projects.label')}</span>
        <h2 className="text-4xl font-medium mb-16 italic font-serif">{t('projects.title')}</h2>
      </Reveal>

      <div className="space-y-32">
        {items.map((project: any) => (
          <div key={project.id}>
            <Reveal>
              <div className="group">
                <div className="flex flex-col md:flex-row justify-between items-baseline mb-8 gap-4">
                  <div>
                    <h3 className="text-3xl md:text-5xl font-medium group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="mono-label mt-2">{project.role}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t: string) => (
                      <span key={t} className="px-3 py-1 border border-[var(--card-border)] rounded-full text-[10px] uppercase tracking-wider text-[var(--text)] opacity-40">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  <div className="p-6 glass-card">
                    <p className="mono-label mb-4 text-[var(--text)] opacity-20">Context & Problem</p>
                    <p className="text-sm text-[var(--text)] opacity-60 leading-relaxed">
                      {project.context}
                      <br /><br />
                      <span className="text-[var(--text)] opacity-80 italic">{project.problem}</span>
                    </p>
                  </div>
                  
                  <div className="p-6 glass-card border-accent/20">
                    <p className="mono-label mb-4 text-accent/40">Architectural Decision</p>
                    <p className="text-sm text-[var(--text)] opacity-80 leading-relaxed">
                      <span className="font-mono text-[10px] block mb-2 text-accent">COMPLEXITY: {project.complexity}</span>
                      {project.decision}
                    </p>
                  </div>

                  <div className="p-6 glass-card">
                    <p className="mono-label mb-4 text-[var(--text)] opacity-20">Outcome</p>
                    <p className="text-sm text-[var(--text)] opacity-60 leading-relaxed">
                      {project.result}
                    </p>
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
