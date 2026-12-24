import { type MouseEvent, type ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ambientAudio } from '../utils/ambientAudio';

interface MagneticButtonProps {
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  enableMagnetic: boolean;
  className?: string;
  children: ReactNode;
}

export function MagneticButton({
  href,
  onClick,
  target,
  rel,
  ariaLabel,
  enableMagnetic,
  className = '',
  children,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.4 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enableMagnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-8, Math.min(8, dx * 0.2)));
    rawY.set(Math.max(-6, Math.min(6, dy * 0.24)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    ambientAudio.playClick();
    onClick?.(e);
  };

  const innerClass = `inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${className}`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <motion.div
        style={enableMagnetic ? { x, y } : undefined}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
      >
        {href ? (
          <a
            href={href}
            target={target}
            rel={rel}
            aria-label={ariaLabel}
            onClick={handleClick}
            className={innerClass}
          >
            {children}
          </a>
        ) : (
          <button
            type="button"
            aria-label={ariaLabel}
            onClick={handleClick}
            className={innerClass}
          >
            {children}
          </button>
        )}
      </motion.div>
    </div>
  );
}
