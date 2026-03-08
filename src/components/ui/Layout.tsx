import React from 'react';
import { GridBackground } from './Base';
import { motion, useScroll, useSpring } from 'motion/react';
import { ThemeToggle, LanguageToggle } from './Toggles';
import { useLanguage } from '../../context/LanguageContext';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { scrollYProgress } = useScroll();
  const { t } = useLanguage();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen selection:bg-accent selection:text-ink">
      <GridBackground />
      
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-[60] origin-left"
        style={{ scaleX }}
      />
      
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--card-border)] bg-[var(--nav-bg)] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-mono text-xs tracking-tighter flex items-center gap-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span>ARCH_PORTFOLIO_V2.0</span>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-8">
              {['Expertise', 'Experience', 'Projects', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="mono-label hover:text-[var(--text)] transition-colors cursor-pointer"
                >
                  {t(`nav.${item.toLowerCase()}`)}
                </a>
              ))}
            </div>
            
            <div className="h-4 w-[1px] bg-[var(--card-border)] hidden md:block" />
            
            <div className="flex items-center gap-4">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {children}
      </main>

      <footer className="border-t border-white/[0.05] py-12">
        <div className="section-container flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="mono-label">© 2024 Architectural Systems Engineering</p>
          <div className="flex gap-6">
            <a href="#" className="mono-label hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="mono-label hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
