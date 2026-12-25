'use client';

import { useEffect, useRef, useState } from 'react';
import { pixelThemeFrames } from '@/components/ui/pixelThemeFrames';
import { flushSync } from 'react-dom';
import { motion } from 'framer-motion';
import { Code, Home, Mail, Moon, ShieldCheck, Sun, UserRound, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '#hero', icon: <Home size={20} />, label: 'Home' },
  { href: '#behind-code', icon: <UserRound size={20} />, label: 'About' },
  { href: '#projects', icon: <Code size={20} />, label: 'Projects' },
  { href: '#contact', icon: <Mail size={20} />, label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const themeAnimating = useRef(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const nextTheme = savedTheme ? savedTheme === 'dark' : prefersDarkMode;

    setIsDarkMode(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme);
  }, []);

  useEffect(() => {
    const sections = navItems.map((item) => document.querySelector(item.href)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  const toggleTheme = async (event) => {
    if (themeAnimating.current) return;
    const nextTheme = !document.documentElement.classList.contains('dark');
    const applyTheme = () => {
      flushSync(() => setIsDarkMode(nextTheme));
      document.documentElement.classList.toggle('dark', nextTheme);
      localStorage.setItem('theme', nextTheme ? 'dark' : 'light');
    };
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme();
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.detail ? event.clientX : rect.left + rect.width / 2;
    const y = event.detail ? event.clientY : rect.top + rect.height / 2;
    const frames = pixelThemeFrames(innerWidth, innerHeight, x, y);
    themeAnimating.current = true;
    document.documentElement.classList.add('theme-reveal');
    const transition = document.startViewTransition(applyTheme);
    try {
      await transition.ready;
      await document.documentElement.animate(
        frames,
        { duration: 850, easing: 'linear', pseudoElement: '::view-transition-new(root)', fill: 'both' }
      ).finished;
      await transition.finished;
    } catch {
      // Browsers can skip a transition when the page becomes hidden.
    } finally {
      document.documentElement.classList.remove('theme-reveal');
      themeAnimating.current = false;
    }
  };

  const toggleMute = () => {
    const audio = document.querySelector('audio');
    if (!audio) return;

    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const changeLanguage = (nextLanguage) => {
    setLang(nextLanguage);
  };

  const getXOffset = (index, activeIndex) => {
    if (activeIndex === null || activeIndex === index) return 0;
    return index < activeIndex ? -8 : 8;
  };

  const publicNavItems = [...navItems, { href: '/admin', icon: <ShieldCheck size={18} />, label: 'Admin', admin: true }];

  return (
    <header className="portfolio-nav fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <motion.div className="pointer-events-none fixed bottom-[4.8rem] left-1/2 h-px w-[min(18rem,70vw)] -translate-x-1/2 overflow-hidden rounded-full bg-[color:var(--color-border-primary)]" aria-hidden="true">
        <motion.span className="block h-full origin-left bg-[color:var(--color-eyebrow)]" animate={{ scaleX: scrollProgress }} transition={{ duration: 0.15, ease: 'linear' }} />
      </motion.div>
      <nav className="flex items-center rounded-full border border-[color:var(--color-border-primary)] bg-[color:var(--color-bg-primary)] px-3 py-2 shadow-md text-[color:var(--color-text-primary)]">
        {publicNavItems.map((item, index) => {
          const href = item.admin ? item.href : pathname === '/' ? item.href : `/${item.href}`;
          const isActive = !item.admin && pathname === '/' && activeSection === item.href.slice(1);
          return (
          <motion.div
            key={item.label}
            className="mx-1"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            animate={{ x: getXOffset(index, hoveredIndex) }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <a
              href={href}
              className="relative inline-flex size-10 items-center justify-center rounded-full transition hover:bg-[color:var(--color-bg-secondary)]"
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              {isActive && <motion.span layoutId="active-nav" className="absolute inset-0 rounded-full bg-[color:var(--color-bg-secondary)]" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span className="relative z-10">{item.icon}</span>
            </a>
          </motion.div>
          );
        })}

        <div className="mx-2 h-6 w-px bg-[color:var(--color-border-primary)]" />

        <div className="mx-1 inline-flex rounded-full border border-[color:var(--color-border-primary)] p-1">
          {[
            { value: 'EN', label: 'EN' },
            { value: 'ID', label: 'ID' },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => changeLanguage(option.value)}
              className={`rounded-full px-2.5 py-1.5 text-[10px] font-extrabold tracking-[0.08em] transition ${
                lang === option.value
                  ? 'bg-[#3b82f6] text-white shadow-sm'
                  : 'text-[color:var(--color-text-secondary)] hover:bg-[color:var(--color-bg-secondary)]'
              }`}
              aria-label={`Change language to ${option.value === 'ID' ? 'Indonesian' : 'English'}`}
              aria-pressed={lang === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="mx-2 h-6 w-px bg-[color:var(--color-border-primary)]" />

        <button
          onClick={toggleTheme}
          className="inline-flex size-10 items-center justify-center rounded-full transition hover:bg-[color:var(--color-bg-secondary)]"
          aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
          aria-pressed={isDarkMode}
        >
          {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <button
          onClick={toggleMute}
          className="ml-2 inline-flex size-10 items-center justify-center rounded-full transition hover:bg-[color:var(--color-bg-secondary)]"
          aria-label="Toggle Mute"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </nav>
    </header>
  );
}
