
import React, { useState } from 'react';
import { GeminiService } from '../services/geminiService';

const ImageVisualizer: React.FC = () => {
  const [prompt, setPrompt] = useState('Bespoke silk evening gown restoration');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<"1:1" | "3:4" | "4:3" | "9:16" | "16:9">("16:9");

  const generate = async () => {
    setIsLoading(true);
    try {
      const url = await GeminiService.generateImage(prompt, aspectRatio);
      setImageUrl(url);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-grove-primary text-white rounded-[4rem] overflow-hidden shadow-2xl relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      <div className="p-8 md:p-20 grid lg:grid-cols-2 gap-20 items-center relative z-10">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.6em] text-grove-accent mb-8 block">Neural Restoration Laboratory</span>
          <h2 className="text-5xl md:text-7xl font-serif mb-10 leading-[0.9] tracking-tighter text-white">
            Visualize Your <br />Garment's Future.
          </h2>
          <p className="text-white/80 text-sm mb-12 leading-loose uppercase tracking-widest font-bold">
            Our proprietary simulation engine allows you to preview the molecular restoration of delicate heritage fibers. Simply describe your garment to see the vision.
          </p>
          
          <div className="space-y-8">
            <div className="flex flex-wrap gap-3">
              {(["1:1", "3:4", "4:3", "9:16", "16:9"] as const).map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-6 py-2 rounded-full text-[10px] font-black transition-all border transform hover:scale-105 active:scale-95 ${
                    aspectRatio === ratio
                      ? "bg-grove-accent border-grove-accent text-white shadow-lg shadow-grove-accent/30"
                      : "border-white/20 text-white/50 hover:border-white/60 hover:text-white"
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>

            <div className="relative group">
              <input 
                type="text" 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-3xl px-8 py-6 text-[11px] font-black outline-none focus:border-grove-accent focus:bg-white/20 transition-all uppercase tracking-[0.2em] text-white placeholder:text-white/30 focus:shadow-xl focus:shadow-grove-accent/10"
                placeholder="GARMENT DESCRIPTION..."
              />
              <div className="absolute inset-0 rounded-3xl bg-grove-accent/20 opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity"></div>
            </div>
            <button 
              onClick={generate}
              disabled={isLoading}
              className="w-full bg-white text-grove-primary py-6 rounded-3xl font-black uppercase tracking-[0.4em] text-[10px] hover:bg-grove-accent hover:text-white transition-all disabled:opacity-50 flex items-center justify-center gap-4 shadow-xl hover:shadow-2xl hover:-translate-y-1 active:translate-y-0"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Calculating Molecular Recovery...
                </>
              ) : 'Initialize Simulation'}
            </button>
          </div>
        </div>

        <div className="relative aspect-[4/3] bg-black/40 rounded-[3rem] overflow-hidden border border-white/10 group shadow-2xl transition-all hover:shadow-grove-accent/20">
          {imageUrl ? (
            <img src={imageUrl} alt="Simulation" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-2000" />
          ) : (
            <>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-10 p-16 text-center">
                <div className="w-20 h-20 border border-white/10 rounded-full flex items-center justify-center animate-[spin_15s_linear_infinite]">
                    <div className="w-2 h-2 bg-grove-accent rounded-full"></div>
                </div>
                <p className="text-[10px] text-white/30 uppercase tracking-[0.6em] font-black leading-relaxed">
                    Awaiting Description <br /> Engine Status: Ready
                </p>
                </div>
                
                {/* Scanning Beam Animation */}
                <div className="absolute left-0 right-0 h-[2px] bg-grove-accent shadow-[0_0_20px_2px_rgba(197,160,89,0.5)] animate-scan"></div>
                
                {/* Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent)] pointer-events-none"></div>
            </>
          )}
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="px-5 py-2 bg-black/50 backdrop-blur-md rounded-full text-[9px] text-white font-black uppercase tracking-widest border border-white/10">
              Lab Output: 1080p Neural Reconstruction
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageVisualizer;
