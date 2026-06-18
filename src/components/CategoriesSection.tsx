import { Target, Package, Wrench, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef } from 'react';

const iconMap = {
  Target,
  Package,
  Wrench,
};

export default function CategoriesSection() {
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
              }, index * 100);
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
    <section id="categories" ref={sectionRef} className="py-20 md:py-28 bg-primary">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-12 md:mb-16">
          <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-3">
            {siteContent.categories.overline}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-text tracking-tight">
            {siteContent.categories.heading}
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {siteContent.categories.items.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                data-reveal
                className="reveal-item group bg-surface border border-white/8 rounded-xl p-8 hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300 cursor-pointer"
              >
                {/* Icon container */}
                <div className="w-12 h-12 bg-accent/15 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/25 transition-colors">
                  <Icon size={24} className="text-accent" />
                </div>

                {/* Heading */}
                <h3 className="text-xl md:text-2xl font-serif font-semibold text-text mb-4">
                  {item.heading}
                </h3>

                {/* Description */}
                <p className="text-base text-text-muted leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm text-accent font-medium hover:text-text transition-colors group/link"
                >
                  <span>{item.link}</span>
                  <ArrowRight
                    size={16}
                    className="group-hover/link:translate-x-1 transition-transform"
                  />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
