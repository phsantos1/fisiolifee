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
      className="py-10 sm:py-14 lg:py-16 bg-surface/65 border-y border-border-subtle"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Coluna Esquerda Sticky: O que fazemos + Preview compacto */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 lg:self-start space-y-4">
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-turquoise">O que fazemos</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
                Serviços e cuidados pensados para você.
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-muted">
                Escolha um atendimento ao lado para ver o foco da sessão e agendar com
                mensagem pronta.
              </p>
            </div>

            <div className="rounded-fl-lg border border-border-subtle bg-surface-elevated p-4 sm:p-5 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpecialty.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3.5"
                >
                  <figure className="space-y-1.5">
                    <div className="rounded-fl-md overflow-hidden border border-border-subtle bg-surface aspect-[2/1]">
                      <ClinicImage
                        src={activeSpecialty.image}
                        alt={activeSpecialty.imageAlt}
                        className="h-full w-full"
                        imgClassName="object-cover object-center"
                        fallbackTitle={activeSpecialty.name}
                      />
                    </div>
                    <figcaption className="text-[11px] text-muted">
                      Imagem ilustrativa · {activeSpecialty.name}
                    </figcaption>
                  </figure>

                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <span className="font-mono text-[11px] tabular-nums text-rose font-medium block truncate">
                        {activeSpecialty.index} · {activeSpecialty.focusLabel}
                      </span>
                      <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-ink leading-tight">
                        {activeSpecialty.name}
                      </h3>
                    </div>
                    <Butterfly
                      size={32}
                      flapSpeed={0.62}
                      direction="up"
                      variant="brand"
                      paused={reducedMotion}
                    />
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-ink/90">
                    {activeSpecialty.summary}
                  </p>
                  <p className="text-xs leading-relaxed text-muted border-t border-border-subtle pt-2.5">
                    {activeSpecialty.approach}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        if (e.detail > 0) e.currentTarget.blur();
                        trackConversionEvent('cta_click', {
                          cta_id: `specialty_book_${activeSpecialty.id}`,
                          section: 'o_que_fazemos',
                          specialty: activeSpecialty.name,
                        });
                        onSelectForBooking(activeSpecialty.id);
                      }}
                      className={cn(
                        buttonClasses({ variant: 'primary', size: 'md' }),
                        'w-full px-3 text-xs sm:text-[13px]',
                      )}
                    >
                      <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">Agendar serviço</span>
                    </button>

                    <a
                      href={buildServiceWa(activeSpecialty.quickQuestionMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        if (e.detail > 0) e.currentTarget.blur();
                        trackConversionEvent('whatsapp_handoff', {
                          cta_id: `specialty_whatsapp_${activeSpecialty.id}`,
                          section: 'o_que_fazemos',
                          specialty: activeSpecialty.name,
                        });
                      }}
                      className={cn(
                        buttonClasses({ variant: 'outline', size: 'md' }),
                        'w-full px-3 text-xs sm:text-[13px]',
                      )}
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-turquoise shrink-0" aria-hidden="true" />
                      <span className="truncate">Tirar dúvida</span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Coluna Direita 7: Lista compacta e legível das especialidades */}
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
                    'py-3 sm:py-3.5 px-3 sm:px-4 transition-colors duration-150 rounded-fl-md',
                    isSelected
                      ? 'bg-surface-elevated'
                      : '[@media(hover:hover)]:hover:bg-surface-elevated/60',
                  )}
                >
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div className="space-y-1 min-w-0 max-w-[56ch]">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={cn(
                            'font-mono text-xs tabular-nums font-medium shrink-0',
                            isSelected ? 'text-turquoise' : 'text-muted',
                          )}
                        >
                          {item.index}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-tight">
                          {item.name}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-[13px] leading-snug text-muted line-clamp-2">
                        {item.summary}
                      </p>
                      <p className="text-[11px] text-ink/70">{item.focusLabel}</p>
                    </div>

                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0 pt-0.5 sm:pt-0">
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={(e) => {
                          if (e.detail > 0) e.currentTarget.blur();
                          setSelectedId(item.id);
                          trackConversionEvent('specialty_select', {
                            section: 'o_que_fazemos',
                            specialty: item.name,
                          });
                        }}
                        className={cn(
                          'min-h-10 sm:min-h-9 px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer select-none',
                          'transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.98]',
                          'focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise',
                          isSelected
                            ? 'bg-deep text-white'
                            : 'border border-border-strong bg-transparent text-ink [@media(hover:hover)]:hover:bg-surface',
                        )}
                      >
                        {isSelected ? 'Visualizando' : 'Ver detalhes'}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          if (e.detail > 0) e.currentTarget.blur();
                          setSelectedId(item.id);
                          trackConversionEvent('cta_click', {
                            cta_id: `specialty_row_book_${item.id}`,
                            section: 'o_que_fazemos',
                            specialty: item.name,
                          });
                          onSelectForBooking(item.id);
                        }}
                        className={cn(
                          'inline-flex min-h-10 sm:min-h-9 items-center gap-1.5 rounded-full border border-turquoise/35 bg-white px-3.5 py-1.5 text-xs font-semibold text-turquoise whitespace-nowrap shrink-0 cursor-pointer select-none',
                          'transition-[background-color,color,border-color,transform] duration-150',
                          '[@media(hover:hover)]:hover:bg-turquoise [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:border-turquoise',
                          'active:scale-[0.98] active:bg-turquoise-vivid active:text-white',
                          'focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise',
                        )}
                      >
                        <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Agendar</span>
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
