'use client';

import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, Code2, Sparkles } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SKILL_TRACKS } from './skills';

const icons = [BrainCircuit, BarChart3, Sparkles];
const colors = ['#22d3ee', '#a78bfa', '#f472b6'];

export default function ToolsSection() {
  const id = useLanguage().lang === 'ID';
  const descriptions = id
    ? ['Membangun, mengevaluasi, dan menerapkan model untuk menemukan pola serta membuat prediksi.', 'Mengubah data mentah menjadi dashboard, metrik, dan insight yang mudah dipahami.', 'Menghubungkan hasil analisis dengan aplikasi, AI Agent, automation, dan workflow yang bisa digunakan.']
    : ['Building, evaluating, and applying models to discover patterns and make predictions.', 'Turning raw data into dashboards, metrics, and insights that are easy to understand.', 'Connecting analysis to applications, AI Agents, automation, and workflows people can use.'];

  return (
    <section id="tools" className="bg-primary-bg px-5 py-16 text-primary-text sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="section-eyebrow">{id ? 'Kapabilitas / Teknologi' : 'Capabilities / Technology'}</p>
        <h2 className="section-title mt-4 max-w-3xl">{id ? 'Dari data hingga aplikasi.' : 'From data to application.'}</h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-secondary-text">{id ? 'Toolset yang saya gunakan untuk menganalisis, bereksperimen, dan membangun solusi berbasis data.' : 'The toolset I use to analyze, experiment, and build data-driven solutions.'}</p>
        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {SKILL_TRACKS.map((track, index) => {
            const Icon = icons[index] || Code2;
            return (
              <motion.article key={track.no} style={{ '--accent': colors[index] }} className="skill-card rounded-3xl border border-border-primary bg-secondary-bg p-6" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: index * .06 }}>
                <div className="flex items-center justify-between"><span className="project-icon grid size-11 place-items-center rounded-2xl"><Icon size={23} /></span><span className="text-xs font-semibold tabular-nums text-secondary-text">{track.no}</span></div>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{id ? ['Pengembangan model', 'Data & insight', 'Tool praktis'][index] : track.label}</h3>
                <p className="mt-3 text-sm leading-6 text-secondary-text">{descriptions[index]}</p>
                <ul className="mt-5 flex flex-wrap gap-2">{track.items.map((item) => <li key={item} className="rounded-full border border-border-primary px-3 py-1.5 text-[13px] text-secondary-text">{item}</li>)}</ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
