'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Title, Description } from '@radix-ui/react-dialog';
import DetailDialog from '@/components/ui/DetailDialog';
import {
  Award,
  Brain,
  FileText,
  GraduationCap,
  Rocket,
} from 'lucide-react';

import RadialOrbitalTimeline from '@/components/reactbits/RadialOrbitalTimeline';
import { useLanguage } from '@/components/providers/LanguageProvider';

const timelineData = [
  {
    id: 1,

    type: 'college',

    title: 'College',

    date: '2022 — 2026',

    category: 'Education',

    content:
      'Built a foundation in computer science and machine learning through academic study, hands-on projects, and continuous experimentation. The journey developed from coursework into practical machine learning and data-driven projects.',

    highlightLabel: 'Academic Achievement',

    highlight: 'GPA 3.51 / 4.00',

    related: [2],

    status: 'completed',

    icon: GraduationCap,
  },

  {
    id: 2,

    type: 'bangkit',

    title: 'Bangkit',

    date: '2024',

    category: 'Professional Development',

    content:
      'Expanded practical skills through the Bangkit program, strengthening machine learning knowledge while gaining experience through structured learning, projects, collaboration, and professional development.',

    highlightLabel: 'Program',

    highlight: 'Machine Learning',

    related: [1, 3],

    status: 'completed',

    icon: Brain,
  },

  {
    id: 3,

    type: 'research',

    title: 'Research',

    date: '2025',

    category: 'Research',

    content:
      'Published “Comparative Study of Logistic Regression, Random Forest, and XGBoost for Bank Loan Approval Classification” in the Journal of Applied Informatics and Computing (JAIC), Vol. 9 No. 5, as first author.',

    highlightLabel: 'Publication',

    highlight: 'JAIC · SINTA 3 · First Author',

    related: [2, 4],

    status: 'completed',

    icon: FileText,
  },

  {
    id: 4,

    type: 'graduate',

    title: 'Graduate',

    date: '2026',

    category: 'Milestone',

    content:
      'Completed the undergraduate academic requirements and reached the final stage before graduation. Yudisium has been completed, with the graduation ceremony scheduled for October 2026.',

    highlightLabel: 'Academic Status',

    highlight: 'Yudisium Completed',

    related: [3, 5],

    status: 'completed',

    icon: Award,
  },

  {
    id: 5,

    type: 'next',

    title: 'Next Chapter',

    date: '2026 →',

    category: 'Career',

    content:
      'Ready to bring machine learning, research, dashboard learning, and practical project experience into a professional environment while continuing to deepen my understanding of data and AI.',

    highlightLabel: 'Looking For',

    highlight: 'Data, ML & AI Opportunities',

    related: [4],

    status: 'current',

    icon: Rocket,
  },
];

export default function JourneySection() {
  const { lang } = useLanguage();
  const [isTimelineReady, setIsTimelineReady] = useState(false);
  const content = lang === 'ID'
    ? {
        eyebrow: 'Perjalanan Saya',
        title: <>Jalan di balik<br />proyek-proyek.</>,
        description: 'Dari fondasi perkuliahan menuju machine learning, riset, dashboard, dan bab berikutnya. Setiap pencapaian membentuk cara saya mendekati masalah dan bekerja dengan data serta AI.',
      }
    : {
        eyebrow: 'My Journey',
        title: <>The path behind<br />the projects.</>,
        description: 'From university foundations to machine learning, research, dashboards, and the next chapter. Every milestone shaped how I approach problems and work with data and AI.',
      };

  useEffect(() => {
    setIsTimelineReady(true);
  }, []);

  return (
    <section
      id="journey"
      className="
        relative
        isolate
        z-10
        w-full
        md:min-h-[980px]
        overflow-hidden
        theme-section
        bg-[#08090b]
      "
    >
      {/* Opaque section background.
          This keeps the timeline effect contained without
          introducing a different base color between sections. */}
      <div className="absolute inset-0 z-0 bg-[#08090b]" />

      {/* Section heading */}
      <div
        className="
          relative
          z-20
          px-5
          pt-20
          sm:px-8
          sm:pt-24
          lg:px-12
          xl:px-20
        "
      >
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow">{content.eyebrow}</p>

          <h2 className="mt-4 section-title text-[#f8fafc]">
            {content.title}
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-[#d8cae4]">
            {content.description}
          </p>
        </div>
      </div>

      <ol className="relative z-10 mx-5 mb-16 mt-8 border-l border-[#34415b] pl-5 md:hidden">
        {timelineData.map(({ id, title, date, content, highlight, category, icon: Icon }, index) => (
          <motion.li key={id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }}>
            <DetailDialog trigger={
              <button className="mb-3 flex w-full items-center gap-4 rounded-2xl border border-[#283149] bg-[#101522] p-4 text-left text-[#f8fafc]">
                <Icon className="shrink-0 text-[#a78bfa]" size={23} />
                <span className="flex flex-col gap-1">
                  <span className="text-xs text-[#aebbd0]">{date}</span>
                  <span className="font-bold">{title}</span>
                </span>
                <span className="ml-auto" aria-hidden="true">+</span>
              </button>
            }>
              <div className="p-6">
                <p className="pr-10 text-sm text-secondary-text">{category} · {date}</p>
                <Title className="my-3 text-2xl font-bold">{title}</Title>
                <Description className="leading-7 text-secondary-text">{content}</Description>
                <p className="mt-5 font-semibold text-accent-light">{highlight}</p>
              </div>
            </DetailDialog>
          </motion.li>
        ))}
      </ol>

      {/* Timeline */}
      <div
        className="
          relative
          z-10
          hidden md:block
          mt-[-20px]
          sm:mt-[-10px]
        "
      >
        {isTimelineReady ? (
          <RadialOrbitalTimeline timelineData={timelineData} />
        ) : (
          <div className="rotl" aria-hidden="true" />
        )}
      </div>
    </section>
  );
}
