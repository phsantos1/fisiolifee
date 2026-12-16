import { useRef } from 'react';
import { MessageCircle } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppLink } from '@/src/config/clinic';
import { gsap, useGSAP } from '@/src/lib/gsap';
import { trackConversionEvent } from '@/src/lib/analytics';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { buttonClasses } from '@/src/components/ui/Button';
import { ClinicImage } from '@/src/components/ui/ClinicImage';

const TEAM_PRINCIPLES = [
  {
    title: 'Presença humana em cada sessão',
    description:
      'Atendimento conduzido por fisioterapeutas que acompanham de perto cada etapa da sua evolução, sem pressa nem atendimentos impessoais.',
  },
  {
    title: 'Escuta e adaptação contínua',
    description:
      'Os exercícios e condutas são ajustados ao que o seu corpo precisa em cada encontro, respeitando dias de maior sensibilidade ou ganho de ritmo.',
  },
  {
    title: 'Trabalho integrado em equipe',
    description:
      'Olhar alinhado entre Pilates Clínico, Fisioterapia, RPG e Liberação Miofascial para oferecer continuidade e confiança.',
  },
] as const;

interface TeamProps {
  teamPhotoSrc?: string;
  whatsappNumber?: string;
}

export function Team({
  teamPhotoSrc = CLINIC_CONFIG.assets.teamPhoto,
  whatsappNumber,
}: TeamProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const teamWhatsAppHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Olá! Gostaria de conversar com a equipe da Fisio Life sobre avaliação e horários.',
      )}`
    : buildWhatsAppLink(
        'Olá! Gostaria de conversar com a equipe da Fisio Life sobre avaliação e horários.',
      );

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '[data-team-reveal]',
        { y: 22, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.46,
          stagger: 0.04,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-team-grid]',
            start: 'top 96%',
            toggleActions: 'play none none none',
            fastScrollEnd: true,
          },
        },
      );

      gsap.fromTo(
        '[data-team-photo]',
        { y: 24, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.52,
          delay: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-team-grid]',
            start: 'top 96%',
            toggleActions: 'play none none none',
            fastScrollEnd: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="profissionais"
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-28 bg-surface/55 border-t border-border-subtle"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div
          data-team-grid
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          {/* Coluna Esquerda 6: Texto coletivo e humano (sem inventar nomes ou registros) */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <p data-team-reveal className="text-sm font-medium text-turquoise">
                As Profissionais
              </p>
              <h2
                data-team-reveal
                className="font-display text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
              >
                Quatro profissionais unidas pelo cuidado próximo e humano.
              </h2>
              <p
                data-team-reveal
                className="text-base leading-[1.7] text-muted max-w-[56ch]"
              >
                Por trás de cada atendimento na Fisio Life está uma equipe dedicada a
                devolver movimento, autonomia e qualidade de vida — recebendo cada
                paciente pelo nome, com acolhimento desde a primeira conversa.
              </p>
            </div>

            <div className="space-y-5 border-t border-border-subtle pt-6">
              {TEAM_PRINCIPLES.map((principle, idx) => (
                <div key={principle.title} data-team-reveal className="flex gap-4 items-start">
                  <span className="font-mono text-xs tabular-nums text-rose pt-1 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-ink">
                      {principle.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div data-team-reveal className="pt-2">
              <a
                href={teamWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('whatsapp_handoff', {
                    cta_id: 'team_whatsapp',
                    section: 'equipe',
                  })
                }
                className={buttonClasses({ variant: 'outline', size: 'md' })}
              >
                <MessageCircle className="h-4 w-4 text-turquoise" aria-hidden="true" />
                <span>Falar com a equipe pelo WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Coluna Direita 6: Fotografia original completa das quatro profissionais */}
          <div className="lg:col-span-6" data-team-photo>
            <figure className="space-y-3">
              <div className="rounded-fl-lg overflow-hidden border border-border-subtle bg-surface-elevated aspect-square max-w-[540px] lg:ml-auto">
                <ClinicImage
                  src={teamPhotoSrc}
                  alt="As quatro profissionais da Fisio Life reunidas na clínica"
                  className="h-full w-full"
                  imgClassName="object-cover object-center"
                  fallbackTitle="Equipe Fisio Life"
                />
              </div>
              <figcaption className="text-xs text-muted lg:text-right max-w-[540px] lg:ml-auto">
                Equipe Fisio Life — cuidado que devolve movimento, autonomia e qualidade de vida.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
