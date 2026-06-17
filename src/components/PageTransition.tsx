import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const overlayRef = useRef<HTMLDivElement>(null);
  const [displayLocation, setDisplayLocation] = useState(location);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      setIsTransitioning(true);

      // Fade in overlay
      const overlay = overlayRef.current;
      if (overlay) {
        gsap.fromTo(
          overlay,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
              setDisplayLocation(location);
              window.scrollTo(0, 0);
            },
          }
        );
      }
    }
  }, [location, displayLocation]);

  useEffect(() => {
    if (isTransitioning) {
      // Fade out overlay after content updates
      const timer = setTimeout(() => {
        const overlay = overlayRef.current;
        if (overlay) {
          gsap.to(overlay, {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.out',
            onComplete: () => {
              setIsTransitioning(false);
            },
          });
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [displayLocation, isTransitioning]);

  return (
    <>
      <div
        key={displayLocation.pathname}
        style={{ opacity: isTransitioning ? 0 : 1, transition: 'opacity 0.1s' }}
      >
        {children}
      </div>
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[200] bg-[#D6CCC3] pointer-events-none"
        style={{ opacity: 0 }}
      />
    </>
  );
}
