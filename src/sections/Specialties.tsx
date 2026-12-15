import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '@/src/config/clinic';
import { SPECIALTIES, type SpecialtyId } from '@/src/data/specialties';
import { gsap, useGSAP } from '@/src/lib/gsap';
import { trackConversionEvent } from '@/src/lib/analytics';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { cn } from '@/src/lib/cn';
import { buttonClasses } from '@/src/components/ui/Button';
import { ClinicImage } from '@/src/components/ui/ClinicImage';
import { Butterfly } from '@/src/components/motion/Butterfly';

import type { CmsService } from '@/src/cms/types';

interface SpecialtiesProps {
  onSelectForBooking: (serviceId: SpecialtyId) => void;
  cmsServices?: CmsService[];
  whatsappNumber?: string;
}

const CMS_TO_SPECIALTY_ID: Record<string, SpecialtyId> = {
  'srv-pilates': 'pilates-clinico',
  'srv-fisioterapia': 'fisioterapia',
  'srv-rpg': 'rpg',
  'srv-escoliose': 'escoliose',
  'srv-miofascial': 'liberacao-miofascial',
};

export function Specialties({
  onSelectForBooking,
  cmsServices,
  whatsappNumber,
}: SpecialtiesProps) {
  const mergedList = SPECIALTIES.map((baseItem) => {
    const override = cmsServices?.find(
      (s) => CMS_TO_SPECIALTY_ID[s.id] === baseItem.id || s.name.toLowerCase() === baseItem.name.toLowerCase(),
    );
    if (!override) return { ...baseItem, active: true };
    return {
      ...baseItem,
      name: override.name,
      focusLabel: override.focusLabel,
      summary: override.summary,
      approach: override.approach,
      image: override.image || baseItem.image,
      active: override.active,
    };
  }).filter((item) => item.active);

  const displayList = mergedList.length > 0 ? mergedList : SPECIALTIES;
  const [selectedId, setSelectedId] = useState<SpecialtyId>(displayList[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const activeSpecialty =
    displayList.find((item) => item.id === selectedId) ?? displayList[0];

  const buildServiceWa = (msg: string) =>
    whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`
      : buildWhatsAppLink(msg);

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '[data-specialty-item]',
        { y: 42, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '[data-specialty-list]',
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
      id="o-que-fazemos"
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-28 bg-surface/65 border-y border-border-subtle"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda Sticky: O que fazemos + Preview animado na entrada e saída */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-medium text-turquoise">O que fazemos</p>
              <h2 className="font-display text-[clamp(2rem,3.5vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
                Serviços e cuidados pensados para você.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                Selecione uma opção ao lado para visualizar o foco do atendimento e
                agendar já com uma mensagem organizada para o serviço escolhido.
              </p>
            </div>

            <div className="rounded-fl-lg border border-border-subtle bg-surface-elevated p-5 sm:p-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpecialty.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -14, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <figure className="space-y-2">
                    <div className="rounded-fl-md overflow-hidden border border-border-subtle bg-surface aspect-[16/9]">
                      <ClinicImage
                        src={activeSpecialty.image}
                        alt={activeSpecialty.imageAlt}
                        className="h-full w-full"
                        imgClassName="object-cover object-center"
                        fallbackTitle={activeSpecialty.name}
                      />
                    </div>
                    <figcaption className="text-[11px] text-muted">
                      Imagem editorial ilustrativa · {activeSpecialty.name}
                    </figcaption>
                  </figure>

                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="font-mono text-xs tabular-nums text-rose font-medium">
                        {activeSpecialty.index} · {activeSpecialty.focusLabel}
                      </span>
                      <h3 className="font-display text-3xl font-semibold text-ink">
                        {activeSpecialty.name}
                      </h3>
                    </div>
                    <Butterfly
                      size={40}
                      flapSpeed={0.62}
                      direction="up"
                      variant="brand"
                      paused={reducedMotion}
                    />
                  </div>

                  <p className="text-sm leading-relaxed text-ink/90">
                    {activeSpecialty.summary}
                  </p>
                  <p className="text-sm leading-relaxed text-muted border-t border-border-subtle pt-4">
                    {activeSpecialty.approach}
                  </p>

                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        trackConversionEvent('cta_click', {
                          cta_id: `specialty_book_${activeSpecialty.id}`,
                          section: 'o_que_fazemos',
                          specialty: activeSpecialty.name,
                        });
                        onSelectForBooking(activeSpecialty.id);
                      }}
                      className={cn(buttonClasses({ variant: 'primary', size: 'md' }), 'w-full')}
                    >
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      <span>Agendar {activeSpecialty.name}</span>
                    </button>

                    <a
                      href={buildServiceWa(activeSpecialty.quickQuestionMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent('whatsapp_handoff', {
                          cta_id: `specialty_whatsapp_${activeSpecialty.id}`,
                          section: 'o_que_fazemos',
                          specialty: activeSpecialty.name,
                        })
                      }
                      className={cn(buttonClasses({ variant: 'outline', size: 'md' }), 'w-full')}
                    >
                      <MessageCircle className="h-4 w-4 text-turquoise" aria-hidden="true" />
                      <span>Tirar dúvida no WhatsApp</span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Coluna Direita 7: Lista direta das especialidades com entrada e saída por scroll */}
          <div
            data-specialty-list
            className="lg:col-span-7 divide-y divide-border-subtle border-y border-border-subtle"
          >
            {displayList.map((item) => {
              const isSelected = item.id === activeSpecialty.id;

              return (
                <article
                  key={item.id}
                  data-specialty-item
                  className={cn(
                    'py-5 sm:py-6 px-4 sm:px-6 transition-colors duration-150 rounded-fl-md my-1',
                    isSelected ? 'bg-surface-elevated' : 'hover:bg-surface-elevated/60',
                  )}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-2 max-w-[54ch]">
                      <div className="flex items-baseline gap-3">
                        <span
                          className={cn(
                            'font-mono text-xs tabular-nums font-medium',
                            isSelected ? 'text-turquoise' : 'text-muted',
                          )}
                        >
                          {item.index}
                        </span>
                        <h3 className="font-display text-2xl sm:text-[28px] font-semibold text-ink">
                          {item.name}
                        </h3>
                      </div>

                      <p className="text-sm leading-relaxed text-muted">{item.summary}</p>
                      <p className="text-xs text-ink/70 pt-0.5">{item.focusLabel}</p>
                    </div>

                    <div className="flex flex-wrap sm:flex-col items-center sm:items-end gap-2 shrink-0">
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedId(item.id);
                          trackConversionEvent('specialty_select', {
                            section: 'o_que_fazemos',
                            specialty: item.name,
                          });
                        }}
                        className={cn(
                          'min-h-11 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise',
                          isSelected
                            ? 'bg-deep text-white'
                            : 'border border-border-strong bg-transparent text-ink hover:bg-surface',
                        )}
                      >
                        {isSelected ? 'Visualizando' : 'Ver detalhes'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(item.id);
                          trackConversionEvent('cta_click', {
                            cta_id: `specialty_row_book_${item.id}`,
                            section: 'o_que_fazemos',
                            specialty: item.name,
                          });
                          onSelectForBooking(item.id);
                        }}
                        className="inline-flex min-h-11 items-center gap-1.5 px-3 text-xs font-semibold text-turquoise hover:text-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                      >
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Agendar serviço</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
