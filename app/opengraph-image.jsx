import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', height: '100%', padding: 90, background: '#08090b', color: '#f8fafc', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', width: 70, height: 5, background: '#b8a9d8', marginBottom: 36 }} />
      <div style={{ fontSize: 72, fontWeight: 800, letterSpacing: -3, lineHeight: 1.1 }}>Hamdika Putra</div>
      <div style={{ fontSize: 35, marginTop: 25, color: '#aebbd0' }}>Machine Learning · Data Science · AI</div>
      <div style={{ fontSize: 22, marginTop: 90, color: '#b8a9d8' }}>razeyuki.my.id</div>
    </div>,
    size
  );
}
