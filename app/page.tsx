'use client';

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

// FadeIn Component for scroll animations
function FadeIn({ children, delay = 0, duration = 0.5 }: { children: React.ReactNode; delay?: number; duration?: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="transition-all"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity ${duration}s cubic-bezier(0.25, 1, 0.5, 1) ${delay}s, transform ${duration}s cubic-bezier(0.25, 1, 0.5, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// Stats Counter Component
function AnimatedCounter({ end, duration = 1200, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          setTriggered(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [triggered]);

  useEffect(() => {
    if (!triggered) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [triggered, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Custom Business Software & ERPs",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Custom 3D Tilt Hook for flyer image
  const [tiltCoords, setTiltCoords] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setTiltCoords({ x: x * 12, y: -y * 12 }); // limit degrees
  };
  const handleMouseLeave = () => {
    setTiltCoords({ x: 0, y: 0 });
  };

  const services = [
    {
      title: "Custom Business Software & ERPs",
      description: "Tailored software solutions for your business including custom CRMs, billing systems, inventory portals, and ERP dashboards to automate your operations and scale growth.",
      icon: (
        <svg className="w-8 h-8 text-accent-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Bookkeeping & Financial Reporting",
      description: "Accurate double-entry bookkeeping, ledger maintenance, cash flow tracking, and professional financial statement preparation.",
      icon: (
        <svg className="w-8 h-8 text-primary-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: "Business Registration",
      description: "Hassle-free company registration, partnership deeds, legal documentation, and complete licensing solutions to kickstart your venture.",
      icon: (
        <svg className="w-8 h-8 text-accent-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Sales Tax & Income Tax",
      description: "Expert tax planning, timely filing of monthly sales tax returns, annual income tax filing, and full audit representations.",
      icon: (
        <svg className="w-8 h-8 text-accent-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 11h.01M12 7h.01M15 11h.01M12 14h.01M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z" />
        </svg>
      )
    },
    {
      title: "Social Media Management",
      description: "Creative digital marketing strategies, post designs, content planning, and audience engagement to build a strong online presence.",
      icon: (
        <svg className="w-8 h-8 text-primary-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      )
    },
    {
      title: "Logo, Letterhead & Stamps Design",
      description: "Premium corporate identity design including modern logos, official letterheads, custom stamps, and high-impact brand collateral.",
      icon: (
        <svg className="w-8 h-8 text-accent-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      )
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "Custom Business Software & ERPs",
          message: ""
        });
      }, 4000);
    }, 1500);
  };

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-light-neutral via-white to-primary-blue/10 dark:from-dark-neutral dark:via-[#0D1117] dark:to-primary-blue/5 py-24 lg:py-36 overflow-hidden">
        {/* Dynamic Floating Background Elements */}
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-primary-blue/10 dark:bg-primary-blue/5 filter blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent-orange/10 dark:bg-accent-orange/5 filter blur-3xl animate-float-medium pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-60 h-60 rounded-full bg-accent-yellow/10 dark:bg-accent-yellow/5 filter blur-3xl animate-float-fast pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-16 items-center relative z-10">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
            <FadeIn delay={0}>
              <span className="inline-block self-center lg:self-start bg-primary-blue/10 dark:bg-primary-blue/20 text-primary-blue dark:text-secondary-blue px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase shadow-sm">
                ✦ Professional Business Consultancy
              </span>
            </FadeIn>
            
            <FadeIn delay={0.15}>
              <h1 className="text-4xl sm:text-5xl lg:text-7.5xl font-extrabold tracking-tight text-dark-neutral dark:text-white leading-[1.1]">
                Empowering Your Business <br />
                <span className="gradient-text-animated">
                  with Smart Solutions
                </span>
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.3}>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                We specialize in corporate identity, bookkeeping, registration, taxation, and customized business software to accelerate your operational efficiency and brand value.
              </p>
            </FadeIn>

            <FadeIn delay={0.45}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
                <a 
                  href="#services" 
                  className="relative group bg-primary-blue text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-primary-blue/20 hover:shadow-xl hover:shadow-primary-blue/35 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-center overflow-hidden"
                >
                  <span className="relative z-10">Explore Our Services</span>
                  <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a 
                  href="#contact" 
                  className="bg-white dark:bg-[#1E2530] border border-slate-200/80 dark:border-white/10 text-dark-neutral dark:text-white px-8 py-4 rounded-full font-bold hover:border-primary-blue/30 dark:hover:border-primary-blue/40 hover:bg-slate-50/50 dark:hover:bg-[#252E3B] transition-all duration-300 text-center flex items-center justify-center gap-2 group shadow-sm hover:shadow-md"
                >
                  <span>Book Free Consultation</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Right Media Card Column */}
          <div className="lg:col-span-5 flex justify-center">
            <FadeIn delay={0.3} duration={1}>
              <div 
                className="relative max-w-sm sm:max-w-md w-full rounded-3xl p-6 bg-white dark:bg-[#1E2530] border border-slate-200/50 dark:border-white/5 shadow-2xl transition-all duration-200 cursor-pointer overflow-hidden group select-none"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  transform: `perspective(1000px) rotateX(${tiltCoords.y}deg) rotateY(${tiltCoords.x}deg) scale(1.01)`,
                }}
              >
                {/* Neon Glow Hover Ring */}
                <span className="absolute -inset-[1px] rounded-3xl bg-gradient-to-tr from-primary-blue to-accent-orange opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-[2px]" />
                
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-6 bg-slate-100 dark:bg-slate-800 shadow-inner">
                  <Image 
                    src="/Post.jpeg" 
                    alt="SmartBiz Hub Services Flyer" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="flex justify-between items-center relative z-10">
                  <div>
                    <h3 className="font-extrabold text-xl text-dark-neutral dark:text-white group-hover:text-primary-blue transition-colors">SmartBiz Solutions</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Accelerate Your Business Growth</p>
                  </div>
                  <a 
                    href="https://wa.me/923365075044" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full transition-all duration-300 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-110 active:scale-95"
                    aria-label="WhatsApp Us"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white dark:bg-[#0D1117] border-t border-slate-100 dark:border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col gap-4">
            <FadeIn delay={0}>
              <span className="text-accent-orange dark:text-accent-orange font-bold tracking-wider uppercase text-xs sm:text-sm bg-accent-orange/10 px-4 py-1.5 rounded-full">
                What We Offer
              </span>
            </FadeIn>
            
            <FadeIn delay={0.15}>
              <h2 className="text-3xl sm:text-4.5xl font-extrabold text-dark-neutral dark:text-white">Our Smart Services</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-primary-blue to-secondary-blue mx-auto rounded-full mt-3" />
            </FadeIn>
            
            <FadeIn delay={0.3}>
              <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm sm:text-base leading-relaxed">
                We provide end-to-end consulting and implementation services customized to boost efficiency, streamline compliance, and grow your digital footprint.
              </p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <FadeIn key={index} delay={index * 0.1} duration={0.6}>
                <div 
                  className="group p-8 rounded-2xl border border-slate-100 dark:border-white/5 bg-light-neutral/40 dark:bg-[#1E2530]/40 hover:bg-white dark:hover:bg-[#1E2530] hover:shadow-2xl hover:border-primary-blue/30 transition-all duration-400 flex flex-col gap-6 relative overflow-hidden h-full"
                >
                  {/* Color Glow Overlay */}
                  <span className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-primary-blue/5 group-hover:bg-primary-blue/10 filter blur-xl transition-all duration-500" />
                  
                  <div className="p-4 bg-white dark:bg-[#1E2530] border border-slate-100 dark:border-white/10 group-hover:bg-primary-blue/5 rounded-2xl w-fit shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    {service.icon}
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <h3 className="font-extrabold text-xl text-dark-neutral dark:text-white group-hover:text-primary-blue transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                      {service.description}
                    </p>
                  </div>
                  
                  <div className="mt-auto pt-4 border-t border-slate-100/50 dark:border-white/5 flex items-center gap-2 text-primary-blue dark:text-secondary-blue font-bold text-xs uppercase tracking-wider group-hover:gap-3 transition-all cursor-pointer">
                    <span>Learn More</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-24 bg-light-neutral dark:bg-[#1E2530]/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,102,179,0.05),transparent)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-6 flex flex-col gap-6">
              <FadeIn delay={0}>
                <span className="text-primary-blue dark:text-secondary-blue font-bold tracking-wider uppercase text-xs sm:text-sm bg-primary-blue/10 dark:bg-primary-blue/20 px-4 py-1.5 rounded-full w-fit">
                  Why Choose SmartBiz Hub
                </span>
              </FadeIn>
              
              <FadeIn delay={0.15}>
                <h2 className="text-3xl sm:text-4.5xl font-extrabold text-dark-neutral dark:text-white leading-[1.2]">
                  Empowering Businesses With Unrivaled Integrity and Trust
                </h2>
              </FadeIn>
              
              <FadeIn delay={0.3}>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
                  SmartBiz Hub bridges the gap between modern technology and traditional compliance. Whether you are setting up a brand-new entity, handling complicated tax filings, requiring software dashboards, or growing your social presence, we act as your dedicated growth partner.
                </p>
              </FadeIn>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                {[
                  { title: "Expert Advisory", desc: "Years of tax & legal excellence" },
                  { title: "Modern Tools", desc: "Automated accounting setups" },
                  { title: "Dedicated Support", desc: "Always here for questions" },
                  { title: "100% Transparency", desc: "Secure operations & pricing" }
                ].map((item, i) => (
                  <FadeIn key={i} delay={0.35 + i * 0.08}>
                    <div className="flex gap-3.5 items-start p-4 bg-white dark:bg-[#1E2530] border border-slate-100 dark:border-white/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="p-2 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl mt-0.5">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-extrabold text-dark-neutral dark:text-white text-sm">{item.title}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

            {/* Statistics Column */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
              {[
                { label: "Happy Clients", end: 150, suffix: "+", color: "text-primary-blue", bg: "bg-primary-blue/5" },
                { label: "Satisfaction Rate", end: 99, suffix: "%", color: "text-accent-orange", bg: "bg-accent-orange/5" },
                { label: "Expert Services", end: 6, suffix: "+", color: "text-accent-yellow", bg: "bg-accent-yellow/5" },
                { label: "Support Hours", end: 24, suffix: "/7", color: "text-primary-blue", bg: "bg-primary-blue/5" }
              ].map((stat, idx) => (
                <FadeIn key={idx} delay={stat.end === 24 ? 0.35 : idx * 0.1} duration={0.6}>
                  <div className="bg-white dark:bg-[#1E2530] p-8 rounded-2xl shadow-sm border border-slate-200/50 dark:border-white/5 text-center flex flex-col justify-center gap-1 group hover:border-primary-blue/20 transition-all hover:scale-105 duration-300">
                    <span className={`text-4xl sm:text-5xl font-black ${stat.color} group-hover:scale-110 transition-transform duration-300 inline-block`}>
                      <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                    </span>
                    <span className="font-bold text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-1">{stat.label}</span>
                  </div>
                </FadeIn>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white dark:bg-[#0D1117] border-t border-slate-100 dark:border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Contact Details Column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <FadeIn delay={0}>
                <span className="text-accent-orange dark:text-accent-orange font-bold tracking-wider uppercase text-xs sm:text-sm bg-accent-orange/10 px-4 py-1.5 rounded-full w-fit">
                  Connect With Us
                </span>
              </FadeIn>
              
              <FadeIn delay={0.15}>
                <h2 className="text-3xl sm:text-4.5xl font-extrabold text-dark-neutral dark:text-white leading-[1.2]">
                  Let's Build Something Great Together
                </h2>
              </FadeIn>
              
              <FadeIn delay={0.3}>
                <p className="text-slate-600 dark:text-slate-400">
                  Reach out to us directly or fill out the form, and our expert advisory panel will get back to you within 24 hours.
                </p>
              </FadeIn>

              <div className="flex flex-col gap-5 mt-4">
                {[
                  {
                    title: "Phone / WhatsApp",
                    val: "0337-5725168 | +92 336 5075044",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 00.099.281L7.75 7.75a10 10 0 006.5 6.5l1.01-1.01a1 1 0 00.281.099l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    )
                  },
                  {
                    title: "Email Address",
                    val: "smartbzhub@gmail.com",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    )
                  },
                  {
                    title: "Working Hours",
                    val: "Mon - Sat: 9:00 AM - 6:00 PM",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )
                  }
                ].map((item, idx) => (
                  <FadeIn key={idx} delay={0.35 + idx * 0.1}>
                    <div className="flex gap-4 items-center p-4 rounded-2xl bg-light-neutral/50 dark:bg-[#1E2530]/30 border border-slate-100 dark:border-white/5 hover:border-primary-blue/20 transition-all group">
                      <div className="p-3 bg-primary-blue/5 dark:bg-primary-blue/20 text-primary-blue dark:text-secondary-blue rounded-xl group-hover:scale-110 transition-transform">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-dark-neutral dark:text-white text-sm">{item.title}</h4>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{item.val}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={0.65}>
                <div className="mt-4">
                  <a 
                    href="https://wa.me/923365075044"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-full shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </FadeIn>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <FadeIn delay={0.3} duration={1}>
                <div className="bg-light-neutral/50 dark:bg-[#1E2530]/40 border border-slate-200/50 dark:border-white/5 p-8 rounded-3xl relative overflow-hidden shadow-xl">
                  {/* Subtle Background Accent */}
                  <span className="absolute bottom-0 right-0 w-32 h-32 rounded-full bg-primary-blue/5 filter blur-2xl pointer-events-none" />
                  
                  <h3 className="font-extrabold text-2xl text-dark-neutral dark:text-white mb-6">Send A Query</h3>
                  
                  {submitted ? (
                    <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-800 dark:text-emerald-400 p-8 rounded-2xl text-center flex flex-col items-center gap-4 animate-float-fast">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center animate-pulse-glow">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                        </svg>
                      </div>
                      <h4 className="font-black text-xl">Thank You!</h4>
                      <p className="text-sm text-emerald-700 dark:text-slate-400 max-w-sm leading-relaxed">
                        Your query has been recorded. Our team will contact you shortly to discuss your custom solution.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative">
                      
                      {isSubmitting && (
                        <div className="absolute inset-0 bg-white/70 dark:bg-[#1E2530]/70 backdrop-blur-[2px] rounded-2xl flex items-center justify-center z-50 transition-opacity">
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-10 h-10 border-4 border-primary-blue border-t-transparent rounded-full animate-spin" />
                            <span className="font-bold text-sm text-primary-blue">Submitting Query...</span>
                          </div>
                        </div>
                      )}

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label htmlFor="name" className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Your Name</label>
                          <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            required 
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="John Doe" 
                            className="p-4 bg-white dark:bg-[#1E2530] border border-slate-200/80 dark:border-white/10 rounded-2xl focus:border-primary-blue dark:focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/25 dark:focus:ring-primary-blue/25 outline-none transition-all text-sm text-dark-neutral dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label htmlFor="email" className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Email Address</label>
                          <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            required 
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="john@example.com" 
                            className="p-4 bg-white dark:bg-[#1E2530] border border-slate-200/80 dark:border-white/10 rounded-2xl focus:border-primary-blue dark:focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/25 dark:focus:ring-primary-blue/25 outline-none transition-all text-sm text-dark-neutral dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label htmlFor="phone" className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Phone Number</label>
                          <input 
                            type="text" 
                            id="phone" 
                            name="phone" 
                            required 
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="0300-1234567" 
                            className="p-4 bg-white dark:bg-[#1E2530] border border-slate-200/80 dark:border-white/10 rounded-2xl focus:border-primary-blue dark:focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/25 dark:focus:ring-primary-blue/25 outline-none transition-all text-sm text-dark-neutral dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label htmlFor="service" className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Required Service</label>
                          <div className="relative">
                            <select 
                              id="service" 
                              name="service" 
                              value={formData.service}
                              onChange={handleInputChange}
                              className="w-full p-4 bg-white dark:bg-[#1E2530] border border-slate-200/80 dark:border-white/10 rounded-2xl focus:border-primary-blue dark:focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/25 dark:focus:ring-primary-blue/25 outline-none transition-all text-sm text-dark-neutral dark:text-white appearance-none cursor-pointer"
                            >
                              <option>Custom Business Software & ERPs</option>
                              <option>Bookkeeping & Financial Reporting</option>
                              <option>Business Registration</option>
                              <option>Sales Tax & Income Tax</option>
                              <option>Social Media Management</option>
                              <option>Logo, Letterhead & Stamps Design</option>
                            </select>
                            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-500">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="message" className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Your Message</label>
                        <textarea 
                          id="message" 
                          name="message" 
                          rows={4} 
                          required 
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Briefly describe your business needs..." 
                          className="p-4 bg-white dark:bg-[#1E2530] border border-slate-200/80 dark:border-white/10 rounded-2xl focus:border-primary-blue dark:focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/25 dark:focus:ring-primary-blue/25 outline-none transition-all text-sm text-dark-neutral dark:text-white resize-none placeholder:text-slate-400 dark:placeholder:text-slate-600"
                        />
                      </div>

                      <button 
                        type="submit" 
                        className="relative overflow-hidden bg-primary-blue text-white font-bold py-4.5 rounded-2xl shadow-lg shadow-primary-blue/20 hover:shadow-primary-blue/35 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer group mt-2"
                      >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          <span>Submit Query</span>
                          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </span>
                        <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    </form>
                  )}
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
