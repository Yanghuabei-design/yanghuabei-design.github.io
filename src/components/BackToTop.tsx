import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.75);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Back to top"
          className="fixed bottom-5 right-4 sm:bottom-7 sm:right-8 z-40 group flex items-center gap-2 px-3 py-2.5 sm:px-3.5 bg-[#0B1014]/92 backdrop-blur-md border border-[rgba(180,200,205,0.2)] text-[#929FA2] hover:text-[#E5E8E6] hover:border-[#9DB8C0]/50 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-colors duration-300 cursor-pointer"
        >
          <span className="hidden sm:inline font-display text-[10px] tracking-[0.22em] uppercase">
            Top
          </span>
          <ArrowUp className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
