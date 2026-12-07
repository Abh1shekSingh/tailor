import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AnatomySection from './components/AnatomySection';
import WorksSection from './components/WorksSection';
import GuildSection from './components/GuildSection';
import ChroniclesSection from './components/ChroniclesSection';
import ShowroomFooter from './components/ShowroomFooter';
import WorkModal from './components/WorkModal';
import { useEditorialMotion } from './hooks/useEditorialMotion';

export default function App() {
  // Activate Lenis inertial scrolling + GSAP ScrollTrigger reveals
  useEditorialMotion();

  const [scrollY, setScrollY] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeWork, setActiveWork] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [curtainLifted, setCurtainLifted] = useState(false);

  // Lift editorial entry curtain smoothly
  useEffect(() => {
    const timer = setTimeout(() => setCurtainLifted(true), 450);
    return () => clearTimeout(timer);
  }, []);

  // Track scroll for 60-inch measuring tape & hero parallax
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrollY(currentY);

      const maxDocScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxDocScroll > 0) {
        setScrollPercent(
          Math.min(100, Math.max(0, (currentY / maxDocScroll) * 100))
        );
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom tailor's chalk crosshair cursor
  useEffect(() => {
    const moveCursor = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      const interactive =
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[data-interactive="true"]');
      setIsHoveringInteractive(Boolean(interactive));
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  // Lenis inertial anchor scroll
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { duration: 1.5 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const tapeInches = ((scrollPercent / 100) * 60).toFixed(1);

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F4F0E8] selection:bg-[#C5A059] selection:text-[#0D0D0D] overflow-x-clip font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap');
        
        .font-editorial {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-mono-tech {
          font-family: 'JetBrains Mono', monospace;
        }
        .chalk-divider {
          background-image: linear-gradient(to right, rgba(197, 160, 89, 0.45) 50%, transparent 50%);
          background-size: 14px 1px;
          background-repeat: repeat-x;
        }
      `}</style>

      {/* Editorial Entry Curtain */}
      <div
        className={`fixed inset-0 z-[60] bg-[#090909] flex items-center justify-center pointer-events-none transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          curtainLifted ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="text-center space-y-2">
          <p className="font-mono-tech text-[10px] tracking-[0.35em] text-[#C5A059] uppercase">
            The Raymond Shop • Gurdaspur
          </p>
          <p className="font-editorial italic text-2xl text-[#F4F0E8]">
            Unrolling the Bolt...
          </p>
        </div>
      </div>

      {/* Film / Wool Grain Overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Custom Tailor's Chalk Crosshair Cursor */}
      <div
        className="hidden lg:flex fixed top-0 left-0 pointer-events-none z-50 items-center justify-center transition-transform duration-150 ease-out"
        style={{
          transform: `translate3d(${cursorPos.x - 18}px, ${cursorPos.y - 18}px, 0) scale(${
            isHoveringInteractive ? 1.45 : 1
          })`,
        }}
      >
        <div
          className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-200 ${
            isHoveringInteractive
              ? 'border-[#C5A059] bg-[#C5A059]/10'
              : 'border-[#F4F0E8]/35'
          }`}
        >
          <div className="w-1 h-1 rounded-full bg-[#C5A059]" />
        </div>
      </div>

      {/* 60-Inch Tailor's Measuring Tape Scroll Indicator */}
      <aside className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2 pointer-events-none">
        <div className="bg-[#141414]/90 backdrop-blur-md border border-[#C5A059]/30 px-2.5 py-1.5 text-right">
          <span className="block font-mono-tech text-[9px] tracking-widest text-[#C5A059]">
            TAPE // INCH
          </span>
          <span className="font-mono-tech text-xs text-[#F4F0E8]">
            {tapeInches}&quot;
          </span>
        </div>
        <div className="w-3 h-48 border-r border-[#C5A059]/40 relative flex flex-col justify-between py-1">
          {Array.from({ length: 13 }).map((_, idx) => (
            <div
              key={idx}
              className={`self-end bg-[#C5A059]/50 ${
                idx % 3 === 0 ? 'w-3 h-[1px]' : 'w-1.5 h-[1px]'
              }`}
            />
          ))}
          <div
            className="absolute right-0 w-4 h-[2px] bg-[#C5A059] shadow-[0_0_8px_#C5A059]"
            style={{ top: `${scrollPercent}%` }}
          />
        </div>
      </aside>

      <Navbar scrollToSection={scrollToSection} />

      <main>
        <HeroSection
          smoothScrollY={scrollY}
          scrollToSection={scrollToSection}
        />
        <div className="chalk-divider h-[1px] w-full" />

        <AnatomySection />
        <div className="chalk-divider h-[1px] w-full" />

        <WorksSection onSelectWork={setActiveWork} />
        <div className="chalk-divider h-[1px] w-full mt-10" />

        <GuildSection />
        <div className="chalk-divider h-[1px] w-full" />

        <ChroniclesSection />
        <div className="chalk-divider h-[1px] w-full" />
      </main>

      <ShowroomFooter />

      <WorkModal
        activeWork={activeWork}
        onClose={() => setActiveWork(null)}
        scrollToSection={scrollToSection}
      />
    </div>
  );
}