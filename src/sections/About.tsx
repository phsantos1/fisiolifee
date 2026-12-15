import { useRef } from 'react';
import { CLINIC_CONFIG } from '@/src/config/clinic';
import { gsap, useGSAP } from '@/src/lib/gsap';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { ClinicImage } from '@/src/components/ui/ClinicImage';

const CARE_VALUES = [
  {
    number: '01',
    title: 'Cuidado individualizado',
    text: 'Cada sessão acompanha de perto as necessidades, o histórico e o conforto de quem está em atendimento.',
  },
  {
    number: '02',
    title: 'Movimento e autonomia',
    text: 'O trabalho conjunto entre fisioterapia e Pilates fortalece a confiança para realizar atividades do cotidiano com leveza.',
  },
  {
    number: '03',
    title: 'Atenção profissional contínua',
    text: 'Nove anos de prática clínica em Formiga–MG construídos com escuta ativa, presença e constância.',
  },
] as const;

interface AboutProps {
  aboutTitle?: string;
  aboutLead?: string;
  aboutBody?: string;
  teamPhotoSrc?: string;
  cityState?: string;
}

export function About({
  aboutTitle = 'Nove anos cultivando movimento, escuta e qualidade de vida.',
  aboutLead = 'Na Fisio Life, cada atendimento nasce da atenção individualizada.',
  aboutBody = 'Em vez de protocolos apressados, a clínica combina fisioterapia clínica, RPG e Pilates em sessões acompanhadas de perto — respeitando o momento e os objetivos de cada pessoa.',
  teamPhotoSrc = CLINIC_CONFIG.assets.teamPhoto,
  cityState = CLINIC_CONFIG.cityState,
}: AboutProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      const root = sectionRef.current;
      if (!root) return;

      gsap.fromTo(
        '[data-about-reveal]',
        { y: 42, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.78,
          stagger: 0.08,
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

      gsap.fromTo(
        '[data-about-photo]',
        { clipPath: 'inset(12% 0% 12% 0% round 1.25rem)', scale: 1.06 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 1.25rem)',
          scale: 1,
          duration: 0.95,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '[data-about-photo]',
            start: 'top 88%',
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
    <section id="sobre" ref={sectionRef} className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Coluna Esquerda 5: Fotografia editorial da equipe com enquadramento limpo */}
          <div className="lg:col-span-5 space-y-5">
            <div
              data-about-photo
              className="relative rounded-fl-lg overflow-hidden border border-border-subtle bg-surface aspect-[16/11] lg:aspect-[4/4.3]"
            >
              <ClinicImage
                src={teamPhotoSrc}
                alt="Equipe de fisioterapeutas da clínica Fisio Life sorrindo juntas no espaço de atendimento"
                className="h-full w-full"
                imgClassName="object-cover object-[50%_14%]"
                fallbackTitle="Equipe Fisio Life · Formiga–MG"
              />
            </div>

            {/* Ficha editorial discreta abaixo da foto */}
            <div
              data-about-reveal
              className="flex items-center justify-between gap-4 border-t border-border-subtle pt-4 text-xs text-muted"
            >
              <span>Atendimento presencial em {cityState}</span>
              <span className="font-mono tabular-nums text-turquoise font-medium">
                9 anos de clínica
              </span>
            </div>
          </div>

          {/* Coluna Direita 7: Narrativa e valores da clínica */}
          <div className="lg:col-span-7 space-y-8 lg:pl-4">
            <div className="space-y-4">
              <p data-about-reveal className="text-sm font-medium text-turquoise">
                Sobre a Fisio Life
              </p>
              <h2
                data-about-reveal
                className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
              >
                {aboutTitle}
              </h2>
              <p
                data-about-reveal
                className="max-w-[62ch] text-base leading-[1.7] text-muted"
              >
                <span className="font-medium text-ink">{aboutLead}</span> {aboutBody}
              </p>
            </div>

            {/* Lista editorial numerada sem caixas pesadas */}
            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {CARE_VALUES.map((item) => (
                <div
                  key={item.number}
                  data-about-reveal
                  className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-rose font-medium">
                      {item.number}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Faixa editorial conceitual conectando o símbolo da borboleta à leveza do movimento */}
        <div
          data-about-reveal
          className="mt-14 sm:mt-16 pt-10 border-t border-border-subtle grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-center"
        >
          <figure className="lg:col-span-7 space-y-2.5">
            <div className="rounded-fl-lg overflow-hidden border border-border-subtle bg-surface aspect-[16/9]">
              <ClinicImage
                src={CLINIC_CONFIG.assets.editorialButterfly}
                alt="Composição editorial ilustrativa de pétalas translúcidas em turquesa e rosa suave refletindo asas sob luz natural"
                className="h-full w-full"
                imgClassName="object-cover object-center"
                fallbackTitle="Leveza e movimento · Fisio Life"
              />
            </div>
            <figcaption className="text-xs text-muted">
              Composição conceitual ilustrativa inspirada no símbolo orgânico da Fisio Life.
            </figcaption>
          </figure>

          <div className="lg:col-span-5 space-y-3 lg:pl-4">
            <p className="font-mono text-xs text-turquoise font-medium">
              Conceito da marca
            </p>
            <blockquote className="font-display text-2xl sm:text-3xl leading-snug text-ink italic">
              “Assim como a borboleta da marca, cada progresso nasce de movimentos
              leves, consistentes e respeitosos com o próprio corpo.”
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
