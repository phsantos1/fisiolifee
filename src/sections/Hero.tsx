import { useRef } from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppLink } from '@/src/config/clinic';
import { gsap, useGSAP } from '@/src/lib/gsap';
import { trackConversionEvent } from '@/src/lib/analytics';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { cn } from '@/src/lib/cn';
import { buttonClasses } from '@/src/components/ui/Button';
import { SmartClinicVideo } from '@/src/components/ui/SmartClinicVideo';
import { ButterflyField } from '@/src/components/motion/ButterflyField';

const HERO_PILLARS = [
  {
    index: '01',
    title: 'O que fazemos',
    detail:
      'Pilates Clínico, Fisioterapia, Laserterapia, Liberação Miofascial, Drenagem, Depilação a Laser, RPG e Escoliose.',
    href: '#o-que-fazemos',
  },
  {
    index: '02',
    title: 'Fotos e espaço',
    detail: 'Veja clientes em prática, os aparelhos Reformer, Cadillac e Chair e a parede turquesa.',
    href: '#fotos',
  },
  {
    index: '03',
    title: 'Relatos reais',
    detail: 'Assista aos depoimentos em vídeo de clientes em recuperação e prática na clínica.',
    href: '#relatos',
  },
  {
    index: '04',
    title: 'Agendamento fácil',
    detail: 'Monte seu horário personalizado ou fale diretamente com a equipe pelo WhatsApp.',
    href: '#agendamento',
  },
] as const;

interface HeroProps {
  eyebrow?: string;
  headline?: string;
  highlight?: string;
  subtitle?: string;
  primaryCtaLabel?: string;
  cityState?: string;
  addressFull?: string;
  instagramHandle?: string;
  whatsappHref?: string;
}

export function Hero({
  eyebrow,
  headline = 'Movimento que transforma.',
  highlight = 'Cuidado que acompanha você.',
  subtitle = 'Seja bem-vindo à Fisio Life em Formiga–MG. Há nove anos unimos sessões individuais de Pilates Clínico, Fisioterapia, Laserterapia, Liberação Miofascial, Drenagem, Depilação a Laser, RPG e tratamento para escoliose.',
  primaryCtaLabel = 'Agendar horário personalizado',
  cityState = CLINIC_CONFIG.cityState,
  addressFull = CLINIC_CONFIG.address.full,
  instagramHandle = CLINIC_CONFIG.contact.instagramHandle,
  whatsappHref = buildWhatsAppLink(CLINIC_CONFIG.contact.directTalkMessage),
}: HeroProps) {
  const scopeRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.fromTo(
        '[data-hero-backdrop]',
        { scale: 1.12, opacity: 0 },
        { scale: 1, opacity: 0.9, duration: 1.25, ease: 'power3.out' },
        0,
      )
        .from(
          '[data-hero-stagger]',
          {
            y: 44,
            opacity: 0,
            scale: 0.97,
            duration: 0.88,
            stagger: 0.09,
            clearProps: 'transform,opacity',
          },
          0.08,
        )
        .from(
          '[data-hero-frame]',
          {
            clipPath: 'inset(10% 0% 10% 0% round 1.25rem)',
            scale: 1.06,
            y: 28,
            duration: 1.05,
            clearProps: 'transform,clipPath',
          },
          0.16,
        )
        .from(
          '[data-hero-pillar]',
          {
            y: 26,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          0.42,
        );
    },
    { scope: scopeRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="inicio"
      ref={scopeRef}
      className="relative overflow-hidden bg-deep text-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-12 lg:pb-20"
    >
      {/* Fundo cinematográfico de estúdio em luz natural + scrim graduado para leitura nítida */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          data-hero-backdrop
          src={CLINIC_CONFIG.assets.heroAtmosphere}
          alt=""
          referrerPolicy="no-referrer"
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#072634]/95 via-[#092E3E]/82 to-[#092E3E]/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#072634]/95 via-transparent to-[#072634]/55" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Coluna Esquerda: Proposta clara + 2 CTAs + Endereço */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between py-2 lg:py-4">
            <div className="space-y-6 sm:space-y-7">
              <div
                data-hero-stagger
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-turquoise-soft"
              >
                {eyebrow ? (
                  <span>{eyebrow}</span>
                ) : (
                  <>
                    <span className="text-white font-semibold">Fisio Life</span>
                    <span aria-hidden="true">·</span>
                    <span>Pilates Clínico &amp; Fisioterapia</span>
                    <span aria-hidden="true">·</span>
                    <span>{cityState}</span>
                  </>
                )}
              </div>

              <h1
                data-hero-stagger
                className="font-display text-[clamp(2.65rem,5.2vw,4.55rem)] font-semibold leading-[1.01] tracking-[-0.025em] text-white max-w-[16ch]"
              >
                {headline}{' '}
                <span className="italic font-medium text-rose-soft">
                  {highlight}
                </span>
              </h1>

              <p
                data-hero-stagger
                className="max-w-[54ch] text-base sm:text-[17px] leading-[1.68] text-deep-muted"
              >
                {subtitle}
              </p>

              <div
                data-hero-stagger
                className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1"
              >
                <a
                  href="#agendamento"
                  onClick={() =>
                    trackConversionEvent('cta_click', {
                      cta_id: 'hero_schedule',
                      section: 'hero',
                    })
                  }
                  className={buttonClasses({ variant: 'deep', size: 'lg' })}
                >
                  <Calendar className="h-4 w-4 text-turquoise" aria-hidden="true" />
                  <span>{primaryCtaLabel}</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('whatsapp_handoff', {
                      cta_id: 'hero_direct_whatsapp',
                      section: 'hero',
                    })
                  }
                  className="inline-flex max-w-full min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 sm:px-6 py-3 text-sm sm:text-[15px] font-medium text-white text-center whitespace-normal sm:whitespace-nowrap shrink-0 hover:bg-white/20 hover:border-white/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-4 w-4 text-turquoise-soft" aria-hidden="true" />
                  <span>Falar direto no WhatsApp</span>
                </a>
              </div>
            </div>

            <div
              data-hero-stagger
              className="mt-10 pt-5 border-t border-white/18 flex flex-wrap items-center justify-between gap-4 text-xs text-deep-muted"
            >
              <span>{addressFull}</span>
              <span className="font-mono tabular-nums text-white/85">
                {instagramHandle}
              </span>
            </div>
          </div>

          {/* Coluna Direita: Vídeo real de boas-vindas e tour pela clínica + Borboletas 3D */}
          <div className="lg:col-span-5 min-w-0 relative flex flex-col items-center lg:items-end">
            <ButterflyField preset="hero" variant="light" />

            <div
              data-hero-frame
              className="w-full max-w-[330px] sm:max-w-[350px] space-y-2.5"
            >
              <SmartClinicVideo
                src={CLINIC_CONFIG.videos.welcomeTour}
                label="Vídeo de boas-vindas apresentando a recepção, a sala de Pilates e a sala de Fisioterapia da Fisio Life"
                badgeText="Boas-vindas · Conheça a clínica"
                autoPlayImmediately
                className="aspect-[9/16] w-full border border-white/25 shadow-2xl"
              />
              <p className="text-center lg:text-right text-xs text-deep-muted">
                Tour real pela Fisio Life · Clique no vídeo para ouvir ou silenciar.
              </p>
            </div>
          </div>
        </div>

        {/* Faixa Navegável na Base do Hero */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/18 rounded-fl-lg bg-[#072634]/90 overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {HERO_PILLARS.map((pillar) => (
            <a
              key={pillar.index}
              href={pillar.href}
              data-hero-pillar
              className={cn(
                'p-5 sm:p-6 flex flex-col justify-between gap-2.5 transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white',
              )}
            >
              <span className="font-mono text-xs tabular-nums text-rose-soft font-medium">
                {pillar.index}
              </span>
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-white">{pillar.title}</h2>
                <p className="text-xs leading-relaxed text-deep-muted">{pillar.detail}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
