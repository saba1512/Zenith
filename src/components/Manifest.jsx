import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Manifest = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%", // ანიმაცია დაიწყება როცა სექციის 70% გამოჩნდება
        },
      });

      tl.fromTo(".manifest-text", 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out" }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full px-6 py-32 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* მარცხენა მხარე */}
          <div className="flex flex-col gap-8 manifest-text">
            <span className="text-[10px] uppercase tracking-[0.4em] text-slate-400 font-bold">
              Our Philosophy
            </span>
            
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-slate-900 leading-[0.9]">
              Silence <br />
              <span className="text-slate-200">the</span> <br />
              Noise.
            </h2>
          </div>

          {/* მარჯვენა მხარე */}
          <div className="flex flex-col gap-6 manifest-text">
            <p className="text-xl md:text-2xl text-slate-600 font-light leading-relaxed">
              In an era of digital chaos, we advocate for <strong className="text-slate-900 font-medium">absolute clarity</strong>. 
            </p>
            <p className="text-sm md:text-base text-slate-500 font-light leading-relaxed max-w-md">
              Zenith isn't just about interface; it's about the reduction of friction. Every pixel, every interaction, and every transition is calculated to serve a singular purpose: 
              <span className="block mt-4 text-slate-900 font-bold uppercase tracking-widest text-[10px]">
                Focus is the ultimate luxury.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Manifest;