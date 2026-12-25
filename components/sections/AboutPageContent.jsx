'use client';

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import ProfileCard from '@/components/reactbits/ProfileCard';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function AboutPageContent() {
  const id = useLanguage().lang === 'ID';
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
                ? 'Saya lulusan Informatika Universitas AMIKOM Yogyakarta dengan fokus pada Machine Learning, Data Science, dan AI. Saya menikmati proses menemukan pola dalam data, menguji model, lalu membangun aplikasi yang dapat digunakan.'
                : 'I am an Informatics graduate from Universitas AMIKOM Yogyakarta, focused on Machine Learning, Data Science, and AI. I enjoy finding patterns in data, testing models, and turning the results into useful applications.'}</p>
              <p className="mt-4 text-base leading-7 text-secondary-text">{id
                ? 'Melalui Bangkit Academy dan penelitian klasifikasi persetujuan pinjaman bank, saya mengembangkan pengalaman dari pengolahan data hingga evaluasi model. Saya terbuka untuk kolaborasi dan peluang awal karier.'
                : 'Through Bangkit Academy and research on bank loan approval classification, I developed experience from data preparation to model evaluation. I am open to collaboration and early-career opportunities.'}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
