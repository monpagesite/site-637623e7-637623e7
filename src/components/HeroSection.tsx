import { MessageCircle, Shield } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef } from 'react';

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = contentRef.current?.querySelectorAll('[data-reveal]');
    if (!elements) return;

    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('reveal-visible');
      }, index * 100);
    });
  }, []);

  return (
    <section className="relative min-h-[85vh] flex items-center bg-primary overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/8 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left column - Content */}
          <div ref={contentRef} className="lg:col-span-3 space-y-8">
            {/* Badge */}
            <div data-reveal className="reveal-item inline-block">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-medium">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1
              data-reveal
              className="reveal-item text-5xl md:text-6xl lg:text-7xl font-serif font-semibold text-text leading-tight tracking-tight"
              dangerouslySetInnerHTML={{ __html: siteContent.hero.headline }}
            />

            {/* Subtext */}
            <p
              data-reveal
              className="reveal-item text-lg md:text-xl text-text-muted max-w-xl leading-relaxed"
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTA Button */}
            <div data-reveal className="reveal-item flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href={siteContent.hero.cta.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-full text-base font-medium transition-all duration-300 shadow-button hover:shadow-button-hover hover:scale-[1.02]"
              >
                <MessageCircle size={20} />
                <span>{siteContent.hero.cta.text}</span>
              </a>
            </div>

            {/* Trust indicator */}
            <div data-reveal className="reveal-item flex items-center gap-3 text-sm text-text-muted pt-4">
              <Shield size={16} className="text-accent flex-shrink-0" />
              <span>{siteContent.hero.trustIndicator}</span>
            </div>
          </div>

          {/* Right column - Decorative element */}
          <div className="lg:col-span-2 hidden lg:flex items-center justify-center">
            <div className="relative w-full h-96">
              {/* Abstract geometric pattern */}
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full opacity-20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#5C7F5E" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#5C7F5E" stopOpacity="0" />
                  </linearGradient>
                </defs>
                
                {/* Geometric shapes */}
                <circle cx="200" cy="200" r="150" fill="none" stroke="url(#heroGradient)" strokeWidth="1" />
                <circle cx="200" cy="200" r="120" fill="none" stroke="url(#heroGradient)" strokeWidth="1" />
                <circle cx="200" cy="200" r="90" fill="none" stroke="url(#heroGradient)" strokeWidth="1" />
                
                <line x1="50" y1="200" x2="350" y2="200" stroke="#5C7F5E" strokeWidth="0.5" strokeOpacity="0.3" />
                <line x1="200" y1="50" x2="200" y2="350" stroke="#5C7F5E" strokeWidth="0.5" strokeOpacity="0.3" />
                
                <line x1="100" y1="100" x2="300" y2="300" stroke="#5C7F5E" strokeWidth="0.5" strokeOpacity="0.2" />
                <line x1="100" y1="300" x2="300" y2="100" stroke="#5C7F5E" strokeWidth="0.5" strokeOpacity="0.2" />
                
                <circle cx="200" cy="200" r="8" fill="#5C7F5E" fillOpacity="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
