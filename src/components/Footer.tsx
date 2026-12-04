import React from 'react';
import { Phone, MessageCircle, Instagram } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface FooterProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#8C0D3D] text-white pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <AldeiaLogoEmblem size={56} />
              <div>
                <p className="font-display font-bold text-xl text-white leading-tight">
                  Aninha Pet House
                </p>
                <p className="text-xs font-medium text-[#FFD1E2] tracking-wide">
                  Cuidado, Carinho e Amor
                </p>
              </div>
            </div>
            <p className="text-sm text-white/85 leading-relaxed max-w-[38ch]">
              Um lugar feito com amor para cuidar de quem você ama, com segurança e bem-estar todos
              os dias.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-[#FFD1E2] tracking-wide">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <a href="#inicio" className="hover:text-[#FFD1E2] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#conheca" className="hover:text-[#FFD1E2] transition-colors">
                  Conheça a Aninha Pet House
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#FFD1E2] transition-colors">
                  Nossos Serviços
                </a>
              </li>
              <li>
                <a href="#espaco" className="hover:text-[#FFD1E2] transition-colors">
                  Nosso Espaço
                </a>
              </li>
              <li>
                <a href="#momentos" className="hover:text-[#FFD1E2] transition-colors">
                  Momentos Especiais
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#FFD1E2] transition-colors">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-semibold text-sm text-[#FFD1E2] tracking-wide">
              Contato & Redes
            </h3>
            <div className="space-y-3 text-sm text-white/90">
              <a
                href="tel:+554196936464"
                className="flex items-center gap-3 hover:text-[#FFD1E2] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F9A8C6] shrink-0" />
                <span className="tabular-nums font-medium">(41) 9693-6464</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="flex items-center gap-3 hover:text-[#FFD1E2] transition-colors cursor-pointer text-left"
              >
                <MessageCircle className="w-4 h-4 text-[#FFD1E2] shrink-0" />
                <span>WhatsApp · Atendimento Personalizado</span>
              </button>

              <div className="flex items-center gap-3 text-white/85">
                <Instagram className="w-4 h-4 text-[#F9A8C6] shrink-0" />
                <span>Instagram · @aninhapethouse</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p>© {currentYear} Aninha Pet House. Todos os direitos reservados.</p>
          <p>Cuidado, carinho e bem-estar animal.</p>
        </div>
      </div>
    </footer>
  );
};
