'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import TextType from '@/components/reactbits/TextType';
import { useLanguage } from '@/components/providers/LanguageProvider';

const QUOTES = {
  EN: 'Technology is more than code that runs flawlessly. It is a language for building ideas, connecting possibilities, and creating meaningful impact.',
  ID: 'Teknologi lebih dari sekadar kode yang berjalan sempurna. Teknologi adalah bahasa untuk membangun ide, menghubungkan kemungkinan, dan menciptakan dampak yang berarti.',
};

const CONTACTS = [
  { label: 'Email', href: 'mailto:hmdkaptr@gmail.com', icon: Mail },
  { label: 'WhatsApp', href: 'https://wa.me/62895425386500', icon: MessageCircle },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hamdika-putra-8a9b5629a/', icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/RazeYuki', icon: Github },
  { label: 'Instagram', href: 'https://www.instagram.com/hmdkaptr_/', icon: Instagram },
];

export default function QuoteSection() {
  const id = useLanguage().lang === 'ID';
  return (
    <section id="contact" className="relative overflow-hidden bg-primary-bg px-5 py-24 text-primary-text sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-light/70 to-transparent" />
      <div className="mx-auto max-w-5xl">
        <motion.div className="mx-auto max-w-3xl text-center" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .55 }}>
          <span className="text-6xl font-black leading-none text-accent-light/80 sm:text-8xl">“</span>
          <div className="mt-3 text-lg font-medium italic leading-8 text-secondary-text sm:text-2xl sm:leading-10"><TextType key={id ? 'ID' : 'EN'} text={id ? QUOTES.ID : QUOTES.EN} typingSpeed={26} initialDelay={350} pauseDuration={999999} loop={false} showCursor cursorCharacter="|" startOnVisible className="w-full" cursorClassName="ml-1 text-accent-light not-italic" /></div>
          <p className="mt-6 text-sm font-bold uppercase tracking-[.2em] text-accent-light">Hamdika Putra</p>
        </motion.div>
        <motion.div className="mt-24 border-t border-border-primary pt-16 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .6, delay: .15 }}>
          <p className="section-eyebrow justify-center">{id ? 'Kontak / Kolaborasi' : 'Contact / Collaboration'}</p>
          <h2 className="section-title mx-auto mt-4 max-w-3xl">{id ? 'Mari membangun sesuatu yang berarti.' : "Let's build something useful."}</h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-secondary-text">{id ? 'Punya proyek, ide, atau peluang kolaborasi? Saya akan senang mendengar ceritamu.' : "Have a project, an idea, or a collaboration in mind? I’d love to hear from you."}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">{CONTACTS.map(({ label, href, icon: Icon }) => <motion.a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} aria-label={label} className="grid size-14 place-items-center rounded-full border border-border-primary bg-secondary-bg text-secondary-text transition-colors hover:border-accent-light hover:text-accent-light" whileHover={{ y: -5, scale: 1.06 }} whileTap={{ scale: .95 }}><Icon size={21} /></motion.a>)}</div>
          <motion.a href="mailto:hmdkaptr@gmail.com" className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary-text px-5 py-3 text-sm font-semibold text-primary-bg transition-transform hover:-translate-y-1" whileHover={{ y: -3 }}><Mail size={16} />{id ? 'Mulai percakapan' : 'Start a conversation'}<ArrowUpRight size={16} /></motion.a>
        </motion.div>
        <footer className="mt-20 border-t border-border-primary pt-6 text-center text-xs text-secondary-text">© {new Date().getFullYear()} Hamdika Putra. {id ? 'Semua hak dilindungi.' : 'All rights reserved.'}</footer>
      </div>
    </section>
  );
}
