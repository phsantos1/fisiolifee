import { ArrowUpRight, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppLink } from '@/src/config/clinic';
import { trackConversionEvent } from '@/src/lib/analytics';
import { ButterflyField } from '@/src/components/motion/ButterflyField';

const FOOTER_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'O que fazemos', href: '#o-que-fazemos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Fotos', href: '#fotos' },
  { label: 'Relatos', href: '#relatos' },
  { label: 'Profissionais', href: '#profissionais' },
  { label: 'Agendar', href: '#agendamento' },
] as const;

export function Footer() {
  return (
    <footer className="bg-deep text-deep-ink pt-16 pb-10 border-t border-border-deep">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-12">
        {/* Localização e Mapa Verificável */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={CLINIC_CONFIG.assets.logo}
                  alt="Logotipo Fisio Life"
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 rounded-fl-md bg-white p-1.5 object-contain shrink-0"
                />
                <div>
                  <p className="font-display text-2xl font-semibold text-white">
                    {CLINIC_CONFIG.brandName}
                  </p>
                  <p className="text-xs text-deep-muted">{CLINIC_CONFIG.tagline}</p>
                </div>
                <ButterflyField preset="footer" variant="light" className="ml-auto" />
              </div>

              <p className="text-sm leading-relaxed text-deep-muted max-w-[44ch]">
                Movimento que transforma. Cuidado que acompanha você em sessões
                individuais no bairro Rosário, em Formiga–MG.
              </p>
            </div>

            <div className="space-y-3 border-t border-border-deep pt-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-rose-soft shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-white">{CLINIC_CONFIG.cityState}</p>
                  <p className="text-deep-muted">{CLINIC_CONFIG.address.full}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('whatsapp_handoff', {
                      cta_id: 'footer_whatsapp',
                      section: 'footer',
                    })
                  }
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white hover:text-turquoise-soft transition-colors focus-visible:outline-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-4 w-4 text-turquoise-soft" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.contact.whatsappDisplay}</span>
                </a>

                <a
                  href={CLINIC_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white hover:text-rose-soft transition-colors focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Instagram className="h-4 w-4 text-rose-soft" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.contact.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mapa Verificável do Endereço em Formiga-MG */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="rounded-fl-lg overflow-hidden border border-border-deep bg-deep-elevated h-[260px] sm:h-[300px]">
              <iframe
                title={`Mapa de localização da Fisio Life em ${CLINIC_CONFIG.address.full}`}
                src={CLINIC_CONFIG.address.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-deep-muted">
              <span>{CLINIC_CONFIG.address.full}</span>
              <a
                href={CLINIC_CONFIG.address.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-white hover:text-turquoise-soft transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Abrir rota no Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Navegação e Nota de Protótipo Demonstrativo */}
        <div className="border-t border-border-deep pt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Navegação do rodapé" className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-deep-muted hover:text-white transition-colors py-1 focus-visible:outline-2 focus-visible:outline-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-deep-muted max-w-[54ch] sm:text-right">
            {CLINIC_CONFIG.prototypeNotice.reviewNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
