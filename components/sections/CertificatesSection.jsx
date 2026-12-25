'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from 'react';
import DetailDialog from '@/components/ui/DetailDialog';
import { Title, Description } from '@radix-ui/react-dialog';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, ChevronDown, ChevronUp, ExternalLink, FileText, GraduationCap, Search } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

const ASSET_PATH = '/sertifikasi/';

const FEATURED_CERTIFICATES = [
  {
    id: 'tensorflow-developer',
    title: 'TensorFlow Developer Professional Certificate',
    issuer: 'DeepLearning.AI · Coursera',
    year: '2024',
    image: 'CERTIFICATE_LANDING_PAGE~UBITAO4KFHH4.jpeg',
    description: 'Professional certificate covering neural networks, computer vision, natural language processing, and time series with TensorFlow.',
    skills: ['TensorFlow', 'Deep Learning', 'Computer Vision'],
  },
  {
    id: 'supervised-machine-learning',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI & Stanford Online · Coursera',
    year: '2024',
    image: 'CERTIFICATE_LANDING_PAGE~0G6MF7M0TKOK.jpeg',
    description: 'Applied machine learning course covering regression and classification from DeepLearning.AI and Stanford Online.',
    skills: ['Machine Learning', 'Regression', 'Classification'],
  },
  {
    id: 'advanced-learning-algorithms',
    title: 'Advanced Learning Algorithms',
    issuer: 'DeepLearning.AI & Stanford Online · Coursera',
    year: '2024',
    image: 'CERTIFICATE_LANDING_PAGE~BR6C3JP4ZKHE.jpeg',
    description: 'DeepLearning.AI and Stanford Online course covering advanced machine learning development and evaluation.',
    skills: ['Machine Learning', 'Model Evaluation', 'Neural Networks'],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI for Everyone',
    issuer: 'DeepLearning.AI · Coursera',
    year: '2024',
    image: 'CERTIFICATE_LANDING_PAGE~A1E55KKGVWW8.jpeg',
    description: 'A practical introduction to the concepts, opportunities, and applications of Generative AI.',
    skills: ['Generative AI', 'AI Applications'],
  },
  {
    id: 'bangkit-2024',
    title: 'Bangkit Academy 2024 Batch 2',
    category: 'Programs',
    issuer: 'Bangkit Academy',
    year: '2025',
    file: 'bangkit.jpeg',
    description: 'Certificate of completion for Bangkit Academy 2024 Batch 2, Machine Learning track.',
    skills: ['Machine Learning', 'Career Readiness', 'Capstone Project'],
  },
  {
    id: 'dicoding',
    title: 'Dicoding Course Certificate',
    issuer: 'Dicoding Indonesia',
    year: '2024',
    file: 'dicoding.jpeg',
    description: 'Professional course certificate from Dicoding Indonesia.',
    skills: ['Indonesian Tech Ecosystem', 'Professional Development'],
  },
];

const OTHER_COURSERA_IMAGES = [
  { image: 'CERTIFICATE_LANDING_PAGE~077GK01J9WWC.jpeg', title: 'Device-based Models with TensorFlow Lite' },
  { image: 'CERTIFICATE_LANDING_PAGE~0T5Y55C7R1OX.jpeg', title: 'Introduction to TensorFlow for Artificial Intelligence, Machine Learning, and Deep Learning' },
  { image: 'CERTIFICATE_LANDING_PAGE~240WUCG73XJ5.jpeg', title: 'Natural Language Processing in TensorFlow' },
  { image: 'CERTIFICATE_LANDING_PAGE~2WODO7GE99XE.jpeg', title: 'Custom Models, Layers, and Loss Functions with TensorFlow' },
  { image: 'CERTIFICATE_LANDING_PAGE~97H0S4WDLAA3.jpeg', title: 'Linear Algebra for Machine Learning and Data Science' },
  { image: 'CERTIFICATE_LANDING_PAGE~ECA0MR2IDCVD.jpeg', title: 'Sequences, Time Series and Prediction' },
  { image: 'CERTIFICATE_LANDING_PAGE~EW0RSVK5UVPB.jpeg', title: 'Browser-based Models with TensorFlow.js' },
  { image: 'CERTIFICATE_LANDING_PAGE~FZQ83SNY5DFO.jpeg', title: 'Advanced Computer Vision with TensorFlow' },
  { image: 'CERTIFICATE_LANDING_PAGE~NHPENISOWOAF.jpeg', title: 'Unsupervised Learning, Recommenders, Reinforcement Learning', issuer: 'DeepLearning.AI & Stanford Online · Coursera' },
  { image: 'CERTIFICATE_LANDING_PAGE~R21RUA9X4C7G.jpeg', title: 'Custom and Distributed Training with TensorFlow' },
  { image: 'CERTIFICATE_LANDING_PAGE~TMLMYWY3IG55.jpeg', title: 'Convolutional Neural Networks in TensorFlow' },
  { image: 'CERTIFICATE_LANDING_PAGE~V5RTB44PJ7HU.jpeg', title: 'Structuring Machine Learning Projects' },
  { image: 'CERTIFICATE_LANDING_PAGE~X1TS9ESLBUE1.jpeg', title: 'Data Pipelines with TensorFlow Data Services' },
].map((certificate, index) => ({
  id: `coursera-${index + 1}`,
  ...certificate,
  issuer: certificate.issuer || 'DeepLearning.AI · Coursera',
  year: '2024',
  description: `Certificate of completion for ${certificate.title} through Coursera.`,
  skills: ['Machine Learning', 'Online Learning'],
}));

const OTHER_PDF_FILES = [
  'Sertifikat.pdf',
  'E-Sertifikat Hamdika Putra.pdf',
  'E Sertifikat Upgrading 2.pdf',
  'E Sertifikat Hamdika Putra Latihan Dasar Kepemimpinan dan Manajemen Organisasi.pdf',
  'E Sertifikat Hamdika Putra Kajian Strategis 2023.pdf',
  'E Sertifikat Hamdika Putra Himpunan Mahasiswa Informatika Periode 2022_2023.pdf',
  'E Sertifikat Hamdika Putra Dialog Informatika 2023.pdf',
  'E Sertifikat Hamdika Putra .pdf',
  'E Sertifikat Hamdika Putra  (1).pdf',
  'E Sertifikat Hamdika Putra  (2).pdf',
  'E Sertifikat Hamdika Putra  (3).pdf',
  'E Sertifikat Hamdika Putra  (4).pdf',
  'E Sertifikat Hamdika Putra  (5).pdf',
].map((file, index) => ({
  id: `document-${index + 1}`,
  image: `previews/organization-legacy-${String(index + 1).padStart(2, '0')}.jpg`,
  title: index === 5 ? 'Informatics Student Association Certificate' : 'Organization & Professional Development Certificate',
  issuer: 'Informatics Student Association',
  year: index < 6 ? '2023' : '2024',
  file,
  type: 'pdf',
  description: 'Certificate document for organizational activities and professional development.',
  skills: ['Leadership', 'Organization'],
}));

export const CERTIFICATES = [...FEATURED_CERTIFICATES, ...OTHER_COURSERA_IMAGES, ...OTHER_PDF_FILES];

function CertificatePreview({ certificate, className = '' }) {
  const hasPdf = !certificate.image && (certificate.type === 'pdf' || certificate.file?.endsWith('.pdf'));
  
  if (hasPdf) {
    return (
      <div className={`flex aspect-[16/10] items-center justify-center bg-[radial-gradient(circle_at_top,#253763,#131723_60%,#0c0e14)] ${className}`}>
        <div className="flex flex-col items-center text-center">
          <FileText className="size-12 text-[#60a5fa]" />
          <span className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-[#dbeafe]">Certificate PDF</span>
        </div>
      </div>
    );
  }

  const imageSrc = certificate.image || certificate.file;
  if (!imageSrc) {
    return (
      <div className={`flex aspect-[16/10] items-center justify-center bg-[radial-gradient(circle_at_top,#253763,#131723_60%,#0c0e14)] ${className}`}>
        <FileText className="size-12 text-[#60a5fa]" />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full">
      <img src={imageSrc.startsWith('http') || imageSrc.startsWith('/') ? imageSrc : `${ASSET_PATH}${imageSrc}`} alt={certificate.title} className={`h-full w-full object-cover object-center ${className}`} />
    </div>
  );
}

function CertificateCard({ certificate }) {
  const { lang } = useLanguage();
  const category = certificate.category || (certificate.type === 'pdf' ? 'Organizations' : 'Technical & Learning');

  return (
    <DetailDialog trigger={
    <button type="button" className="group overflow-hidden rounded-2xl border border-[#222736] bg-[#121522] text-left shadow-[0_16px_35px_rgba(0,0,0,.2)] transition-all hover:-translate-y-1 hover:border-[#4f46e5]/70 hover:shadow-[0_22px_45px_rgba(30,64,175,.22)]">
      <div className="relative overflow-hidden bg-[#1a2030]">
        <CertificatePreview certificate={certificate} className="transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute inset-0 grid place-items-center bg-[#08090b]/0 opacity-0 transition-all duration-300 group-hover:bg-[#08090b]/45 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f8fafc]/90 px-4 py-2 text-xs font-bold text-[#10131a]"><Search className="size-3.5" /> {lang === 'ID' ? 'Pratinjau' : 'Preview'}</span>
        </span>
      </div>
      <div className="p-5">
        <p className="flex items-center gap-2 text-xs text-[#adb9ce]"><Award className="size-3.5 text-[#7c6cff]" /> {certificate.year}</p>
        <h3 className="mt-3 line-clamp-2 text-base font-bold leading-5 text-[#f8fafc]">{certificate.title}</h3>
        <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8e9bb5]">{category}</p>
        <p className="mt-1 text-xs font-semibold text-[#22d3ee]">{certificate.issuer}</p>
      </div>
    </button>
    }>
      <CertificateDetail certificate={certificate} />
    </DetailDialog>
  );
}

function CertificateDetail({ certificate }) {
  const { lang } = useLanguage();
  const rawAsset = certificate.file || certificate.image;
  const asset = rawAsset?.startsWith('http') || rawAsset?.startsWith('/') ? rawAsset : `${ASSET_PATH}${rawAsset}`;
  const isPdf = certificate.type === 'pdf' || certificate.file?.endsWith('.pdf');
  
  return (
    <div>
        <div className="bg-primary-bg p-4 pt-14 sm:p-6 sm:pt-14">
          {isPdf ? (
            <iframe src={`${asset}#view=FitH`} title={certificate.title} className="h-[42vh] min-h-[280px] w-full rounded-lg bg-white" />
          ) : (
            <Image
              src={asset}
              alt={certificate.title}
              width={1600}
              height={1000}
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-auto w-full rounded-lg bg-white object-contain"
            />
          )}
        </div>
        <div className="p-6 sm:p-7">
          <p className="flex items-center gap-2 text-sm text-secondary-text"><Award className="size-4" /> {certificate.year}</p>
          <Title className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{certificate.title}</Title>
          <p className="mt-1 text-sm font-bold text-accent-light">{certificate.issuer}</p>
          <Description className="mt-5 text-base leading-7 text-secondary-text">{certificate.description}</Description>
          <div className="mt-5 flex flex-wrap gap-2">
            {certificate.skills?.map((skill) => <span key={skill} className="rounded-full border border-[#293041] bg-[#131824] px-3 py-1 text-xs text-[#c2cede]">{skill}</span>)}
          </div>
          <a href={asset} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent-light hover:underline"><ExternalLink className="size-4" /> {lang === 'ID' ? 'Buka file asli' : 'Open original file'}</a>
        </div>
    </div>
  );
}

export default function CertificatesSection() {
  const { lang } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const [query, setQuery] = useState('');
  const [yearFilter, setYearFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [certificateList, setCertificateList] = useState(CERTIFICATES);
  useEffect(() => {
    fetch('/api/content?type=certificates').then((response) => response.json()).then(({ certificates = [] }) => {
      if (!certificates.length) return;
      const dynamic = certificates.map((certificate) => ({ ...certificate, image: certificate.image_url || undefined, file: certificate.file_url || undefined, category: certificate.category || 'Technical & Learning', skills: certificate.skills || [] }));
      setCertificateList((current) => dynamic.reduce((merged, item) => {
        const index = merged.findIndex((existing) => existing.id === item.id || existing.title === item.title);
        if (index >= 0) {
          const next = { ...item };
          if (!next.image) delete next.image;
          if (!next.file) delete next.file;
          merged[index] = { ...merged[index], ...next };
        }
        else merged.push(item);
        return merged;
      }, [...current]));
    }).catch(() => {});
  }, []);
  const categories = useMemo(() => ['All', ...new Set(certificateList.map((certificate) => certificate.category || (certificate.type === 'pdf' ? 'Organizations' : 'Technical & Learning')).filter(Boolean))], [certificateList]);
  const years = useMemo(() => ['All', ...new Set(certificateList.map((certificate) => certificate.year).filter(Boolean).sort().reverse())], [certificateList]);
  const filteredCertificates = useMemo(() => certificateList.filter((certificate) => {
    const haystack = `${certificate.title} ${certificate.issuer} ${(certificate.skills || []).join(' ')}`.toLowerCase();
    const category = certificate.category || (certificate.type === 'pdf' ? 'Organizations' : 'Technical & Learning');
    return (!query || haystack.includes(query.toLowerCase())) && (yearFilter === 'All' || certificate.year === yearFilter) && (categoryFilter === 'All' || category === categoryFilter);
  }), [certificateList, query, yearFilter, categoryFilter]);
  const displayedCertificates = showAll ? filteredCertificates : filteredCertificates.slice(0, FEATURED_CERTIFICATES.length);

  return (
    <section id="certificates" className="theme-section w-full bg-[#08090b] px-5 py-20 text-[#f8fafc] sm:px-8 lg:px-12 lg:py-24 xl:px-20">
      <div className="mx-auto max-w-7xl">
        <motion.header className="mx-auto max-w-3xl text-center" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}>
          <p className="section-eyebrow">{lang === 'ID' ? 'Bukti / Pembelajaran' : 'Proof / Learning'}</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.05em] text-[#f8fafc] sm:text-5xl">{lang === 'ID' ? 'Sertifikat' : 'Certificates'}</h2>
          <p className="mt-4 text-base leading-7 text-[#b6c1d4]">{lang === 'ID' ? 'Pilihan sertifikat pembelajaran, program, dan pengalaman organisasi yang telah saya selesaikan.' : 'Selected learning certificates, programs, and organizational experiences I have completed.'}</p>
        </motion.header>

        <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative block flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#7887a3]" />
            <input value={query} onChange={(event) => { setQuery(event.target.value); setShowAll(false); }} placeholder={lang === 'ID' ? 'Cari sertifikat atau skill...' : 'Search certificates or skills...'} className="w-full rounded-full border border-[#29344a] bg-[#101522] py-3 pl-11 pr-4 text-sm text-[#f8fafc] outline-none placeholder:text-[#71809b] focus:border-[#6d7cff]" />
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => <button key={category} type="button" onClick={() => { setCategoryFilter(category); setShowAll(false); }} className={`rounded-full border px-3.5 py-2 text-xs font-bold transition ${categoryFilter === category ? 'border-[#f8fafc] bg-[#f8fafc] text-[#101522]' : 'border-[#29344a] text-[#aebbd0] hover:border-[#6d7cff]'}`}>{category === 'All' ? (lang === 'ID' ? 'Semua kategori' : 'All categories') : category}</button>)}
            {years.map((year) => <button key={year} type="button" onClick={() => { setYearFilter(year); setShowAll(false); }} className={`rounded-full border px-3.5 py-2 text-xs font-bold transition ${yearFilter === year ? 'border-[#f8fafc] bg-[#f8fafc] text-[#101522]' : 'border-[#29344a] text-[#aebbd0] hover:border-[#6d7cff]'}`}>{year === 'All' ? (lang === 'ID' ? 'Semua tahun' : 'All years') : year}</button>)}
          </div>
        </div>

        <motion.div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" layout>
          {displayedCertificates.map((certificate) => <CertificateCard key={certificate.id} certificate={certificate} />)}
        </motion.div>

        {!filteredCertificates.length && <div className="mt-12 rounded-2xl border border-dashed border-[#29344a] p-10 text-center text-sm text-[#9aa8c0]">{lang === 'ID' ? 'Tidak ada sertifikat yang cocok dengan pencarian.' : 'No certificates match this search.'}</div>}

        {filteredCertificates.length > FEATURED_CERTIFICATES.length && <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setShowAll((current) => !current)} className="inline-flex items-center gap-2 rounded-full border border-[#34415b] bg-[#101522] px-5 py-3 text-sm font-bold text-[#dce8ff] transition hover:border-[#668cff] hover:bg-[#17223a]">
            {showAll
              ? <><ChevronUp className="size-4" /> {lang === 'ID' ? 'Sembunyikan sertifikat tambahan' : 'Hide additional certificates'}</>
              : <><GraduationCap className="size-4" /> {lang === 'ID' ? 'Lihat semua sertifikat' : 'View all certificates'} ({filteredCertificates.length}) <ChevronDown className="size-4" /></>}
          </button>
        </div>}
      </div>

    </section>
  );
}
