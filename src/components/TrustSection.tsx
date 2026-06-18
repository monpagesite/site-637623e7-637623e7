import { Shield, FileCheck, Lock, Users } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef } from 'react';

const iconMap = {
  Shield,
  FileCheck,
  Lock,
  Users,
};

export default function TrustSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('[data-reveal]');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('reveal-visible');
              }, index * 80);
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
    <section id="trust" ref={sectionRef} className="py-20 md:py-28 bg-surface relative">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(92, 127, 94, 0.3) 1px, transparent 0)`,
          backgroundSize: '48px 48px'
        }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section header */}
        <div className="mb-12 md:mb-16 text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-3">
            {siteContent.trust.overline}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-text tracking-tight">
            {siteContent.trust.heading}
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {siteContent.trust.items.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                data-reveal
                className="reveal-item bg-primary border border-white/8 rounded-xl p-8 hover:border-accent/30 transition-all duration-300"
              >
                {/* Icon and heading */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-accent/15 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={24} className="text-accent" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-serif font-semibold text-text pt-2">
                    {item.heading}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-base text-text-muted leading-relaxed pl-16">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
