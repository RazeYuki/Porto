'use client';

import { ArrowDownRight, Download } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

import RunningText from '@/components/features/RunningText';
import DecryptedText from '@/components/reactbits/DecryptedText';
import { useLanguage } from '@/components/providers/LanguageProvider';


export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const { lang } = useLanguage();
  const content = lang === 'ID'
    ? {
        greeting: 'Halo, saya Hamdika!',
        subtitle: 'Fresh graduate Informatika yang fokus pada Machine Learning, Data Science, dan AI',
      }
    : {
        greeting: "Hello, I'm Hamdika!",
        subtitle: 'An Informatics fresh graduate focused on Machine Learning, Data Science, and AI',
      };

  return (
    <section
      id="hero"
      className="
        relative
        isolate
        min-h-screen
        w-full
        overflow-hidden
        hero-stage
      "
    >

      {/* ==================================================
          HERO TEXT
          ================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-x-0
          top-[21%]
          z-30
          px-4
          text-center
        "
      >
        {/* ==================================================
            TITLE
            ================================================== */}

        <h1
          className="
            hero-title
            font-extrabold
            leading-tight
            text-primary-text
          "
        >
          <DecryptedText
            key={content.greeting}
            text={content.greeting}
            animateOn={reduceMotion ? "none" : "preloader"}
            triggerOnce
            sequential={true}
            revealDirection="center"
            speed={48}
            characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
            className="
              text-primary-text
            "
            encryptedClassName="
              text-primary-text
            "
            parentClassName="
              inline-block
            "
          />
        </h1>

        {/* ==================================================
            SUBTITLE
            ================================================== */}

        <p
          className="
            mt-3
            hero-subtitle
            text-secondary-text
          "
        >
          <DecryptedText
            key={content.subtitle}
            text={content.subtitle}
            animateOn={reduceMotion ? "none" : "preloader"}
            triggerOnce
            sequential={true}
            revealDirection="start"
            speed={20}
            characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
            className="
              text-secondary-text
            "
            encryptedClassName="
              text-secondary-text
            "
            parentClassName="
              inline-block
            "
          />
        </p>
        <div className="pointer-events-auto mt-6 flex flex-wrap justify-center gap-3 text-sm font-semibold">
          <a className="inline-flex items-center gap-2 rounded-full bg-primary-text px-5 py-3 text-primary-bg transition-transform hover:-translate-y-1" href="#projects">
            {lang === 'ID' ? 'Lihat proyek' : 'View projects'} <ArrowDownRight size={16} />
          </a>
          <a className="inline-flex items-center gap-2 rounded-full border border-border-primary bg-primary-bg/90 px-5 py-3 text-primary-text transition-transform hover:-translate-y-1" href="/images/CVneww.pdf" download>
            {lang === 'ID' ? 'Unduh CV' : 'Download CV'} <Download size={16} />
          </a>
        </div>
      </div>

      {/* ==================================================
          RUNNING TEXT
          ================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-x-0
          top-[64%]
          z-10
          w-full
          -translate-y-1/2
          overflow-hidden
          py-8
          opacity-70
        "
      >
        <RunningText
          textContent="MACHINE LEARNING / AI"
          speed={85}
          direction="right"
          fontSizeClass="
            text-[12vw]
            md:text-[7vw]
          "
          accentOrbs
        />

        <RunningText
          textContent="DEEP LEARNING · EXPERIMENT · ITERATE"
          speed={85}
          direction="left"
          fontSizeClass="
            text-[12vw]
            md:text-[7vw]
          "
          accentOrbs
        />
      </div>
    </section>
  );
}
