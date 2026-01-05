
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import ChatBot from './components/ChatBot';
import ImageVisualizer from './components/ImageVisualizer';
import Testimonials from './components/Testimonials';
import { ICONS, PRICING_DATA, SERVICE_ZIPS, PHONE_NUMBER, SITE_IMAGES } from './constants';
import { GeminiService } from './services/geminiService';

const App: React.FC = () => {
  const [zipCode, setZipCode] = useState('');
  const [lookupResult, setLookupResult] = useState<'success' | 'fail' | null>(null);

  const checkArea = () => {
    if (!zipCode.trim()) return;
    if (SERVICE_ZIPS.includes(zipCode.trim())) {
      setLookupResult('success');
    } else {
      setLookupResult('fail');
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Layout>
      <div className="palm-shadow"></div>

      {/* Hero Section with Animated Ken Burns Background */}
      <section className="relative min-h-[90vh] flex flex-col justify-center pt-[45vh] pb-20 overflow-hidden">
        
        {/* Animated Background Layer */}
        <div 
          className="absolute inset-0 z-0 animate-zoom-in"
          style={{
            backgroundImage: `url(${SITE_IMAGES.storefront_real})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>

        {/* Light White Overlay (75% opacity) for text readability over the vintage photo */}
        <div className="absolute inset-0 bg-white/75 backdrop-blur-[1px] z-0"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            
            <div className="flex items-center justify-center gap-4 mb-10 w-full opacity-0 animate-fade-in-up">
              <div className="h-[1px] w-12 bg-grove-primary/30"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.6em] text-grove-primary">Since 1948</span>
              <div className="h-[1px] w-12 bg-grove-primary/30"></div>
            </div>

            <h1 className="hero-title font-serif text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-grove-primary leading-[0.85] mb-8 drop-shadow-sm opacity-0 animate-fade-in-up-delay">
            Dry Cleaning<br /><span className="text-grove-accent">Deluxe</span>
            </h1>
            
            {/* Same Day Service Badge - Centered & Glassy */}
            <div className="inline-block mb-10 relative opacity-0 animate-fade-in-up-delay-2">
                <div className="flex items-center gap-3 bg-white/80 backdrop-blur-md text-grove-primary px-6 py-4 rounded-full shadow-xl border border-white group hover:scale-105 transition-transform duration-300">
                    <div className="group-hover:animate-spin-slow">
                      <ICONS.Clock />
                    </div>
                    <div className="text-left">
                      <span className="font-sans text-[10px] font-black uppercase tracking-[0.2em] block leading-none mb-1">Same Day</span>
                      <span className="font-serif italic text-sm">Service Available</span>
                    </div>
                </div>
            </div>

            <p className="text-sm font-bold uppercase tracking-widest text-grove-primary mb-12 leading-loose max-w-2xl drop-shadow-sm opacity-0 animate-fade-in-up-delay-2">
                Wedding Gowns Heirloomed • Suede & Leather • Alterations
            </p>

            <div className="flex gap-4 opacity-0 animate-fade-in-up-delay-2">
                <button 
                    onClick={scrollToContact}
                    className="bg-grove-primary text-white px-12 py-5 rounded-lg font-black uppercase tracking-widest text-[11px] hover:bg-grove-primary/90 transition-all shadow-xl hover:-translate-y-1 relative overflow-hidden group"
                >
                    <span className="relative z-10">Start Service</span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>
            </div>
          </div>
        </div>
      </section>

      {/* Storefront Parallax Separator */}
      <section id="heritage" className="h-[60vh] relative bg-fixed bg-center bg-cover attachment-fixed group" style={{ backgroundImage: `url(${SITE_IMAGES.real_shop_interior})` }}>
        <div className="absolute inset-0 bg-grove-primary/40 transition-opacity duration-700 group-hover:opacity-30"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-md p-10 md:p-16 text-center max-w-2xl mx-4 shadow-2xl border border-white/50 transform transition-transform duration-700 group-hover:scale-105">
                <span className="font-logo text-6xl text-grove-primary block mb-2">Grove</span>
                <span className="font-black text-2xl text-grove-primary uppercase tracking-[0.4em]">Cleaners</span>
                <div className="w-12 h-1 bg-grove-accent mx-auto my-6"></div>
                <p className="text-grove-primary font-medium italic text-lg">"The Standard of Excellence in Coral Gables"</p>
            </div>
        </div>
      </section>

      {/* Services Section - Mimicking the Blue Sign */}
      <section id="services" className="py-32 bg-grove-subtle relative">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
             
             {/* The "Blue Sign" Card */}
             <div className="bg-grove-primary p-8 md:p-16 shadow-2xl relative overflow-hidden text-white border-8 border-white outline outline-1 outline-gray-200 transform hover:scale-[1.01] transition-transform duration-700">
                {/* Shimmer Effect */}
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_3s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent z-20 pointer-events-none"></div>
                
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
                    <div>
                        <div className="mb-10">
                          <span className="font-logo text-7xl text-white block -mb-4 animate-float">Grove</span>
                          <span className="font-black text-3xl uppercase tracking-[0.2em]">Cleaners</span>
                        </div>
                        <h2 className="text-xl font-serif font-bold mb-6 italic text-grove-accent">Menu of Services</h2>
                        <p className="text-white/70 text-sm leading-loose mb-8">
                            We pride ourselves on providing the highest quality care for your garments. From daily laundry to your most precious heirlooms.
                        </p>
                        <div className="flex items-center gap-4 text-white/80 border-t border-white/10 pt-8 group cursor-pointer hover:bg-white/5 p-4 rounded-xl transition-colors">
                            <div className="w-12 h-12 border-2 border-white/30 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-grove-primary transition-all">
                                <ICONS.Truck />
                            </div>
                            <div>
                                <h5 className="font-bold uppercase tracking-widest text-xs">Pick-up & Delivery</h5>
                                <p className="text-[10px] opacity-70">Gables • Grove • Brickell</p>
                            </div>
                        </div>
                    </div>

                    {/* The List from the Sign */}
                    <div className="bg-white/5 p-10 border border-white/10 backdrop-blur-sm relative hover:bg-white/10 transition-colors duration-500">
                        {/* Screws for the sign aesthetic */}
                        <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-white/20 shadow-inner"></div>
                        <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-white/20 shadow-inner"></div>
                        <div className="absolute bottom-4 left-4 w-3 h-3 rounded-full bg-white/20 shadow-inner"></div>
                        <div className="absolute bottom-4 right-4 w-3 h-3 rounded-full bg-white/20 shadow-inner"></div>

                        <ul className="space-y-6">
                            {PRICING_DATA.map((item, idx) => (
                                <li key={idx} className="flex items-baseline justify-between border-b border-white/10 pb-4 last:border-0 last:pb-0 group cursor-default">
                                    <span className="font-serif text-xl md:text-2xl group-hover:text-grove-accent transition-colors group-hover:translate-x-2 duration-300 inline-block">{item.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
             </div>

          </div>
        </div>
      </section>

      {/* Facility & Interior Tour */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
                <div className="max-w-xl">
                    <span className="text-[10px] font-black uppercase tracking-[0.6em] text-grove-primary mb-4 block">Inside The Plant</span>
                    <h2 className="font-serif text-5xl md:text-6xl text-grove-primary leading-none">
                        Mastery in <br/>Motion.
                    </h2>
                </div>
                <p className="max-w-sm text-sm text-grove-primary/70 leading-relaxed">
                    Our facility combines traditional hand-finishing with modern technology. Every garment moves through our rigid quality control checkpoints.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 min-h-[600px]">
                {/* Large Interior Shot - Updated to Real Shirt Image */}
                <div className="relative group overflow-hidden bg-gray-100 rounded-2xl h-[400px] md:h-full shadow-lg">
                    <div className="absolute inset-0 bg-grove-primary/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <img 
                      src={SITE_IMAGES.real_shirt_detail} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                      alt="Finished Garment Detail" 
                      loading="lazy" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-grove-primary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8 z-20">
                        <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <h4 className="font-serif text-2xl">Hand Finished</h4>
                            <p className="text-xs font-bold uppercase tracking-widest opacity-80">Quality You Can Feel</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-6 h-full">
                     {/* Wedding Box Detail - Added id='wedding' for navigation target */}
                     <div id="wedding" className="relative group overflow-hidden bg-gray-100 rounded-2xl flex-1 min-h-[300px] shadow-lg flex flex-col scroll-mt-32 cursor-pointer">
                        <img 
                          src={SITE_IMAGES.wedding_box} 
                          className="w-full h-full object-cover flex-grow transition-transform duration-1000 group-hover:scale-110" 
                          alt="Wedding Gown Preservation" 
                          loading="lazy" 
                        />
                        <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-6 shadow-lg max-w-xs rounded-xl relative z-10 -mt-24 ml-6 mb-6 transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl">
                             <h4 className="font-serif text-xl text-grove-primary mb-1">Heirlooming</h4>
                             <p className="text-[10px] font-black uppercase tracking-widest text-grove-primary/60">Museum Quality Preservation</p>
                        </div>
                     </div>
                     {/* Detail Shot - Fixed Height */}
                     <div className="h-[180px] bg-grove-primary p-10 flex items-center justify-center text-center text-white relative overflow-hidden rounded-2xl border border-white/10 shadow-lg shrink-0 group">
                        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/linen.png')] transition-opacity group-hover:opacity-20"></div>
                        <div className="relative z-10 transition-transform duration-500 group-hover:scale-110">
                            <span className="font-logo text-5xl mb-2 block">75+</span>
                            <span className="text-xs font-bold uppercase tracking-[0.3em]">Years of Expertise</span>
                        </div>
                     </div>
                </div>
            </div>
        </div>
      </section>

      {/* Testimonials - Rendered dynamically via AI */}
      <Testimonials />

      {/* AI Visualizer Section */}
      <section className="py-32 bg-grove-subtle">
         <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16 text-center">
                     <span className="font-logo text-6xl opacity-10 text-grove-primary animate-pulse">Digital</span>
                     <h2 className="text-4xl font-serif text-grove-primary -mt-8">Restoration Visualizer</h2>
                </div>
                <ImageVisualizer />
            </div>
         </div>
      </section>

      {/* Route Checker */}
      <section id="contact" className="py-32 bg-white border-t border-grove-subtle">
        <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="font-serif text-4xl text-grove-primary mb-4">Check Delivery Availability</h2>
                <p className="text-sm text-grove-primary/50 uppercase tracking-widest font-bold mb-10">
                    Coral Gables • Brickell • Coconut Grove
                </p>
                <div className="flex flex-col md:flex-row gap-4 justify-center max-w-md mx-auto">
                    <input 
                      type="text" 
                      placeholder="ENTER ZIP CODE" 
                      value={zipCode}
                      onChange={(e) => {
                        setZipCode(e.target.value);
                        setLookupResult(null);
                      }}
                      onKeyDown={(e) => e.key === 'Enter' && checkArea()}
                      className="flex-grow bg-grove-subtle px-6 py-4 rounded-lg text-center text-sm font-black tracking-widest outline-none border border-transparent focus:border-grove-primary transition-all uppercase placeholder:text-grove-primary/20 text-grove-primary focus:shadow-lg focus:scale-105 duration-300"
                    />
                    <button 
                      onClick={checkArea}
                      className="bg-grove-primary text-white px-8 py-4 rounded-lg font-black uppercase tracking-[0.2em] text-[10px] hover:bg-grove-primary/90 transition-all shadow-lg hover:scale-105 active:scale-95"
                    >
                      Check
                    </button>
                </div>
                 {lookupResult && (
                    <div className={`mt-6 p-4 rounded-lg inline-flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${
                      lookupResult === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                    }`}>
                      <span className="text-[10px] font-black tracking-widest uppercase">
                        {lookupResult === 'success' ? '✓ We Service Your Area' : '✕ Outside Service Zone'}
                      </span>
                    </div>
                  )}
            </div>
        </div>
      </section>

      <ChatBot />
    </Layout>
  );
};

export default App;
