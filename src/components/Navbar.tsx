import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeHref, setActiveHref] = useState('#about');
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.href.slice(1))).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-[#080C14]/80 backdrop-blur-[14px] border-b border-white/12">
      <div className="w-[min(1160px,92%)] mx-auto h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="text-base sm:text-lg font-extrabold tracking-[0.4px] text-[#F4F7FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BB8E8] rounded"
        >
          {PROFILE.brandMark}
          <span className="text-[#8BB8E8]">.</span>
        </a>

        {/* Zone 2: 4 single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4 sm:gap-7 text-[12px] sm:text-[13px] text-[#C4CEDD]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BB8E8] rounded ${
                  isActive ? 'text-white font-semibold' : 'hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <a
          href={PROFILE.resumeUrl}
          download="Arjun_Yadav_SFMC_Resume.pdf"
          className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg text-[12px] font-semibold text-white bg-[#36506B] hover:bg-[#4B749F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BB8E8]"
        >
          Resume PDF
        </a>
      </div>

      {/* Scroll progress indicator matching reference format in portrait slate-ice tones */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReduced ? scrollYProgress : smoothProgress }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[linear-gradient(90deg,#36506B,#5C8AB8,#CFE0F5)] shadow-[0_0_10px_rgba(139,184,232,0.5)]"
      />
    </header>
  );
}
