import React from "react";

const Footer = () => {
  return (
    <footer className="w-full px-6 py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        
        {/* მთავარი ქსელი */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* ბრენდის ნაწილი */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-black uppercase tracking-widest mb-6">Zenith.</h3>
            <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
              Architecting the next generation of digital systems with precision and absolute focus.
            </p>
          </div>

          {/* ნავიგაცია */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-900 mb-6">Navigation</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              {["Work", "Manifest", "Labs", "Contact"].map((item) => (
                <li key={item} className="hover:text-slate-900 cursor-pointer transition-colors duration-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* სოციალური */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-900 mb-6">Social</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              {["Twitter", "GitHub", "LinkedIn", "Instagram"].map((item) => (
                <li key={item} className="hover:text-slate-900 cursor-pointer transition-colors duration-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ქვედა ხაზი */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-100">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest">
            © 2026 Zenith Labs. All rights reserved.
          </p>
          <div className="flex gap-8 mt-6 md:mt-0">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest cursor-pointer hover:text-slate-900">Privacy</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest cursor-pointer hover:text-slate-900">Terms</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;