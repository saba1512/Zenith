import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* ლოგო */}
        <Link to="/" className="text-xl font-black tracking-[0.15em] uppercase text-slate-900">
          Zenith
        </Link>
        
        {/* დესკტოპ ნავიგაცია */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-500">
          <Link to="/" className="hover:text-slate-900 transition-colors duration-300">Home</Link>
          <Link to="/" className="hover:text-slate-900 transition-colors duration-300">About</Link>
          <Link to="/" className="hover:text-slate-900 transition-colors duration-300">Contact</Link>
          <Link to="/" className="hover:text-slate-900 transition-colors duration-300">Requirements</Link>
        </nav>

        {/* დესკტოპ ღილაკი */}
        <button className="hidden md:block px-6 py-2.5 bg-slate-900 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all duration-300 cursor-pointer">
          Sign up
        </button>

        {/* ბურგერი მობილურისთვის */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden flex flex-col gap-1 z-50 cursor-pointer">
          <span className={`h-0.5 w-6 bg-slate-900 transition-all duration-300 ${isOpen ? "rotate-45 translate-y-1.5" : ""}`}></span>
          <span className={`h-0.5 w-6 bg-slate-900 transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}></span>
          <span className={`h-0.5 w-6 bg-slate-900 transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
        </button>
      </div>

      {/* მობილურის მენიუ */}
      <div className={`absolute top-full left-0 w-full bg-white p-6 flex flex-col gap-4 text-center text-sm font-bold uppercase transition-all duration-300 md:hidden shadow-lg ${isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}>
        <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-slate-900 py-2">Home</Link>
        <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-slate-900 py-2">About</Link>
        <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-slate-900 py-2">Contact</Link>
        <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-slate-900 py-2">Requirements</Link>
      </div>
    </header>
  );
};

export default Header;