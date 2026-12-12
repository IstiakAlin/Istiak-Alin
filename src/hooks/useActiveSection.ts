import { useEffect, useState } from 'react';

const SECTION_IDS = ['home', 'about', 'projects', 'research', 'experience', 'contact'];

export function useActiveSection(enabled: boolean): string {
  const [active, setActive] = useState<string>('home');

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActive(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [enabled]);

  return active;
}
