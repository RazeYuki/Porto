// app/metadata.js
// TIDAK ADA 'use client' DI SINI

export const metadata = {
  metadataBase: new URL('https://razeyuki.my.id'),
  title: 'Hamdika Putra | Machine Learning, Data Science & AI',
  description: 'Informatics graduate focused on Machine Learning, Data Science, AI, data analysis, and visualization.',
  keywords: ['machine learning', 'data science', 'artificial intelligence', 'data analysis', 'data visualization', 'python', 'tensorflow', 'portfolio'],
  authors: [{ name: 'Hamdika Putra' }],
  openGraph: {
    title: 'Hamdika Putra | Machine Learning, Data Science & AI',
    description: 'Informatics graduate focused on Machine Learning, Data Science, and AI.',
    url: 'https://razeyuki.my.id',
    siteName: 'Hamdika Putra Portfolio',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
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
