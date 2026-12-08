import React from 'react';
import { Phone, MessageCircle, Instagram, MapPin } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface FooterProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#060505] text-[#F7F3EB] pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D4A04D]/20">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <AldeiaLogoEmblem size={56} />
              <div>
                <p className="font-display font-bold text-xl text-[#F3D28F] leading-tight">
                  DOGVIP
                </p>
                <p className="text-xs font-medium text-[#CFC6B8] tracking-wide">
                  Pet Shop &amp; Estética Animal
                </p>
              </div>
            </div>
            <p className="text-sm text-[#CFC6B8] leading-relaxed max-w-[38ch]">
              Cuidado, beleza e amor para o seu pet em Cambé, com atendimento especializado e
              carinho em cada detalhe.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-[#F3D28F] tracking-wide">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC6B8]">
              <li>
                <a href="#inicio" className="hover:text-[#F3D28F] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#conheca" className="hover:text-[#F3D28F] transition-colors">
                  Sobre a DOGVIP
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#F3D28F] transition-colors">
                  Nossos Serviços
                </a>
              </li>
              <li>
                <a href="#espaco" className="hover:text-[#F3D28F] transition-colors">
                  Nosso Espaço
                </a>
              </li>
              <li>
                <a href="#momentos" className="hover:text-[#F3D28F] transition-colors">
                  Momentos Especiais
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#F3D28F] transition-colors">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-semibold text-sm text-[#F3D28F] tracking-wide">
              Entre em Contato
            </h3>
            <div className="space-y-3 text-sm text-[#CFC6B8]">
              <a
                href="tel:+5543999369090"
                className="flex items-center gap-3 hover:text-[#F3D28F] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F3D28F] shrink-0" />
                <span className="tabular-nums font-medium">(43) 99936-9090</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="flex items-center gap-3 hover:text-[#F3D28F] transition-colors cursor-pointer text-left"
              >
                <MessageCircle className="w-4 h-4 text-[#D91262] shrink-0" />
                <span>WhatsApp · Atendimento Personalizado</span>
              </button>

              <div className="flex items-center gap-3 text-[#CFC6B8]">
                <Instagram className="w-4 h-4 text-[#F3D28F] shrink-0" />
                <span>Instagram · @dogvip</span>
              </div>

              <div className="flex items-start gap-3 text-[#CFC6B8]">
                <MapPin className="w-4 h-4 text-[#F3D28F] shrink-0 mt-0.5" />
                <span>Rua Chile, 331 - Jardim Vila Rica, Cambé - PR</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#CFC6B8]/70">
          <p>© {currentYear} DOGVIP. Todos os direitos reservados.</p>
          <p>Pet Shop &amp; Estética Animal · Cambé - PR</p>
        </div>
      </div>
    </footer>
  );
};
