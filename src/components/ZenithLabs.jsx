import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ZenithLabs = () => {
  const containerRef = useRef(null);
  const graphicRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // ანიმაცია: სქროლზე გამოჩენა
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
      },
    });

    tl.fromTo(graphicRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1.5, ease: "power3.out" })
      .fromTo(textRef.current, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 1 }, "-=1");
  }, []);

  return (
    <section ref={containerRef} className="w-full max-w-7xl mx-auto px-6 py-32 overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-24 items-center">
        
        {/* მარცხენა: Hero-ს სტილის გეომეტრიული გრაფიკა */}
        <div ref={graphicRef} className="flex-1 flex items-center justify-center w-full min-h-[500px]">
          <div className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] border border-slate-900 rounded-full relative animate-[spin_30s_linear_infinite]">
            {/* შიდა ორბიტები */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border border-slate-900/40 rounded-[40%] animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] border border-slate-900/20 rounded-[20%] rotate-45 animate-pulse delay-300" />
            
            {/* ორბიტალური წერტილები */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-slate-900" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-400" />
            <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-3 h-3 rounded-full bg-slate-900" />
          </div>
        </div>

        {/* მარჯვენა: ტექსტი */}
        <div ref={textRef} className="flex-1">
          <span className="text-[10px] uppercase tracking-[0.5em] text-slate-400 font-bold mb-8 block">
            Zenith Labs
          </span>
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-slate-900 mb-10 leading-[0.9]">
            The <br /> 
           <span className="text-slate-300">Engine</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-light leading-relaxed max-w-lg">
            We operate at the intersection of performance and simplicity. 
            By stripping away the digital noise, we construct systems that 
            are not just functional, but inherently elegant. 
            <span className="block mt-6 text-slate-900 font-medium">
              Precision in every line.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
};

export default ZenithLabs;