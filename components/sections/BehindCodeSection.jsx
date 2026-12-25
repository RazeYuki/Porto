'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Award, BookOpenCheck, BrainCircuit, Database, GitBranch, GraduationCap, MapPin, Sparkles, UsersRound } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

const highlights = [
  { Icon: GraduationCap, value: '3.51', suffix: '/ 4.00', labelID: 'Fondasi akademik', labelEN: 'Academic foundation', detail: 'Informatika · Universitas AMIKOM Yogyakarta', accent: '#38bdf8', href: '#behind-code' },
  { Icon: BookOpenCheck, value: '900', suffix: '+', labelID: 'Jam belajar intensif', labelEN: 'Intensive learning hours', detail: 'Bangkit Academy · Machine Learning Cohort 2024', accent: '#60a5fa', href: '#certificates' },
  { Icon: Award, value: 'SINTA 3', suffix: '', labelID: 'Penelitian terpublikasi', labelEN: 'Published research', detail: 'JAIC Vol. 9 No. 5 · First author', accent: '#a78bfa', href: 'https://jurnal.polibatam.ac.id/index.php/JAIC/article/view/10862', external: true },
  { Icon: Database, value: 'End-to-end', suffix: '', labelID: 'Cara saya bekerja', labelEN: 'How I work', detail: 'Data → model → evaluasi → insight yang bisa digunakan', accent: '#38bdf8', href: '#projects' },
  { Icon: BrainCircuit, value: '3 jalur', suffix: '', labelID: 'Fokus teknis', labelEN: 'Technical focus', detail: 'Classification · Regression · Forecasting', accent: '#22d3ee', href: '#tools' },
  { Icon: Sparkles, value: 'Applied AI', suffix: '', labelID: 'Yang saya bangun', labelEN: 'What I build', detail: 'Dashboard, aplikasi prediksi, dan eksperimen model', accent: '#818cf8', href: '#projects' },
  { Icon: GitBranch, value: '5+', suffix: '', labelID: 'Proyek terapan', labelEN: 'Applied projects', detail: 'Akademik · Riset · Produk digital', accent: '#a78bfa', href: '#projects' },
  { Icon: UsersRound, value: 'Curious', suffix: '', labelID: 'Sikap kerja', labelEN: 'Working mindset', detail: 'Terbuka pada feedback, iterasi, dan kolaborasi', accent: '#f472b6', href: '#contact' },
];

const narrative = {
  ID: [
    ['Siapa saya', 'Saya adalah lulusan Informatika yang senang menerjemahkan data yang rumit menjadi penjelasan dan keputusan yang lebih jelas. Fokus saya berada di Machine Learning, Data Science, dan AI yang bisa digunakan untuk menyelesaikan masalah nyata.'],
    ['Cara saya berpikir', 'Saya tidak berhenti di model yang terlihat bagus. Saya memeriksa kualitas data, membandingkan pendekatan, membaca metrik secara kritis, lalu menjelaskan batasan dan maknanya dengan bahasa yang mudah dipahami.'],
    ['Yang saya bangun', 'Portofolio saya bergerak dari model prediksi dan forecasting hingga dashboard interaktif. Setiap proyek menjadi ruang untuk menguji hipotesis, memperbaiki workflow, dan mengubah hasil eksperimen menjadi insight.'],
    ['Arah berikutnya', 'Saya ingin tumbuh di lingkungan yang menghargai rasa ingin tahu, dokumentasi, dan iterasi. Saya terbuka untuk peluang awal karier, kolaborasi lintas disiplin, dan proyek yang memberi dampak nyata.'],
  ],
  EN: [
    ['Who I am', 'I am an Informatics graduate who enjoys turning complex data into clearer explanations and better decisions. My focus is Machine Learning, Data Science, and AI that can be applied to real problems.'],
    ['How I think', 'I do not stop at a model that looks good. I inspect data quality, compare approaches, read metrics critically, and communicate both the meaning and limitations of the result.'],
    ['What I build', 'My portfolio spans prediction models, forecasting experiments, and interactive dashboards. Each project is a space to test hypotheses, improve workflows, and turn experiments into useful insight.'],
    ['Where I am heading', 'I want to grow in an environment that values curiosity, documentation, and iteration. I am open to early-career opportunities, cross-disciplinary collaboration, and work with practical impact.'],
  ],
};

export default function BehindCodeSection() {
  const { lang } = useLanguage();
  const id = lang === 'ID';
  return (
    <section id="behind-code" className="bg-primary-bg px-5 py-16 text-primary-text sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <header className="behind-heading pb-7">
          <p className="section-eyebrow">{id ? 'Profil / Dasar-dasar' : 'Profile / Foundations'}</p>
          <h2 className="section-title mt-4">{id ? 'Sosok di Balik Kode' : 'The Person Behind the Code'}</h2>
          <p className="mt-4 text-sm text-secondary-text">{id ? 'Eksplorasi · Eksperimen · Evaluasi · Iterasi' : 'Explore · Experiment · Evaluate · Iterate'}</p>
        </header>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:gap-4">
            {highlights.map(({ Icon, value, suffix, labelID, labelEN, detail, accent, href, external }, i) => (
              <motion.a key={labelEN} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} style={{ '--accent': accent }} className="skill-card achievement-card group relative rounded-2xl border border-border-primary bg-secondary-bg p-5 transition-transform hover:-translate-y-1"
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .4, delay: (i % 2) * .06 }}>
                <span className="project-icon grid size-9 place-items-center rounded-xl"><Icon size={19} /></span>
                <ArrowUpRight className="absolute right-4 top-4 text-secondary-text opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={16} />
                <h3 className="mt-5 text-xl font-bold leading-snug tracking-tight sm:text-2xl">{value}<span className="ml-1 text-sm text-accent-light">{suffix}</span></h3>
                <p className="mt-2 text-xs font-semibold leading-5 text-accent-light">{id ? labelID : labelEN}</p>
                <p className="mt-2 text-[13px] leading-5 text-secondary-text">{detail}</p>
              </motion.a>
            ))}
          </div>
          <div className="space-y-7">
            {narrative[lang].map(([title, text], i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .4 }}>
                <h3 className="flex items-center gap-3 text-sm font-semibold"><span className="h-px w-5 bg-accent-light" />{title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-secondary-text">{text}</p>
              </motion.div>
            ))}
            <div className="flex flex-wrap gap-3 border-t border-border-primary pt-5 text-xs font-medium text-secondary-text">
              <span className="rounded-full border border-border-primary bg-secondary-bg px-3 py-2">{id ? 'Terbuka untuk peluang awal karier' : 'Open to early-career opportunities'}</span>
              <span className="inline-flex items-center gap-2"><MapPin size={14} />Yogyakarta, Indonesia</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
