import { useRef } from 'react';
import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/config/clinic';
import { gsap, useGSAP } from '@/src/lib/gsap';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { SmartClinicVideo } from '@/src/components/ui/SmartClinicVideo';

const VERIFIED_FACTS = [
  {
    figure: '9 anos',
    label: 'de atuação contínua',
    detail: 'Experiência divulgada publicamente pela clínica em Formiga–MG.',
  },
  {
    figure: '1 : 1',
    label: 'sessões individuais',
    detail: 'Atendimento focado nas necessidades específicas de cada paciente.',
  },
  {
    figure: '8',
    label: 'atendimentos e cuidados',
    detail:
      'Pilates Clínico, Fisioterapia, Laserterapia, Liberação Miofascial, Drenagem, Depilação a Laser, RPG e Escoliose.',
  },
] as const;

const TESTIMONIAL_VIDEOS = [
  {
    id: 'eduarda-pilates',
    name: 'Eduarda',
    service: 'Pilates Clínico · 3 meses',
    summary:
      'Relato sobre evolução na mobilidade, no equilíbrio, na força e na confiança ao caminhar após iniciar Pilates na Fisio Life.',
    src: CLINIC_CONFIG.videos.testimonialCerebralPalsy,
    badge: 'Pilates Clínico',
  },
  {
    id: 'eduarda-joelho',
    name: 'Eduarda',
    service: 'Fisioterapia · Joelho e ligamento',
    summary:
      'Depoimento após queda com deslocamento de patela e distensão ligamentar, recuperando movimentos antes do prazo previsto.',
    src: CLINIC_CONFIG.videos.testimonialKneeLigament,
    badge: 'Fisioterapia',
  },
  {
    id: 'rosangela-pilates',
    name: 'Rosângela',
    service: 'Pilates · 2 anos na clínica',
    summary:
      'Aluna há dois anos contando como os exercícios ajudaram no alívio do esporão, na disposição diária e na mobilidade sem dores.',
    src: CLINIC_CONFIG.videos.testimonialHeelSpur,
    badge: 'Pilates · 2 anos',
  },
] as const;

interface TrustSectionProps {
  addressFull?: string;
  instagramHandle?: string;
  instagramUrl?: string;
}

export function TrustSection({
  addressFull = CLINIC_CONFIG.address.full,
  instagramHandle = CLINIC_CONFIG.contact.instagramHandle,
  instagramUrl = CLINIC_CONFIG.contact.instagramUrl,
}: TrustSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const items = gsap.utils.toArray<HTMLElement>('[data-trust-reveal]');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 22, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.46,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 96%',
              toggleActions: 'play none none none',
              fastScrollEnd: true,
            },
          },
        );
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="relatos"
      ref={sectionRef}
      className="py-16 sm:py-24 border-y border-border-subtle bg-canvas"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-14">
        {/* Cabeçalho dos Relatos Reais */}
        <div
          data-trust-reveal
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7 space-y-3">
            <p className="text-sm font-medium text-turquoise">
              Relatos Reais &amp; Confiança
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
              Histórias reais de quem vive o movimento na Fisio Life.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-muted">
            Os vídeos iniciam automaticamente ao entrar na tela. Clique em qualquer
            relato para ativar o áudio — e clique novamente para mutar quando quiser.
          </p>
        </div>

        {/* 3 Vídeos Reais de Relatos em Grade 3 Colunas */}
        <div
          data-trust-reveal
          className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-8"
        >
          {TESTIMONIAL_VIDEOS.map((item) => (
            <article key={item.id} className="flex flex-col gap-4">
              <SmartClinicVideo
                src={item.src}
                label={`Depoimento de ${item.name} — ${item.service}`}
                badgeText={item.badge}
                className="aspect-[9/16] w-full max-w-[340px] mx-auto border border-border-subtle shadow-md"
              />

              <div className="max-w-[340px] mx-auto w-full space-y-1.5 pt-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    {item.name}
                  </h3>
                  <span className="text-xs font-medium text-turquoise">
                    {item.service}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Grade de Fatos Verificáveis + Canais Oficiais */}
        <div
          data-trust-reveal
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 pt-4 border-t border-border-subtle"
        >
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 border border-border-subtle rounded-fl-lg bg-surface-elevated divide-y sm:divide-y-0 sm:divide-x divide-border-subtle">
            {VERIFIED_FACTS.map((fact) => (
              <div key={fact.label} className="p-6 space-y-2">
                <p className="font-display text-4xl font-semibold text-turquoise tabular-nums">
                  {fact.figure}
                </p>
                <h3 className="text-sm font-semibold text-ink">{fact.label}</h3>
                <p className="text-xs leading-relaxed text-muted">{fact.detail}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 rounded-fl-lg border border-border-subtle bg-surface-elevated p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-ink">Canais oficiais verificados</p>

              <div className="flex items-start gap-2.5 text-xs text-muted leading-relaxed">
                <MapPin className="h-4 w-4 text-turquoise shrink-0 mt-0.5" aria-hidden="true" />
                <span>{addressFull}</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-muted">
                <Instagram className="h-4 w-4 text-rose shrink-0" aria-hidden="true" />
                <span>{instagramHandle}</span>
              </div>
            </div>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-between border-t border-border-subtle pt-3 text-xs font-semibold text-turquoise hover:text-deep transition-colors focus-visible:outline-2 focus-visible:outline-turquoise"
            >
              <span>Ver mais relatos no Instagram</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
