import { MessageCircle, Phone, MapPin, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <footer className="bg-surface border-t border-white/8">
      {/* Main footer content */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 - Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-accent/15 rounded-lg flex items-center justify-center border border-accent/30">
                <span className="text-accent font-bold text-2xl">鉄</span>
              </div>
              <div className="flex flex-col">
                <span className="text-text font-semibold text-xl leading-tight">
                  {siteContent.footer.companyName}
                </span>
                <span className="text-text-muted text-sm leading-tight">
                  {siteContent.footer.tagline}
                </span>
              </div>
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-md mb-6">
              {siteContent.footer.description}
            </p>

            {/* WhatsApp CTA */}
            <a
              href={siteContent.footer.contactInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 shadow-button"
            >
              <MessageCircle size={18} />
              <span>WhatsAppで相談</span>
            </a>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-text font-semibold text-lg mb-4">クイックリンク</h3>
            <ul className="space-y-3">
              {siteContent.footer.quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-text-muted hover:text-accent transition-colors text-sm"
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Contact Info */}
          <div>
            <h3 className="text-text font-semibold text-lg mb-4">お問い合わせ</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-text-muted text-sm">
                <Phone size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                <a href={`tel:${siteContent.footer.contactInfo.phone}`} className="hover:text-accent transition-colors">
                  {siteContent.footer.contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 text-text-muted text-sm">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                <span>{siteContent.footer.contactInfo.address}</span>
              </li>
              <li className="flex items-start gap-2 text-text-muted text-sm">
                <Clock size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                <span>{siteContent.footer.contactInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-text-muted text-sm">
              {siteContent.footer.copyright}
            </p>

            {/* Legal links */}
            <div className="flex items-center gap-6">
              {siteContent.footer.legal.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-text-muted hover:text-accent transition-colors text-sm"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
