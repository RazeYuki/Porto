'use client';
/* eslint-disable @next/next/no-img-element */

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Title, Description } from '@radix-ui/react-dialog';
import { ArrowUpRight, ChartSpline, Zap, Landmark, HeartPulse, Car, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import DetailDialog from '@/components/ui/DetailDialog';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { PROJECTS } from './projects';

const visuals = {
  'gold-price-gru': [ChartSpline, '#eaa634', 2],
  'national-energy-analysis': [Zap, '#26c5ae', 0],
  'home-credit': [Landmark, '#819cf8', 0],
  'lumpy-skin': [HeartPulse, '#ed84aa', 0],
  'carbon-emission': [Car, '#57bc83', 0],
  jgo: [MapPin, '#b48afa', 3],
};

const getProjectImage = (project) => {
  if (typeof project.image !== 'string') return '';
  const value = project.image.trim();
  return value.startsWith('http://') || value.startsWith('https://') || value.startsWith('/') ? value : '';
};

function ProjectDetail({ project, isIndonesian }) {
  const image = getProjectImage(project);
  const projectUrl = typeof project.link === 'string' && /^https?:\/\/\S+/i.test(project.link.trim()) ? project.link.trim() : '';
  return (
    <div className="p-5 sm:p-9">
      <p className="pr-10 text-sm font-semibold text-secondary-text">{project.category} · {project.year}</p>
      <Title className="mt-3 max-w-xl text-balance text-2xl font-bold leading-tight tracking-tight sm:text-4xl">{project.title}</Title>
      <Description className="mt-5 text-[15px] leading-7 text-secondary-text">{project.overview}</Description>
      {projectUrl && <a href={projectUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary-text px-5 py-3 text-sm font-semibold text-primary-bg">
        {isIndonesian ? 'Buka proyek' : 'Open project'} <ArrowUpRight size={17} />
      </a>}
      <motion.div className="my-7 grid grid-cols-2 gap-3" initial="hidden" animate="visible" transition={{ staggerChildren: 0.06, delayChildren: 0.1 }}>
        {project.metrics.map(metric => (
          <motion.div key={metric.label} variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }} className="rounded-2xl border border-border-primary bg-primary-bg p-4">
            <p className="text-xl font-bold tracking-tight sm:text-2xl">{metric.value}</p>
            <p className="mt-1 text-xs font-semibold tracking-wide text-accent-light">{metric.label}</p>
            <p className="mt-2 text-[13px] leading-5 text-secondary-text">{metric.detail}</p>
          </motion.div>
        ))}
      </motion.div>
      <h3 className="text-lg font-bold">{isIndonesian ? 'Alur kerja' : 'Workflow'}</h3>
      <ol className="my-4 space-y-3">
        {project.workflow.map((step, i) => (
          <li className="flex gap-4 text-[15px] leading-6 text-secondary-text" key={step}>
            <span className="font-semibold tabular-nums text-accent-light">{String(i + 1).padStart(2, '0')}</span>{step}
          </li>
        ))}
      </ol>
      <h3 className="mb-3 mt-7 text-lg font-bold">{isIndonesian ? 'Keahlian & teknologi' : 'Skills & technology'}</h3>
      <div className="flex flex-wrap gap-2">
        {[...new Set([...project.stack, ...project.skills])].map(skill => <span key={skill} className="rounded-full border border-border-primary px-3 py-1 text-[13px] text-secondary-text">{skill}</span>)}
      </div>
      {image && (image.startsWith('http') ? <img src={image} alt={project.title} className="mt-7 aspect-video w-full rounded-2xl object-cover" /> : <Image src={image} alt={project.title} width={720} height={405} className="mt-7 aspect-video w-full rounded-2xl object-cover" />)}
    </div>
  );
}

function ProjectCard({ project, isIndonesian }) {
  const image = getProjectImage(project);
  const [Icon, accent, metricIndex] = visuals[project.id] || [ChartSpline, '#26c5ae', 0];
  const metric = project.metrics?.[metricIndex] || project.metrics?.[0] || { value: '—', label: 'PROJECT' };
  return (
    <DetailDialog trigger={
      <button style={{ '--accent': accent }} className="project-card group flex h-full w-full flex-col rounded-3xl border border-border-primary bg-secondary-bg p-5 text-left sm:p-7">
        <span className="flex w-full items-center gap-3 text-[13px] font-semibold text-secondary-text">
          <span className="project-icon grid size-11 shrink-0 place-items-center rounded-2xl"><Icon size={22} /></span>
          {project.category} · {project.year}
          <ArrowUpRight className="ml-auto shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={21} />
        </span>
        {image && (
          <span className="project-thumb mt-5 block aspect-video overflow-hidden rounded-2xl border border-border-primary bg-primary-bg">
            {image.startsWith('http') ? <img src={image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /> : <Image src={image} alt="" width={720} height={405} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
          </span>
        )}
        <span className="mb-3 mt-5 text-balance text-[1.35rem] font-bold leading-tight tracking-tight sm:text-2xl">{project.title}</span>
        <span className="mb-6 text-sm leading-6 text-secondary-text">{project.stack.slice(0, 4).join(' · ')}</span>
        <span className="mt-auto flex w-full flex-wrap items-center justify-between gap-2 border-t border-border-primary pt-4 text-[13px] font-semibold">
          <span>{metric.value} <span className="text-xs font-medium text-secondary-text">{metric.label}</span></span>
          <span className="text-accent-light">{isIndonesian ? 'Lihat detail' : 'View details'} →</span>
        </span>
      </button>
    }>
      <ProjectDetail project={project} isIndonesian={isIndonesian} />
    </DetailDialog>
  );
}

export default function ProjectsSection() {
  const isIndonesian = useLanguage().lang === 'ID';
  const [projectList, setProjectList] = useState(PROJECTS);
  const [active, setActive] = useState('All');
  useEffect(() => {
    fetch('/api/content?type=projects').then((response) => {
      if (!response.ok) throw new Error('Projects unavailable');
      return response.json();
    }).then(({ projects = [] }) => {
      const dynamic = projects.map((project) => ({
        ...project,
        id: project.slug || project.id,
        category: project.category || 'Other',
        image: project.image_url || undefined,
        stack: project.stack || [],
        overview: project.overview || '',
        metrics: [{ value: project.metric_value || 'NEW', label: project.metric_label || 'PROJECT', detail: '' }],
        workflow: [],
        skills: project.stack || [],
      }));
      setProjectList(dynamic.map((item) => ({
        ...PROJECTS.find((legacy) => legacy.id === item.id),
        ...item,
      })));
    }).catch(() => {});
  }, []);
  const filters = useMemo(() => ['All', ...new Set(projectList.map(project => project.category))], [projectList]);
  const visible = projectList.filter(project => active === 'All' || project.category === active);
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = active === 'All' && !showAll ? visible.slice(0, 4) : visible;
  return (
    <section id="projects" className="bg-primary-bg px-5 py-16 text-primary-text sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="section-eyebrow">{isIndonesian ? 'Karya terpilih' : 'Selected work'}</p>
        <h2 className="section-title mt-4">{isIndonesian ? 'Proyek Data & AI Pilihan' : 'Selected Data & AI Projects'}</h2>
        <div className="mb-8 mt-7 flex flex-wrap gap-2">
          {filters.map(filter => (
            <button key={filter} aria-pressed={active === filter} onClick={() => setActive(filter)} className="relative rounded-full border border-border-primary px-4 py-2.5 text-[13px] font-semibold aria-pressed:text-primary-bg">
              {active === filter && <motion.span layoutId="project-filter" className="absolute inset-0 rounded-full bg-primary-text" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
              <span className="relative">{filter === 'All' && isIndonesian ? 'Semua' : filter}</span>
            </button>
          ))}
        </div>
        <div className="relative grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => (
              <motion.article key={project.id} layout="position" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, delay: (index % 2) * 0.05 }}>
                <ProjectCard project={project} isIndonesian={isIndonesian} />
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        {active === 'All' && visible.length > 4 && (
          <div className="mt-8 flex justify-center">
            <button type="button" onClick={() => setShowAll((current) => !current)} className="inline-flex items-center gap-2 rounded-full border border-border-primary px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-secondary-bg">
              {showAll ? <><ChevronUp size={16} /> {isIndonesian ? 'Sembunyikan project tambahan' : 'Show fewer projects'}</> : <><ChevronDown size={16} /> {isIndonesian ? `Lihat semua project (${visible.length})` : `View all projects (${visible.length})`}</>}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
