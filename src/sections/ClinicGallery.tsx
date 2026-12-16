import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINIC_CONFIG } from '@/src/config/clinic';
import { gsap, useGSAP } from '@/src/lib/gsap';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { cn } from '@/src/lib/cn';
import { ClinicImage } from '@/src/components/ui/ClinicImage';

import type { CmsPhoto } from '@/src/cms/types';

type GalleryTab = 'todas' | 'clientes' | 'aparelhos';

const MOVEMENT_CONCEPTS = [
  { index: '01', word: 'Força', note: 'Sustentação muscular construída com segurança.' },
  { index: '02', word: 'Flexibilidade', note: 'Amplitude gradual para movimentos livres.' },
  { index: '03', word: 'Equilíbrio', note: 'Estabilidade articular integrada ao cotidiano.' },
  { index: '04', word: 'Movimento', note: 'Prática guiada sem pressa nem excessos.' },
  { index: '05', word: 'Controle corporal', note: 'Atenção à respiração e ao alinhamento.' },
  { index: '06', word: 'Qualidade de vida', note: 'Autonomia percebida fora da clínica.' },
] as const;

interface ClinicGalleryProps {
  cmsPhotos?: CmsPhoto[];
  whatsappHref?: string;
}

const DEFAULT_PHOTO_IDS = new Set([
  'photo-client-reformer',
  'photo-client-chair',
  'photo-cadillac',
  'photo-reformer',
  'photo-wall',
  'photo-team',
]);

export function ClinicGallery({
  cmsPhotos,
}: ClinicGalleryProps) {
  const [activeTab, setActiveTab] = useState<GalleryTab>('todas');
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const findPhoto = (id: string, fallbackSrc: string, fallbackTitle: string) => {
    const match = cmsPhotos?.find((p) => p.id === id);
    if (!match) return { visible: true, src: fallbackSrc, caption: fallbackTitle };
    return {
      visible: match.visible,
      src: match.src,
      caption: match.title,
    };
  };

  const clientReformer = findPhoto(
    'photo-client-reformer',
    CLINIC_CONFIG.assets.clientReformer,
    'Mobilidade e fortalecimento no Reformer',
  );
  const clientChair = findPhoto(
    'photo-client-chair',
    CLINIC_CONFIG.assets.clientChair,
    'Equilíbrio, força e vitalidade na Chair',
  );
  const cadillacPhoto = findPhoto(
    'photo-cadillac',
    CLINIC_CONFIG.assets.pilatesCadillac,
    'Trabalho de tração e estabilidade no Cadillac',
  );
  const reformerPhoto = findPhoto(
    'photo-reformer',
    CLINIC_CONFIG.assets.pilatesReformer,
    'Equilíbrio e alinhamento postural no Reformer',
  );

  const extraClientPhotos = (cmsPhotos ?? []).filter(
    (p) => p.visible && !DEFAULT_PHOTO_IDS.has(p.id) && p.category === 'Clientes em prática',
  );
  const extraSpacePhotos = (cmsPhotos ?? []).filter(
    (p) => p.visible && !DEFAULT_PHOTO_IDS.has(p.id) && p.category !== 'Clientes em prática',
  );

  useGSAP(
    () => {
      if (reducedMotion) return;

      const items = gsap.utils.toArray<HTMLElement>('[data-gallery-reveal]');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 22, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.48,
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

  const showClientes = activeTab === 'todas' || activeTab === 'clientes';
  const showAparelhos = activeTab === 'todas' || activeTab === 'aparelhos';

  return (
    <section id="fotos" ref={sectionRef} className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-12">
        {/* Cabeçalho + Filtros separando Clientes em Prática e Aparelhos/Espaço */}
        <div
          data-gallery-reveal
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="space-y-3 max-w-[60ch]">
            <p className="text-sm font-medium text-rose">
              Fotos Reais · Clientes &amp; Estrutura
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink">
              Clientes em movimento, aparelhos reais e nosso espaço.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted">
              Registros autênticos de quem treina na Fisio Life em Formiga–MG, nos
              aparelhos Reformer, Cadillac e Chair, com acompanhamento próximo.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar galeria de fotos"
            className="inline-flex flex-wrap gap-1 rounded-full border border-border-subtle bg-surface p-1 self-start lg:self-end"
          >
            {(
              [
                { id: 'todas', label: 'Todas as fotos' },
                { id: 'clientes', label: 'Clientes em prática' },
                { id: 'aparelhos', label: 'Aparelhos & Espaço' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'min-h-10 rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise',
                    active ? 'bg-deep text-white' : 'text-muted hover:text-ink',
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grade Harmonizada com Separação Clara de Clientes vs Aparelhos/Espaço */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10"
          >
            {showClientes && (clientReformer.visible || clientChair.visible || extraClientPhotos.length > 0) && (
              <div className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-border-subtle pb-2.5">
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    Clientes em prática individual
                  </h3>
                  <span className="font-mono text-xs text-turquoise">Fotos reais</span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
                  {clientReformer.visible && (
                    <figure className="md:col-span-6 space-y-3">
                      <div className="rounded-fl-lg overflow-hidden border border-border-subtle bg-surface aspect-[4/4.2]">
                        <ClinicImage
                          src={clientReformer.src}
                          alt="Cliente realizando exercício de alongamento e sustentação no aparelho Reformer na Fisio Life"
                          className="h-full w-full"
                          imgClassName="object-cover object-center"
                          fallbackTitle="Prática no Reformer · Fisio Life"
                        />
                      </div>
                      <figcaption className="flex items-center justify-between text-xs text-muted px-1">
                        <span>{clientReformer.caption}</span>
                        <span className="font-mono tabular-nums text-ink/75">01</span>
                      </figcaption>
                    </figure>
                  )}

                  {clientChair.visible && (
                    <figure className="md:col-span-6 space-y-3">
                      <div className="rounded-fl-lg overflow-hidden border border-border-subtle bg-surface aspect-[4/4.2]">
                        <ClinicImage
                          src={clientChair.src}
                          alt="Aluna sorridente executando exercício de equilíbrio e força na Step Chair da Fisio Life"
                          className="h-full w-full"
                          imgClassName="object-cover object-[35%_52%] scale-[1.06]"
                          fallbackTitle="Prática na Chair · Fisio Life"
                        />
                      </div>
                      <figcaption className="flex items-center justify-between text-xs text-muted px-1">
                        <span>{clientChair.caption}</span>
                        <span className="font-mono tabular-nums text-ink/75">02</span>
                      </figcaption>
                    </figure>
                  )}

                  {extraClientPhotos.map((extra) => (
                    <figure key={extra.id} className="md:col-span-6 space-y-3">
                      <div className="rounded-fl-lg overflow-hidden border border-border-subtle bg-surface aspect-[4/3]">
                        <ClinicImage
                          src={extra.src}
                          alt={extra.alt}
                          className="h-full w-full"
                          imgClassName="object-cover object-center"
                          fallbackTitle={extra.title}
                        />
                      </div>
                      <figcaption className="text-xs text-muted px-1">
                        <span className="font-semibold text-ink">{extra.title}</span> · {extra.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {showAparelhos && (
              <div className="space-y-6">
                <div className="flex items-baseline justify-between border-b border-border-subtle pb-2.5">
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    Aparelhos e ambiente da clínica
                  </h3>
                  <span className="font-mono text-xs text-rose">Estúdio em Formiga–MG</span>
                </div>

                {(cadillacPhoto.visible || reformerPhoto.visible) && (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start lg:gap-8">
                    {cadillacPhoto.visible && (
                      <figure className="md:col-span-7 space-y-3">
                        <div className="rounded-fl-lg overflow-hidden border border-border-subtle bg-surface aspect-[1/1] sm:aspect-[5/4.6]">
                          <ClinicImage
                            src={cadillacPhoto.src}
                            alt="Aluna realizando exercício de tração com alças no aparelho Cadillac na Fisio Life"
                            className="h-full w-full"
                            imgClassName="object-cover object-[50%_54%]"
                            fallbackTitle="Cadillac · Fisio Life"
                          />
                        </div>
                        <figcaption className="flex items-center justify-between text-xs text-muted px-1">
                          <span>{cadillacPhoto.caption}</span>
                          <span className="font-mono tabular-nums text-ink/75">03</span>
                        </figcaption>
                      </figure>
                    )}

                    {reformerPhoto.visible && (
                      <figure className="md:col-span-5 space-y-3">
                        <div className="rounded-fl-lg overflow-hidden border border-border-subtle bg-surface aspect-[3/3.9]">
                          <ClinicImage
                            src={reformerPhoto.src}
                            alt="Prática no Reformer trabalhando equilíbrio, força e alinhamento corporal"
                            className="h-full w-full"
                            imgClassName="object-cover object-[50%_4%]"
                            fallbackTitle="Reformer · Fisio Life"
                          />
                        </div>
                        <figcaption className="flex items-center justify-between text-xs text-muted px-1">
                          <span>{reformerPhoto.caption}</span>
                          <span className="font-mono tabular-nums text-ink/75">04</span>
                        </figcaption>
                      </figure>
                    )}
                  </div>
                )}

                {extraSpacePhotos.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {extraSpacePhotos.map((extra) => (
                      <figure key={extra.id} className="space-y-2.5">
                        <div className="rounded-fl-lg overflow-hidden border border-border-subtle bg-surface aspect-[4/3]">
                          <ClinicImage
                            src={extra.src}
                            alt={extra.alt}
                            className="h-full w-full"
                            imgClassName="object-cover object-center"
                            fallbackTitle={extra.title}
                          />
                        </div>
                        <figcaption className="text-xs text-muted px-1">
                          <span className="font-semibold text-ink">{extra.title}</span> · {extra.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}

              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* 6 Princípios do Pilates e Movimento */}
        <div
          data-gallery-reveal
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-border-subtle pt-10 gap-x-8 gap-y-7"
        >
          {MOVEMENT_CONCEPTS.map((concept) => (
            <div
              key={concept.index}
              className="space-y-1.5 border-b border-border-subtle/70 pb-5"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs tabular-nums text-turquoise">
                  {concept.index}
                </span>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {concept.word}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">{concept.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
