import { useRef } from 'react';
import { ArrowUpRight, Calendar, MessageCircle } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppLink } from '@/src/config/clinic';
import { gsap, useGSAP } from '@/src/lib/gsap';
import { trackConversionEvent } from '@/src/lib/analytics';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { cn } from '@/src/lib/cn';
import { buttonClasses } from '@/src/components/ui/Button';
import { Butterfly } from '@/src/components/motion/Butterfly';

interface FinalCtaProps {
  cityState?: string;
  addressFull?: string;
  whatsappHref?: string;
}

export function FinalCta({
  cityState = CLINIC_CONFIG.cityState,
  addressFull = CLINIC_CONFIG.address.full,
  whatsappHref = buildWhatsAppLink(CLINIC_CONFIG.contact.directTalkMessage),
}: FinalCtaProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const root = sectionRef.current;
      if (!root) return;

      gsap.fromTo(
        '[data-final-cta-reveal]',
        { y: 40, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.82,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 86%',
            end: 'bottom 8%',
            toggleActions: 'play reverse play reverse',
            fastScrollEnd: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      aria-labelledby="final-cta-heading"
      ref={sectionRef}
      className="relative overflow-hidden bg-deep py-20 sm:py-28 lg:py-32 text-deep-ink"
    >
      {/* Fundo atmosférico em azul-profundo e luz turquesa/rosa suave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src={CLINIC_CONFIG.assets.finalCtaBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/92 via-deep/78 to-deep/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-transparent to-deep/65" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7 space-y-5">
            <div
              data-final-cta-reveal
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-turquoise-soft"
            >
              <span className="font-medium">Fisio Life</span>
              <span aria-hidden="true">·</span>
              <span>{CLINIC_CONFIG.experienceYearsLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{cityState}</span>
            </div>

            <h2
              id="final-cta-heading"
              data-final-cta-reveal
              className="font-display text-[clamp(2.25rem,4.4vw,3.95rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-white max-w-[17ch]"
            >
              Dê o próximo passo para se movimentar com mais leveza e segurança.
            </h2>

            <p
              data-final-cta-reveal
              className="max-w-[56ch] text-base sm:text-[17px] leading-[1.68] text-deep-muted"
            >
              Converse diretamente com a equipe da Fisio Life ou preencha seu
              agendamento personalizado para Pilates Clínico, Fisioterapia,
              Laserterapia, Liberação Miofascial, Drenagem, Depilação a Laser, RPG e
              Escoliose.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-6">
            <div data-final-cta-reveal className="self-end lg:self-end">
              <Butterfly
                size={68}
                flapSpeed={0.56}
                direction="left"
                variant="light"
                intensity="expressive"
                paused={reducedMotion}
              />
            </div>

            <div
              data-final-cta-reveal
              className="w-full flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center gap-3.5"
            >
              <a
                href="#agendamento"
                onClick={() =>
                  trackConversionEvent('cta_click', {
                    cta_id: 'final_cta_booking',
                    section: 'final_cta',
                  })
                }
                className={cn(buttonClasses({ variant: 'deep', size: 'lg' }), 'flex-1')}
              >
                <Calendar className="h-4 w-4 text-turquoise" aria-hidden="true" />
                <span>Agendar atendimento</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('whatsapp_handoff', {
                    cta_id: 'final_cta_direct_whatsapp',
                    section: 'final_cta',
                  })
                }
                className="inline-flex max-w-full min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-[#0D3B4F]/85 px-4 sm:px-6 py-3 text-sm sm:text-[15px] font-medium text-white text-center whitespace-normal sm:whitespace-nowrap shrink-0 hover:bg-white/15 hover:border-white/55 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4 text-turquoise-soft" aria-hidden="true" />
                <span>Falar direto no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 text-rose-soft" aria-hidden="true" />
              </a>
            </div>

            <p
              data-final-cta-reveal
              className="text-xs text-deep-muted lg:text-right w-full"
            >
              {addressFull} · Atendimento presencial individualizado
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
