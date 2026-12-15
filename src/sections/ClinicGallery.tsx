import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, MessageCircle } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppLink } from '@/src/config/clinic';
import { gsap, useGSAP } from '@/src/lib/gsap';
import { trackConversionEvent } from '@/src/lib/analytics';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { cn } from '@/src/lib/cn';
import { buttonClasses } from '@/src/components/ui/Button';
import { ClinicImage } from '@/src/components/ui/ClinicImage';
import { Butterfly } from '@/src/components/motion/Butterfly';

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
  whatsappHref = buildWhatsAppLink(CLINIC_CONFIG.contact.directTalkMessage),
}: ClinicGalleryProps) {
  const [activeTab, setActiveTab] = useState<GalleryTab>('todas');
  const sectionRef = useRef<HTMLElement | null>(null);
  const interactiveButterflyRef = useRef<HTMLDivElement | null>(null);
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
  const wallPhoto = findPhoto(
    'photo-wall',
    CLINIC_CONFIG.assets.clinicWall,
    'Foto real · Parede turquesa do estúdio em Formiga–MG',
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

      gsap.fromTo(
        '[data-gallery-reveal]',
        { y: 38, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.75,
          stagger: 0.07,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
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

  // Borboleta interativa na área do ambiente real da clínica
  useEffect(() => {
    const stage = sectionRef.current;
    const target = interactiveButterflyRef.current;
    if (!stage || !target || reducedMotion || typeof window === 'undefined') return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    const xTo = gsap.quickTo(target, 'x', { duration: 0.85, ease: 'power3.out' });
    const yTo = gsap.quickTo(target, 'y', { duration: 0.85, ease: 'power3.out' });
    const rotTo = gsap.quickTo(target, 'rotate', { duration: 0.7, ease: 'power2.out' });

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width * 0.5)) / rect.width;
      const relY = (e.clientY - (rect.top + rect.height * 0.5)) / rect.height;

      xTo(gsap.utils.clamp(-48, 48, relX * 88));
      yTo(gsap.utils.clamp(-30, 30, relY * 56));
      rotTo(gsap.utils.clamp(-14, 14, relX * 20));
    };

    const onPointerLeave = () => {
      xTo(0);
      yTo(0);
      rotTo(0);
    };

    stage.addEventListener('pointermove', onPointerMove, { passive: true });
    stage.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      gsap.killTweensOf(target);
      gsap.set(target, { clearProps: 'x,y,rotate' });
    };
  }, [reducedMotion]);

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

                {/* Destaque da Parede Turquesa Real */}
                <div className="relative rounded-fl-lg bg-deep text-deep-ink p-6 sm:p-10 overflow-hidden">
                  <div
                    ref={interactiveButterflyRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 right-5 z-20 will-change-transform"
                  >
                    <Butterfly
                      size={62}
                      flapSpeed={0.54}
                      direction="left"
                      variant="light"
                      intensity="expressive"
                      paused={reducedMotion}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <figure className="lg:col-span-5 space-y-2.5">
                      <div className="rounded-fl-md overflow-hidden border border-border-deep bg-deep-elevated aspect-[4/3.6]">
                        <ClinicImage
                          src={wallPhoto.src}
                          alt="Parede turquesa real da Fisio Life com os dizeres Movimento, Postura, Respira e Contrai"
                          className="h-full w-full"
                          imgClassName="object-cover object-center"
                          fallbackTitle="Movimento · Postura · Respira · Contrai"
                        />
                      </div>
                      <figcaption className="text-xs text-deep-muted">
                        {wallPhoto.caption}
                      </figcaption>
                    </figure>

                    <div className="lg:col-span-7 space-y-5">
                      <p className="text-xs font-mono text-rose-soft">
                        Ambiente Real · Formiga–MG
                      </p>
                      <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                        Movimento, Postura, Respira e Contrai em sessões individuais.
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-deep-muted max-w-[56ch]">
                        Cada detalhe do espaço — da recepção acolhedora à parede
                        turquesa, ao espelho de apoio postural e às salas reservadas de
                        Fisioterapia e Pilates — favorece calma, concentração e evolução
                        segura.
                      </p>
                      <div className="flex flex-wrap gap-3 pt-1">
                        <a
                          href="#agendamento"
                          className={buttonClasses({ variant: 'deep', size: 'md' })}
                        >
                          <Calendar className="h-4 w-4 text-turquoise" aria-hidden="true" />
                          <span>Agendar visita ou sessão</span>
                        </a>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackConversionEvent('whatsapp_handoff', {
                              cta_id: 'gallery_space_whatsapp',
                              section: 'fotos',
                            })
                          }
                          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                        >
                          <MessageCircle className="h-4 w-4 text-turquoise-soft" aria-hidden="true" />
                          <span>Falar no WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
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
