'use client';

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px", // Trigger when element is near center view
      threshold: 0.1,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    const sections = ["home", "services", "about", "contact"];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <>
      {/* Top Banner Contact */}
      <div className="bg-gradient-to-r from-primary-blue to-secondary-blue text-white py-2 px-4 text-xs sm:text-sm font-medium border-b border-white/10 z-50 relative">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5 hover:text-accent-yellow transition-colors cursor-pointer group">
              <svg className="w-4 h-4 text-accent-yellow group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 00.099.281L7.75 7.75a10 10 0 006.5 6.5l1.01-1.01a1 1 0 00.281.099l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              0337-5725168 | +92 336 5075044
            </span>
            <span className="flex items-center gap-1.5 hover:text-accent-yellow transition-colors cursor-pointer group">
              <svg className="w-4 h-4 text-accent-yellow group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              smartbzhub@gmail.com
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a 
              href="https://wa.me/923365075044" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-accent-yellow hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-1.5 bg-white/10 hover:bg-white/20 py-1 px-3.5 rounded-full text-xs"
            >
              <svg className="w-3.5 h-3.5 fill-current text-emerald-400" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header / Sticky Navbar */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled 
            ? "bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-md shadow-lg border-b border-primary-blue/10 py-2" 
            : "bg-white/95 dark:bg-[#0D1117]/95 border-b border-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center transition-all duration-300">
          <div className="flex items-center gap-3">
            <a href="/" className="relative w-80 h-22 block hover:scale-105 active:scale-95 transition-transform duration-300">
              <Image 
                src="/Logo.jpeg" 
                alt="SmartBiz Hub Logo" 
                fill 
                className="object-contain dark:brightness-110" 
                priority
              />
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-medium">
            {["home", "services", "about", "contact"].map((id) => (
              <a 
                key={id}
                href={`#${id}`} 
                className={`relative py-2 text-sm uppercase tracking-wider transition-colors duration-300 ${
                  activeSection === id 
                    ? "text-primary-blue font-bold" 
                    : "text-dark-neutral/80 dark:text-white/80 hover:text-primary-blue"
                } group`}
              >
                {id === "about" ? "Why Us" : id}
                <span 
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary-blue to-secondary-blue transform origin-left transition-transform duration-300 ${
                    activeSection === id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`} 
                />
              </a>
            ))}
            
            <a 
              href="#contact" 
              className="relative overflow-hidden bg-accent-orange text-white px-6 py-2.5 rounded-full font-bold shadow-md shadow-accent-orange/25 transition-all duration-300 hover:shadow-lg hover:shadow-accent-orange/40 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 group"
            >
              <span className="relative z-10">Get Started</span>
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2.5 rounded-xl border border-slate-200/50 hover:bg-slate-50 dark:hover:bg-white/5 text-dark-neutral dark:text-white transition-all cursor-pointer"
            aria-label="Toggle Mobile Menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between items-center group">
              <span className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div 
          className={`md:hidden absolute left-0 right-0 bg-white dark:bg-[#0D1117] border-b border-primary-blue/10 px-6 overflow-hidden transition-all duration-500 ease-in-out ${
            mobileMenuOpen ? "max-h-[350px] py-6 opacity-100 shadow-xl" : "max-h-0 py-0 opacity-0 pointer-events-none"
          }`}
        >
          <div className="flex flex-col gap-4">
            {["home", "services", "about", "contact"].map((id) => (
              <a 
                key={id}
                href={`#${id}`} 
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 text-sm uppercase tracking-wide border-b border-slate-100 dark:border-white/5 transition-colors ${
                  activeSection === id 
                    ? "text-primary-blue font-bold" 
                    : "text-dark-neutral dark:text-white/80 hover:text-primary-blue"
                }`}
              >
                {id === "about" ? "Why Us" : id}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="bg-accent-orange text-white text-center py-3 rounded-full font-bold shadow-md shadow-accent-orange/20 mt-2 hover:brightness-105 active:scale-[0.98] transition-all"
            >
              Get Started
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
