import { useEffect, useState } from 'react';

export interface MotionCapabilities {
  isDesktop: boolean;
  canHover: boolean;
  prefersReducedMotion: boolean;
}

export function useMotionCapabilities(): MotionCapabilities {
  const [caps, setCaps] = useState<MotionCapabilities>(() => ({
    isDesktop: false,
    canHover: false,
    prefersReducedMotion: false,
  }));

  useEffect(() => {
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setCaps({
        isDesktop: desktopMq.matches,
        canHover: hoverMq.matches,
        prefersReducedMotion: reducedMq.matches,
      });
    };

    update();
    desktopMq.addEventListener('change', update);
    hoverMq.addEventListener('change', update);
    reducedMq.addEventListener('change', update);

    return () => {
      desktopMq.removeEventListener('change', update);
      hoverMq.removeEventListener('change', update);
      reducedMq.removeEventListener('change', update);
    };
  }, []);

  return caps;
}
