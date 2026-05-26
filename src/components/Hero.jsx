import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Hero = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const graphicRef = useRef(null);

  useEffect(() => {
    // GSAP ანიმაციის ტაიმლაინი
    const tl = gsap.timeline();
    tl.fromTo(titleRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" })
      .fromTo(subtitleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.5")
      .fromTo(graphicRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1.2, ease: "back.out(1.7)" }, "-=0.7");
  }, []);

  return (
    <section className="w-full min-h-[90vh] flex items-center justify-center text-center px-6 pt-36 pb-32 relative z-10 bg-slate-50 mb-16">
      {/* Soft Background Glows */}
      <div className="absolute w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute w-[200px] h-[200px] bg-sky-400/5 rounded-full blur-[80px] pointer-events-none -z-10 top-1/4 left-1/4" />

      <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl mx-auto gap-20 lg:gap-12">
        
        {/* მარცხენა მხარე — ტექსტები */}
        <div className="flex-1 flex flex-col items-center lg:items-start lg:text-left text-center">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.5em] text-indigo-600 font-bold mb-6 block">
            Elevate Your Experience
          </span>
          
          <h1 ref={titleRef} className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight uppercase mb-8 leading-[0.95] text-slate-900 max-w-3xl">
            Project <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-sky-500 to-slate-900">
              Zenith
            </span>
          </h1>
          
          <p ref={subtitleRef} className="text-sm sm:text-base text-slate-500 max-w-lg mx-auto lg:mx-0 font-light leading-relaxed mb-12">
            A premium minimalist space designed for ultimate focus and performance. Zenith offers unique digital sanctuaries, crafted in the deep essence of the night for the supernatural and the modern web. Our interface architecture ensures unparalleled speed and security. Experience luxury, engineered for those who demand the zenith of performance.
          </p>

          <button className="px-9 py-4 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md hover:bg-slate-800 hover:shadow-xl transition-all duration-300 cursor-pointer">
            Explore Project
          </button>
        </div>

        {/* მარჯვენა მხარე — ანიმაციური CSS გრაფიკა (ხაზების გარეშე) */}
        <div ref={graphicRef} className="flex-1 flex items-center justify-center relative lg:pt-12 w-full min-h-[380px] sm:min-h-[480px]">
          {/* Main geometric figure */}
          <div className="w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] border border-slate-200/50 rounded-full relative animate-[spin_30s_linear_infinite]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border-2 border-indigo-200 rounded-[40%] animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] border border-sky-200 rounded-[20%] rotate-45 animate-pulse delay-300" />
            
            {/* Orbits */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-sky-400 blur-[3px]" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 delay-500" />
            <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-200 blur-[2px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;