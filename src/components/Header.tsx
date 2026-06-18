import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { text: '取扱商品', href: '#categories' },
    { text: '安心と信頼', href: '#trust' },
    { text: 'ご購入の流れ', href: '#process' },
    { text: 'お問い合わせ', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-primary/95 backdrop-blur-md border-b border-white/8 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center border border-accent/30 transition-colors group-hover:bg-accent/25">
              <span className="text-accent font-bold text-xl">鉄</span>
            </div>
            <div className="flex flex-col">
              <span className="text-text font-semibold text-lg leading-tight">鉄砲屋</span>
              <span className="text-text-muted text-xs leading-tight">狩猟・射撃専門店</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-text-muted hover:text-text transition-colors text-sm font-medium"
              >
                {link.text}
              </a>
            ))}
            <a
              href={siteContent.hero.cta.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 shadow-button"
            >
              <MessageCircle size={16} />
              <span>相談する</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-text p-2 hover:bg-white/5 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-white/8 py-4 bg-surface/95 backdrop-blur-md">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-text-muted hover:text-text transition-colors px-4 py-2 rounded-lg hover:bg-white/5"
                >
                  {link.text}
                </a>
              ))}
              <a
                href={siteContent.hero.cta.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white px-5 py-3 rounded-full font-medium transition-all duration-200 mx-4 mt-2"
              >
                <MessageCircle size={18} />
                <span>WhatsAppで相談</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
