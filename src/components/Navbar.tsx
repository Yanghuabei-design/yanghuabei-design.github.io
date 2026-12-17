import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'mates', label: 'Mates' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      // Determine active section based on viewport anchor
      const triggerLine = window.scrollY + window.innerHeight * 0.32;
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          if (triggerLine >= top) {
            current = item.id;
          }
        }
      }

      // If near page bottom, ensure last section highlights accurately
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        current = 'mates';
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const offset = id === 'home' ? 0 : 72;
    const targetY = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'bg-[#0B1014]/88 backdrop-blur-md border-b border-[rgba(180,200,205,0.12)]'
          : 'bg-gradient-to-b from-[#0B1014]/75 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14 h-16 md:h-20 flex items-center justify-between">
        {/* Monogram / Wordmark */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
          aria-label="Scroll to top"
        >
          <span className="h-[1px] w-4 bg-[#9DB8C0]/70 transition-all duration-500 group-hover:w-7 group-hover:bg-[#E5E8E6]" />
          <span className="font-display text-xs sm:text-[13px] tracking-[0.26em] text-[#E5E8E6] font-light uppercase">
            Zhuohan Bao
          </span>
        </button>

        {/* Desktop Editorial Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative py-2 text-[12px] tracking-[0.18em] uppercase transition-colors duration-300 cursor-pointer focus:outline-none ${
                  isActive
                    ? 'text-[#E5E8E6]'
                    : 'text-[#68777C] hover:text-[#9DB8C0]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-[1px] h-[1px] bg-[#9DB8C0] transition-all duration-500 ${
                    isActive ? 'w-full opacity-90' : 'w-0 opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 -mr-2 text-[#929FA2] hover:text-[#E5E8E6] transition-colors focus:outline-none cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5 stroke-[1.4]" /> : <Menu className="w-5 h-5 stroke-[1.4]" />}
        </button>
      </div>

      {/* Minimalist Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-[#0B1014]/98 border-b border-[rgba(180,200,205,0.16)] px-6 py-6"
          >
            <ul className="flex flex-col divide-y divide-[rgba(180,200,205,0.08)]">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="w-full py-3.5 flex items-center justify-between text-left cursor-pointer"
                    >
                      <span
                        className={`text-xs tracking-[0.22em] uppercase ${
                          isActive ? 'text-[#E5E8E6]' : 'text-[#929FA2]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-display text-[10px] tracking-[0.2em] text-[#68777C]">
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
