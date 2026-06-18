import { MessageCircle, Phone, MapPin, Clock, FileText } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef } from 'react';

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('[data-reveal]');
            items.forEach((item, index) => {
              setTimeout(() => {
                item.classList.add('reveal-visible');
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
    <section id="contact" ref={sectionRef} className="py-20 md:py-28 bg-surface relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-accent/5 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left column - Contact info */}
          <div>
            {/* Section header */}
            <div className="mb-8">
              <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-3">
                {siteContent.contact.overline}
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-text tracking-tight mb-4">
                {siteContent.contact.heading}
              </h2>
              <p className="text-base text-text-muted leading-relaxed">
                {siteContent.contact.description}
              </p>
            </div>

            {/* CTA Buttons */}
            <div data-reveal className="reveal-item flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href={siteContent.contact.cta.primary.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-full text-base font-medium transition-all duration-300 shadow-button hover:shadow-button-hover"
              >
                <MessageCircle size={20} />
                <span>{siteContent.contact.cta.primary.text}</span>
              </a>
              <a
                href={siteContent.contact.cta.secondary.link}
                className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary/80 text-text border border-white/8 hover:border-accent/30 px-8 py-4 rounded-full text-base font-medium transition-all duration-300"
              >
                <Phone size={20} />
                <span>{siteContent.contact.cta.secondary.text}</span>
              </a>
            </div>

            {/* Contact details */}
            <div className="space-y-5">
              <div data-reveal className="reveal-item flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">所在地</p>
                  <p className="text-base text-text">{siteContent.contact.info.address}</p>
                </div>
              </div>

              <div data-reveal className="reveal-item flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">営業時間</p>
                  <p className="text-base text-text">{siteContent.contact.info.hours}</p>
                </div>
              </div>

              <div data-reveal className="reveal-item flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">許可証番号</p>
                  <p className="text-base text-text">{siteContent.contact.info.license}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Map placeholder / Image */}
          <div data-reveal className="reveal-item">
            <div className="relative h-full min-h-[400px] bg-primary rounded-2xl overflow-hidden border border-white/8">
              {/* Decorative map placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80"
                  alt="店舗外観"
                  className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
              </div>
              
              {/* Location marker overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-accent/20 backdrop-blur-sm border-2 border-accent rounded-full flex items-center justify-center">
                  <MapPin size={32} className="text-accent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
