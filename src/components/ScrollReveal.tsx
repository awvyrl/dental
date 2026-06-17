import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  once?: boolean;
  scale?: number;
}

export default function ScrollReveal({
  children,
  className = '',
  y = 40,
  duration = 0.8,
  delay = 0,
  stagger = 0,
  start = 'top 80%',
  once = true,
  scale,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const fromVars: gsap.TweenVars = { opacity: 0, y };
    const toVars: gsap.TweenVars = {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start,
        toggleActions: once ? 'play none none none' : 'play none none reverse',
      },
    };

    if (scale !== undefined) {
      fromVars.scale = scale;
      toVars.scale = 1;
    }

    if (stagger > 0 && ref.current.children.length > 0) {
      gsap.fromTo(ref.current.children, fromVars, { ...toVars, stagger });
    } else {
      gsap.fromTo(ref.current, fromVars, toVars);
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === ref.current) st.kill();
      });
    };
  }, [y, duration, delay, stagger, start, once, scale]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
