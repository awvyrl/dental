import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const setupScrollReveal = (
  elements: HTMLElement[] | string,
  options: {
    y?: number;
    duration?: number;
    stagger?: number;
    ease?: string;
    start?: string;
    once?: boolean;
  } = {}
) => {
  const {
    y = 40,
    duration = 0.8,
    stagger = 0.1,
    ease = 'power3.out',
    start = 'top 80%',
    once = true,
  } = options;

  const targets = typeof elements === 'string'
    ? gsap.utils.toArray(elements) as HTMLElement[]
    : elements;

  return gsap.fromTo(
    targets,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease,
      scrollTrigger: {
        trigger: targets[0],
        start,
        toggleActions: once ? 'play none none none' : 'play none none reverse',
      },
    }
  );
};

export const setupFadeIn = (
  element: HTMLElement | string,
  options: {
    duration?: number;
    delay?: number;
    start?: string;
  } = {}
) => {
  const { duration = 0.7, delay = 0, start = 'top 85%' } = options;

  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;

  return gsap.fromTo(
    el,
    { opacity: 0 },
    {
      opacity: 1,
      duration,
      delay,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none none',
      },
    }
  );
};

export const splitTextToChars = (element: HTMLElement): HTMLSpanElement[] => {
  const text = element.textContent || '';
  element.innerHTML = '';
  const chars: HTMLSpanElement[] = [];

  for (let i = 0; i < text.length; i++) {
    const span = document.createElement('span');
    span.style.display = 'inline-block';
    span.style.whiteSpace = text[i] === ' ' ? 'pre' : 'normal';
    span.textContent = text[i];
    element.appendChild(span);
    chars.push(span);
  }

  return chars;
};

export const splitTextToWords = (element: HTMLElement): HTMLSpanElement[] => {
  const text = element.textContent || '';
  element.innerHTML = '';
  const words = text.split(' ');
  const wordElements: HTMLSpanElement[] = [];

  words.forEach((word, i) => {
    const span = document.createElement('span');
    span.style.display = 'inline-block';
    span.style.whiteSpace = 'nowrap';
    span.textContent = word;
    element.appendChild(span);
    wordElements.push(span);

    if (i < words.length - 1) {
      element.appendChild(document.createTextNode(' '));
    }
  });

  return wordElements;
};

export const animateTextReveal = (
  chars: HTMLSpanElement[],
  options: {
    stagger?: number;
    duration?: number;
    yOffset?: number;
    blur?: number;
    ease?: string;
    delay?: number;
  } = {}
) => {
  const {
    stagger = 0.02,
    duration = 0.6,
    yOffset = 20,
    blur = 6,
    ease = 'back.out(1.7)',
    delay = 0,
  } = options;

  return gsap.fromTo(
    chars,
    { opacity: 0, y: yOffset, filter: `blur(${blur}px)` },
    {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration,
      stagger,
      ease,
      delay,
    }
  );
};

export const refreshScrollTrigger = () => {
  ScrollTrigger.refresh();
};
