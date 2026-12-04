import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface NavbarProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const NAV_LINKS = [
  { label: 'Sobre Nós', href: '#conheca' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Nosso Espaço', href: '#espaco' },
  { label: 'Momentos', href: '#momentos' },
  { label: 'Contato', href: '#contato' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenWhatsApp }) => {
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = Math.max(window.innerHeight * 0.72, 420);
      const shouldShow = window.scrollY > threshold;
      setVisible(shouldShow);
      if (!shouldShow) {
        setMobileOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <div className="bg-[#DF1B63]/95 backdrop-blur-md border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#inicio"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD1E2] rounded-lg py-1"
            tabIndex={visible ? 0 : -1}
          >
            <AldeiaLogoEmblem size={40} />
            <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-white whitespace-nowrap shrink-0">
              Aninha Pet House
            </span>
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/95"
            aria-label="Navegação principal"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={visible ? 0 : -1}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#FFD1E2] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-white hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD1E2] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenWhatsApp()}
              tabIndex={visible ? 0 : -1}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#DF1B63] bg-white hover:bg-[#FFF0F5] rounded-full shadow-sm transition-all duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD1E2]"
            >
              Agendar Agora
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              tabIndex={visible ? 0 : -1}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-white hover:bg-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD1E2]"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileOpen && visible && (
          <div className="lg:hidden bg-[#C21354] border-t border-white/15 px-4 py-4">
            <nav className="flex flex-col gap-1" aria-label="Menu móvel">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-base font-medium text-white/95 hover:text-[#FFD1E2] hover:bg-white/10 rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenWhatsApp();
                }}
                className="mt-2 w-full py-3.5 px-5 text-base font-semibold text-[#DF1B63] bg-white hover:bg-[#FFF0F5] rounded-full transition-colors cursor-pointer"
              >
                Agendar pelo WhatsApp
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
