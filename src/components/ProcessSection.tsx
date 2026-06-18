import { siteContent } from '../lib/siteContent';
import { useEffect, useRef } from 'react';

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const steps = entry.target.querySelectorAll('[data-reveal]');
            steps.forEach((step, index) => {
              setTimeout(() => {
                step.classList.add('reveal-visible');
              }, index * 120);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="py-20 md:py-28 bg-primary">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-12 md:mb-16 text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-3">
            {siteContent.process.overline}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-text tracking-tight">
            {siteContent.process.heading}
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {siteContent.process.steps.map((step, index) => (
            <div
              key={index}
              data-reveal
              className="reveal-item relative group"
            >
              {/* Connector line (desktop only, except for last two items) */}
              {index < siteContent.process.steps.length - 2 && (
                <div className="hidden md:block absolute top-16 left-12 w-px h-full bg-gradient-to-b from-accent/30 to-transparent" />
              )}
              
              <div className="flex gap-6">
                {/* Number badge */}
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-accent/15 border-2 border-accent/30 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-accent/25 group-hover:border-accent/50 transition-all duration-300">
                    <span className="text-accent font-bold text-lg">{step.number}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-2">
                  <h3 className="text-xl md:text-2xl font-serif font-semibold text-text mb-3">
                    {step.heading}
                  </h3>
                  <p className="text-base text-text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA below steps */}
        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-surface hover:bg-surface/80 text-text border border-white/8 hover:border-accent/30 px-8 py-4 rounded-full text-base font-medium transition-all duration-300"
          >
            お問い合わせはこちら
          </a>
        </div>
      </div>
    </section>
  );
}
