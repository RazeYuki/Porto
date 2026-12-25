'use client';

import { motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Mail, MapPin, Download } from 'lucide-react';
import ProfileCard from '@/components/reactbits/ProfileCard';
import ChromaGrid from '@/components/reactbits/ChromaGrid';
import { useLanguage } from '@/components/providers/LanguageProvider';

const CONNECT_ITEMS = [
  { label: 'GitHub', icon: <Github />, url: 'https://github.com/RazeYuki', borderColor: 'rgba(148,163,184,.45)' },
  { label: 'LinkedIn', icon: <Linkedin />, url: 'https://www.linkedin.com/in/hamdika-putra-8a9b5629a/', borderColor: 'rgba(148,163,184,.45)' },
  { label: 'Instagram', icon: <Instagram />, url: 'https://www.instagram.com/hmdkaptr_/', borderColor: 'rgba(148,163,184,.45)' },
  { label: 'Email', icon: <Mail />, url: 'mailto:hmdkaptr@gmail.com', borderColor: 'rgba(148,163,184,.45)' },
];

export default function AboutPageContent() {
  const id = useLanguage().lang === 'ID';
  const facts = [
    ['3.51 / 4.00', id ? 'IPK Informatika' : 'Informatics GPA'],
    ['900+', id ? 'Jam pelatihan Bangkit' : 'Bangkit training hours'],
    ['JAIC', id ? 'Publikasi sebagai penulis pertama' : 'First-author publication'],
  ];
  return (
    <section id="about" className="bg-primary-bg px-5 py-16 text-primary-text sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="section-eyebrow">{id ? 'Profil / Tentang saya' : 'Profile / About me'}</p>
        <h2 className="section-title mt-4 max-w-3xl">{id ? 'Mengenal data. Membangun solusi.' : 'Understanding data. Building solutions.'}</h2>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col items-center">
            <ProfileCard avatarUrl="/images/profile.jpg" name="Hamdika Putra" title="Machine Learning / Data Science / AI" handle="hmdkaptr_" showUserInfo enableTilt enableMobileTilt={false} behindGlowEnabled behindGlowColor="rgba(56,189,248,.3)" behindGlowSize="65%" />
            <p className="mt-5 flex items-center gap-2 text-sm text-secondary-text"><MapPin size={16} />Yogyakarta, Indonesia</p>
          </motion.div>
          <div className="min-w-0">
            <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h3 className="text-2xl font-bold tracking-tight">Hamdika Putra</h3>
              <p className="mt-4 text-base leading-7 text-secondary-text">{id
                ? 'Saya fresh graduate Informatika cumlaude dari Universitas AMIKOM Yogyakarta dengan IPK 3.51. Saya lahir di Jakarta dan sekarang tinggal di Yogyakarta, dengan fokus pada Machine Learning, Data Science, dan AI. Saya senang menemukan pola dalam data, menguji model, lalu mengubah hasilnya menjadi aplikasi yang bermanfaat.'
                : 'I am a cum laude Informatics fresh graduate from Universitas AMIKOM Yogyakarta with a 3.51 GPA. I was born in Jakarta and now live in Yogyakarta, focused on Machine Learning, Data Science, and AI. I enjoy finding patterns in data, testing models, and turning the results into useful applications.'}</p>
              <p className="mt-4 text-base leading-7 text-secondary-text">{id
                ? 'Saya pernah mengerjakan proyek UI/UX, Android, web, dashboard, IoT, dan Machine Learning. Melalui Bangkit Academy dan penelitian klasifikasi persetujuan pinjaman bank yang terbit di jurnal SINTA 3, saya belajar mengolah data, mengevaluasi model, dan menyampaikan hasilnya. Saat ini saya memperdalam dashboard, Business Analysis, WFM, AI Agent, dan AI Automation.'
                : 'I have worked on UI/UX, Android, web, dashboard, IoT, and Machine Learning projects. Through Bangkit Academy and my SINTA 3 bank loan approval classification publication, I learned to prepare data, evaluate models, and communicate results. I am now deepening my skills in dashboards, Business Analysis, WFM, AI Agents, and AI Automation.'}</p>
            <dl className="my-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {facts.map(([value, label], index) => (
                <motion.div key={value} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07 }} className="rounded-2xl border border-border-primary bg-secondary-bg p-4">
                  <dt className="text-sm leading-5 text-secondary-text">{label}</dt>
                  <dd className="mt-2 text-xl font-bold tracking-tight">{value}</dd>
                </motion.div>
              ))}
            </dl>
            <div className="about-socials"><ChromaGrid items={CONNECT_ITEMS} columns={4} rows={1} radius={180} damping={.45} fadeOut={.6} /></div>
            <a href="/images/CVneww.pdf" download className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-text px-5 py-3 text-sm font-semibold text-primary-bg"><Download size={16} />{id ? 'Unduh CV' : 'Download CV'}</a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
