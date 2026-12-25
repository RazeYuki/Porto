'use client';

import { useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import Marquee from 'react-fast-marquee';

export default function RunningText({ textContent, speed, direction, fontSizeClass, accentOrbs }) {
  const container = useRef(null);
  const visible = useInView(container);
  const reduceMotion = useReducedMotion();

  return (
    <div ref={container} className="w-full overflow-hidden" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
      <Marquee autoFill play={visible && !reduceMotion} direction={direction} speed={speed}>
        <span className={`block whitespace-nowrap pr-8 font-extrabold leading-[1.05] tracking-[-0.055em] ${fontSizeClass} ${accentOrbs ? 'running-text-content--orbs' : 'text-primary-text'}`}>
          {textContent}
        </span>
      </Marquee>
    </div>
  );
}
