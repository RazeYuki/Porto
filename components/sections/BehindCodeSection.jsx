'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Award, BrainCircuit, Database, GitBranch, MapPin, Sparkles, UsersRound } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

const highlights = [
  { Icon: UsersRound, value: 'Fresh graduate', suffix: '', labelID: 'WHO · Tentang saya', labelEN: 'WHO · About me', detail: 'Lulusan Informatika cumlaude dari Universitas AMIKOM Yogyakarta · IPK 3.51 · lahir di Jakarta, tinggal di Jogja', accent: '#f472b6', href: '#about' },
  { Icon: Award, value: 'SINTA 3', suffix: '', labelID: 'WHAT · Yang pernah saya lakukan', labelEN: 'WHAT · What I have done', detail: 'Penulis pertama jurnal JAIC, dengan pengalaman proyek UI/UX, Android, web, dashboard, IoT, dan Machine Learning', accent: '#a78bfa', href: 'https://jurnal.polibatam.ac.id/index.php/JAIC/article/view/10862', external: true },
  { Icon: BrainCircuit, value: 'Now learning', suffix: '', labelID: 'WHEN · Yang sedang saya pelajari', labelEN: 'WHEN · What I am learning', detail: 'Dashboard, Business Analysis, WFM, AI Agent, dan AI Automation', accent: '#22d3ee', href: '#tools' },
  { Icon: Sparkles, value: 'Data + impact', suffix: '', labelID: 'WHY · Yang mendorong saya', labelEN: 'WHY · What drives me', detail: 'Menggabungkan kemampuan analisis, rasa ingin tahu, dan pengalaman leadership untuk memecahkan masalah nyata', accent: '#818cf8', href: '#contact' },
  { Icon: Database, value: 'End-to-end', suffix: '', labelID: 'HOW · Cara saya bekerja', labelEN: 'HOW · How I work', detail: 'Memahami data, menyiapkan pendekatan, membandingkan model, mengevaluasi hasil, lalu menjelaskannya dengan jelas', accent: '#38bdf8', href: '#projects' },
  { Icon: GitBranch, value: 'Curious', suffix: '', labelID: 'WHERE · Arah berikutnya', labelEN: 'WHERE · Where I am heading', detail: 'Mendalami ekosistem data dan menggunakan AI dengan kemampuan yang semakin expert', accent: '#a78bfa', href: '#contact' },
];

const narrative = {
  ID: [
    ['Who · Siapa saya', 'Saya adalah fresh graduate Informatika cumlaude dari Universitas AMIKOM Yogyakarta dengan IPK 3.51. Saya lahir di Jakarta, sekarang tinggal di Yogyakarta, dan merupakan anak ketiga dari empat bersaudara.'],
    ['What · Yang pernah saya lakukan', 'Saya pernah mengerjakan proyek UI/UX, Android, web, dashboard, aplikasi, IoT, dan Machine Learning. Saya juga menulis penelitian klasifikasi persetujuan pinjaman bank sebagai penulis pertama yang terbit di jurnal SINTA 3 untuk memenuhi syarat kelulusan skripsi.'],
    ['When · Yang sedang saya pelajari', 'Saat ini saya sedang memperdalam dashboard, Business Analysis, WFM, AI Agent, dan AI Automation. Saya ingin memahami bagaimana teknologi AI dapat dipakai untuk membantu analisis dan pekerjaan yang nyata, bukan hanya sebagai tren.'],
    ['Why · Yang mendorong saya', 'Saya memilih fokus pada Machine Learning dan ekosistem data karena saya menikmati proses menganalisis masalah, menemukan pola, dan menerjemahkan hasilnya menjadi insight. Pengalaman organisasi juga membentuk kemampuan leadership dan kolaborasi saya.'],
    ['How · Cara saya bekerja', 'Saya memulai dari memahami masalah dan kualitas data, lalu menyiapkan pendekatan, membandingkan pilihan, mengevaluasi hasil, dan menjelaskan temuan beserta batasannya. Saya terus belajar melalui eksperimen, feedback, dan iterasi.'],
    ['Where · Arah berikutnya', 'Saya ingin mendalami ekosistem data dan menjadi lebih expert dalam penggunaan AI. Saya sedang mencari pekerjaan dan lingkungan yang selaras dengan kemampuan analisis, rasa ingin tahu, leadership, serta minat saya pada Machine Learning dan Data Science.'],
  ],
  EN: [
    ['Who · About me', 'I am a cum laude Informatics graduate from Universitas AMIKOM Yogyakarta with a 3.51 GPA. I was born in Jakarta, now live in Yogyakarta, and am the third of four siblings.'],
    ['What · What I have done', 'I have worked on UI/UX, Android, web, dashboard, application, IoT, and Machine Learning projects. I also published bank loan approval classification research as first author in an SINTA 3 journal for my undergraduate thesis.'],
    ['When · What I am learning', 'I am currently deepening my skills in dashboards, Business Analysis, WFM, AI Agents, and AI Automation. I want to understand how AI can support real analysis and work, beyond being a trend.'],
    ['Why · What drives me', 'I chose to focus on Machine Learning and the data ecosystem because I enjoy analyzing problems, finding patterns, and turning results into useful insight. My organizational experience also shaped my leadership and collaboration skills.'],
    ['How · How I work', 'I start by understanding the problem and the data quality, then prepare an approach, compare options, evaluate results, and explain both findings and limitations. I keep learning through experiments, feedback, and iteration.'],
    ['Where · Where I am heading', 'I want to deepen my understanding of the data ecosystem and become more expert in using AI. I am looking for work and an environment aligned with my analytical skills, curiosity, leadership, and interest in Machine Learning and Data Science.'],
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
