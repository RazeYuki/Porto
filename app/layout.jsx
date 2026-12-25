// app/layout.jsx
import '@fontsource-variable/plus-jakarta-sans';
import 'lenis/dist/lenis.css';
import './globals.css';
import PreloaderWrapper from '@/components/layout/PreloaderWrapper';
import Script from 'next/script';

export const metadata = {
  metadataBase: new URL('https://razeyuki.my.id'),
  title: 'Hamdika Putra | Machine Learning, Data Science & AI',
  description: 'Portfolio Hamdika Putra, an Informatics graduate focused on Machine Learning, Data Science, AI, data analysis, visualization, and practical applications.',
  keywords: ['machine learning', 'data science', 'artificial intelligence', 'data analysis', 'data visualization', 'python', 'tensorflow', 'portfolio'],
  authors: [{ name: 'Hamdika Putra' }],
  creator: 'Hamdika Putra',
  publisher: 'Hamdika Putra',
  openGraph: {
    title: 'Hamdika Putra | Machine Learning, Data Science & AI',
    description: 'Informatics graduate focused on Machine Learning, Data Science, AI, data analysis, and practical applications.',
    url: 'https://razeyuki.my.id',
    siteName: 'Hamdika Putra Portfolio',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Hamdika Putra - Machine Learning, Data Science & AI Portfolio',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hamdika Putra | Machine Learning, Data Science & AI',
    description: 'Informatics graduate focused on Machine Learning, Data Science, and AI.',
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-2S4ZLVZ5FS"
        />
        <Script id="ga">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2S4ZLVZ5FS');
          `}
        </Script>
      </head>
      <body className="font-sans antialiased bg-primary-bg text-primary-text ">
        <PreloaderWrapper>{children}</PreloaderWrapper>
      </body>
    </html>
  );
}
