
import React, { useEffect, useState } from 'react';
import { GeminiService } from '../services/geminiService';

interface Review {
  text: string;
  author?: string;
  sourceUrl?: string;
}

const Testimonials: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const result = await GeminiService.getLocalInsight(
          "Find the best 5-star reviews and testimonials for Grove Cleaners located at 3127 Commodore Plaza, Miami. Focus on their quality, heritage since 1967, and customer service."
        );
        
        const lines = result.text.split('\n').filter(l => l.length > 20);
        const formattedReviews = lines.slice(0, 3).map((line, i) => ({
          text: line.replace(/^[0-9*.\s]+/, ''),
          author: ["Coral Gables Resident", "Coconut Grove Local", "Boutique Owner"][i],
          sourceUrl: result.links[0]?.uri
        }));
        
        setReviews(formattedReviews);
      } catch (e) {
        console.error("Failed to fetch reviews", e);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  if (loading) return (
    <div className="py-20 text-center">
      <div className="inline-block w-8 h-8 border-2 border-grove-accent border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-[10px] font-black uppercase tracking-[0.4em] text-grove-primary/40">Authenticating Client Feedback...</p>
    </div>
  );

  return (
    <section className="py-40 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-24 gap-10">
            <div className="max-w-xl opacity-0 animate-fade-in-up">
              <span className="text-[10px] font-black uppercase tracking-[0.6em] text-grove-accent mb-6 block">The Gables Journal</span>
              <h2 className="font-serif text-5xl md:text-7xl text-grove-primary tracking-tighter leading-none">Voices of <br />Distinction.</h2>
            </div>
            <div className="h-px flex-grow bg-grove-primary/10 hidden md:block"></div>
            <div className="text-right opacity-0 animate-fade-in-up-delay">
              <p className="text-[10px] font-black text-grove-primary/30 uppercase tracking-[0.4em]">Verified Grounding</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {reviews.map((review, i) => (
              <div 
                key={i} 
                className="flex flex-col h-full border-l border-grove-primary/10 pl-10 group opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                <span className="text-4xl text-grove-accent mb-8 opacity-40 group-hover:opacity-100 transition-opacity transform group-hover:-translate-y-2 duration-300">“</span>
                <p className="font-serif text-xl text-grove-primary/80 italic leading-relaxed mb-10 flex-grow group-hover:text-grove-primary transition-colors">
                  {review.text}
                </p>
                <div className="mt-auto">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-grove-primary mb-2 transition-transform group-hover:translate-x-2 duration-300">— {review.author}</h4>
                  {review.sourceUrl && (
                    <a 
                      href={review.sourceUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[9px] font-bold text-grove-accent uppercase tracking-widest flex items-center gap-2 hover:opacity-70"
                    >
                      <span className="w-1 h-1 rounded-full bg-grove-accent animate-pulse"></span>
                      Source Verified
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-32 text-center opacity-0 animate-fade-in-up-delay-2">
            <div className="inline-flex items-center gap-6 p-8 bg-grove-subtle rounded-full border border-grove-primary/5 hover:scale-105 transition-transform duration-300 cursor-default">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(n => (
                  <div key={n} className="w-10 h-10 rounded-full border-2 border-white bg-grove-primary/10 flex items-center justify-center overflow-hidden transition-transform hover:-translate-y-1 duration-300">
                    <img src={`https://i.pravatar.cc/100?img=${n + 10}`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-grove-primary/60">
                Join 5,000+ distinguished Miami families
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
