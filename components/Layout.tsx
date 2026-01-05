
import React, { useState, useEffect } from 'react';
import { PHONE_NUMBER } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    // Handle "top" for logo
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const NavLink = ({ id, children }: { id: string, children: React.ReactNode }) => (
    <a 
      href={`#${id}`}
      onClick={(e) => scrollToSection(e, id)}
      className="hover:text-grove-accent transition-colors relative group cursor-pointer"
    >
      {children}
      <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-grove-accent transition-all group-hover:w-full"></span>
    </a>
  );

  return (
    <div className="flex flex-col min-h-screen selection:bg-grove-primary/10">
      {/* Header */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-white/95 backdrop-blur-xl border-b border-grove-primary/5 shadow-md py-2' 
          : 'bg-transparent py-6 border-b border-transparent'
      }`}>
        <header className="container mx-auto px-6 flex items-center justify-between lg:justify-center relative min-h-[80px]">
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden z-50 text-grove-primary p-2 -ml-2 hover:bg-grove-subtle rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* Logo */}
          <a 
            href="/" 
            onClick={(e) => scrollToSection(e, 'top')}
            className="flex flex-col group items-center justify-center transform transition-transform hover:scale-[1.02] duration-500 absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0"
          >
            <div className="relative flex flex-col items-center">
                <span className={`font-logo text-grove-primary leading-none z-10 drop-shadow-sm transition-all duration-500 ${isScrolled || isMobileMenuOpen ? 'text-5xl md:text-7xl' : 'text-7xl md:text-[11rem]'}`} style={{ transform: 'rotate(-5deg)' }}>
                Grove
                </span>
                <div className={`bg-white px-4 relative z-20 -mt-2 ${isScrolled || isMobileMenuOpen ? 'scale-75' : 'scale-110'} transition-transform duration-500`}>
                    <span className="font-sans text-[10px] md:text-sm font-black uppercase tracking-[0.4em] text-grove-primary border-t-2 border-b-2 border-grove-primary py-1 block whitespace-nowrap">
                    Cleaners
                    </span>
                </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className={`hidden lg:flex items-center gap-12 font-bold text-[11px] uppercase tracking-[0.2em] text-grove-primary/80 absolute top-full left-1/2 -translate-x-1/2 mt-4 transition-all duration-500 ${isScrolled ? 'opacity-0 pointer-events-none -mt-4' : 'opacity-100'}`}>
             <NavLink id="services">Services</NavLink>
             <NavLink id="heritage">Since 1948</NavLink>
             <NavLink id="wedding">Heirloom</NavLink>
             <NavLink id="contact">Contact</NavLink>
          </div>

          {/* Desktop Action Buttons */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-6">
             <a href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`} className="flex items-center gap-2 text-xs font-black text-grove-primary tracking-widest uppercase hover:text-grove-accent transition-colors group">
               <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse group-hover:bg-grove-accent"></span>
               {PHONE_NUMBER}
             </a>
             <button 
               onClick={(e) => scrollToSection(e, 'contact')}
               className="bg-grove-primary text-white px-8 py-3 rounded-md font-black text-[10px] uppercase tracking-[0.2em] hover:bg-grove-accent hover:shadow-xl transition-all shadow-lg shadow-grove-primary/20 transform hover:-translate-y-0.5 active:translate-y-0"
             >
              PICK-UP
            </button>
          </div>

          {/* Mobile Call Button (Icon only) */}
           <a 
             href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`} 
             className="lg:hidden text-grove-primary p-2 hover:bg-grove-subtle rounded-full transition-colors"
             aria-label="Call Us"
           >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
           </a>
        </header>

        {/* Mobile Menu Fullscreen Overlay */}
        <div className={`fixed inset-0 bg-white z-40 transition-all duration-500 lg:hidden flex flex-col pt-32 px-6 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}>
          <nav className="flex flex-col gap-8 text-center">
            <a href="#services" onClick={(e) => scrollToSection(e, 'services')} className="text-3xl font-serif text-grove-primary hover:text-grove-accent transition-colors">Services</a>
            <a href="#heritage" onClick={(e) => scrollToSection(e, 'heritage')} className="text-3xl font-serif text-grove-primary hover:text-grove-accent transition-colors">Since 1948</a>
            <a href="#wedding" onClick={(e) => scrollToSection(e, 'wedding')} className="text-3xl font-serif text-grove-primary hover:text-grove-accent transition-colors">Heirloom</a>
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="text-3xl font-serif text-grove-primary hover:text-grove-accent transition-colors">Contact</a>
            
            <div className="h-px bg-grove-primary/10 my-4 w-1/2 mx-auto"></div>
            
            <a href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`} className="flex items-center justify-center gap-3 text-lg font-black text-grove-primary uppercase tracking-widest hover:text-grove-accent transition-colors">
              <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
              {PHONE_NUMBER}
            </a>

            <button 
               onClick={(e) => scrollToSection(e, 'contact')}
               className="bg-grove-primary text-white w-full py-5 rounded-xl font-black text-sm uppercase tracking-[0.2em] shadow-xl mt-4 active:scale-95 transition-transform hover:bg-grove-accent"
             >
              Schedule Pick-Up
            </button>
          </nav>
        </div>
      </div>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer matching the Blue Sign Aesthetic */}
      <footer className="bg-grove-primary text-white pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/linen.png')]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
            <div className="md:col-span-5 space-y-6">
              <div className="inline-block border-2 border-white/20 p-8 rounded-xl bg-white/5">
                <div className="text-center">
                    <span className="font-logo text-6xl text-white block -mb-4">Grove</span>
                    <span className="font-black text-2xl uppercase tracking-[0.4em]">CLEANERS</span>
                    <div className="h-px bg-white/30 my-4"></div>
                    <p className="text-[10px] font-bold tracking-[0.5em] text-white/80">ESTABLISHED 1948</p>
                </div>
              </div>
              <p className="text-white/70 text-sm leading-relaxed max-w-md font-light">
                Same Day Service available. We specialize in Drycleaning Deluxe, wedding gown heirlooming, and suede & leather cleaning.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-black text-xs uppercase tracking-[0.4em] text-white/40 mb-8">Menu Board</h4>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-white/80">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-grove-accent rounded-full"></span> Dry Cleaning Deluxe</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-grove-accent rounded-full"></span> Complete Laundry</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-grove-accent rounded-full"></span> Wedding Gowns</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-grove-accent rounded-full"></span> Suede & Leather</li>
              </ul>
            </div>

            <div className="md:col-span-4">
               <div className="flex flex-col gap-4">
                 <div className="flex items-center gap-4 p-6 bg-white/10 rounded-xl border border-white/10">
                    <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                        <h5 className="font-bold uppercase tracking-widest text-xs mb-1">Same Day Service</h5>
                        <p className="text-[10px] opacity-70">Drop off by 9:00 AM</p>
                    </div>
                 </div>
                 <div className="text-right mt-4">
                    <p className="font-logo text-4xl opacity-20">Family Owned & Operated</p>
                 </div>
               </div>
            </div>
          </div>

          <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">© 1948–2025 Grove Cleaners & Laundry, Inc.</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Coral Gables • Miami</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
