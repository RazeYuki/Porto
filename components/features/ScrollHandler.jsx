'use client';

import { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { useSearchParams } from 'next/navigation';

const options = { autoRaf: true, anchors: true, lerp: 0.12, syncTouch: false };

function SectionLink() {
  const section = useSearchParams().get('section');
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis || !section || window.location.hash) return;
    const target = document.getElementById(section);
    if (target) lenis.scrollTo(target, { immediate: true });
  }, [lenis, section]);

  return null;
}

export default function ScrollHandler() {
  return (
    <ReactLenis root options={options}>
      <SectionLink />
    </ReactLenis>
  );
}
