import { useEffect, useRef, useState } from 'react';
import { CLINIC_CONFIG } from '@/src/config/clinic';
import { ScrollTrigger } from '@/src/lib/gsap';
import { formatBrlFromCents, getEmbedUrl } from '@/src/cms/initialData';
import type { CmsAppState, PlanTier } from '@/src/cms/types';
import type { SpecialtyId } from '@/src/data/specialties';
import { cn } from '@/src/lib/cn';
import { ScrollProgressBar } from '@/src/components/motion/ScrollProgressBar';
import { Header } from '@/src/components/layout/Header';
import { Footer } from '@/src/components/layout/Footer';
import { Hero } from '@/src/sections/Hero';
import { Specialties } from '@/src/sections/Specialties';
import { About } from '@/src/sections/About';
import { ClinicGallery } from '@/src/sections/ClinicGallery';
import { Team } from '@/src/sections/Team';
import { TrustSection } from '@/src/sections/TrustSection';
import { ContactSection } from '@/src/sections/ContactSection';
import { FinalCta } from '@/src/sections/FinalCta';
import { SmartClinicVideo } from '@/src/components/ui/SmartClinicVideo';
import { AdminLoginModal } from '@/src/components/auth/AdminLoginModal';

interface PublicClinicWebsiteProps {
  state: CmsAppState;
  adminUnlocked: boolean;
  onEnterCms: (selectedPlan?: PlanTier) => void;
  onLeadCaptured: (lead: {
    name: string;
    phone: string;
    serviceName: string;
    preferredDate: string;
    preferredTime: string;
    message: string;
  }) => void;
}

const CORE_VIDEO_URLS = new Set<string>([
  CLINIC_CONFIG.videos.welcomeTour,
  CLINIC_CONFIG.videos.testimonialCerebralPalsy,
  CLINIC_CONFIG.videos.testimonialKneeLigament,
  CLINIC_CONFIG.videos.testimonialHeelSpur,
]);

export function PublicClinicWebsite({
  state,
  adminUnlocked,
  onEnterCms,
  onLeadCaptured,
}: PublicClinicWebsiteProps) {
  const [selectedServiceId, setSelectedServiceId] =
    useState<SpecialtyId>('pilates-clinico');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl || typeof window === 'undefined') return;

    let rafId = 0;
    const scheduleRefresh = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(scheduleRefresh)
        : null;
    observer?.observe(mainEl);

    window.addEventListener('load', scheduleRefresh);
    scheduleRefresh();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('load', scheduleRefresh);
    };
  }, []);

  const data = adminUnlocked ? state.working : state.published;

  const addressFull = `${data.contact.streetAddress}, ${data.contact.cityState}`;
  const whatsappHref = `https://wa.me/${data.contact.whatsappNumber}?text=${encodeURIComponent(
    data.contact.directGreeting,
  )}`;
  const instagramSocial = data.socials.find(
    (s) => s.network === 'Instagram' && s.active,
  );
  const instagramHandle =
    instagramSocial?.handle ?? CLINIC_CONFIG.contact.instagramHandle;
  const instagramUrl = instagramSocial?.url ?? CLINIC_CONFIG.contact.instagramUrl;
  const teamPhotoSrc =
    data.photos.find((p) => p.id === 'photo-team')?.src ??
    CLINIC_CONFIG.assets.teamPhoto;

  const topBanners = data.banners.filter(
    (b) => b.active && b.placement === 'Topo do site',
  );
  const midBanners = data.banners.filter(
    (b) => b.active && b.placement === 'Entre seções',
  );

  const activeProducts =
    state.plan === 'premium' ? data.products.filter((p) => p.active) : [];
  const extraVideos =
    state.plan === 'premium'
      ? data.videos.filter((v) => v.active && !CORE_VIDEO_URLS.has(v.url))
      : [];

  const handleOpenAdmin = () => {
    if (adminUnlocked) {
      onEnterCms();
      return;
    }
    setLoginModalOpen(true);
  };

  const handleSelectForBooking = (serviceId: SpecialtyId) => {
    setSelectedServiceId(serviceId);
    const el = document.getElementById('agendamento');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink overflow-x-clip">
      <ScrollProgressBar />

      {/* Banners configuráveis no CMS (Topo do site) */}
      {adminUnlocked &&
        topBanners.map((banner) => (
          <div
            key={banner.id}
            className={cn(
              'px-5 py-2.5 text-white text-xs sm:text-sm',
              banner.tone === 'turquoise' && 'bg-turquoise',
              banner.tone === 'rose' && 'bg-rose',
              banner.tone === 'deep' && 'bg-deep-elevated',
            )}
          >
            <div className="mx-auto max-w-[1280px] flex flex-wrap items-center justify-between gap-3">
              <p>
                <strong className="font-semibold">{banner.title}</strong> —{' '}
                {banner.subtitle}
              </p>
              <a
                href={banner.ctaTarget || '#agendamento'}
                className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-deep whitespace-nowrap"
              >
                {banner.ctaLabel}
              </a>
            </div>
          </div>
        ))}

      <Header
        brandName={data.contact.clinicName}
        addressFull={addressFull}
        whatsappHref={whatsappHref}
        onOpenAdmin={handleOpenAdmin}
        adminUnlocked={adminUnlocked}
      />

      <main ref={mainRef}>
        <Hero
          eyebrow={data.texts.heroEyebrow}
          headline={data.texts.heroHeadline}
          highlight={data.texts.heroHighlight}
          subtitle={data.texts.heroSubtitle}
          primaryCtaLabel={data.texts.heroPrimaryCta}
          cityState={data.contact.cityState}
          addressFull={addressFull}
          instagramHandle={instagramHandle}
          whatsappHref={whatsappHref}
        />

        <Specialties
          onSelectForBooking={handleSelectForBooking}
          cmsServices={data.services}
          whatsappNumber={data.contact.whatsappNumber}
        />

        {adminUnlocked &&
          midBanners.map((banner) => (
            <section
              key={banner.id}
              className={cn(
                'px-5 py-6 text-white',
                banner.tone === 'turquoise' && 'bg-turquoise',
                banner.tone === 'rose' && 'bg-rose',
                banner.tone === 'deep' && 'bg-deep-elevated',
              )}
            >
              <div className="mx-auto max-w-[1280px] sm:px-3 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-semibold">
                    {banner.title}
                  </h2>
                  <p className="text-sm opacity-90">{banner.subtitle}</p>
                </div>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-deep"
                >
                  {banner.ctaLabel}
                </a>
              </div>
            </section>
          ))}

        <About
          aboutTitle={data.texts.aboutTitle}
          aboutLead={data.texts.aboutLead}
          aboutBody={data.texts.aboutBody}
          teamPhotoSrc={teamPhotoSrc}
          cityState={data.contact.cityState}
        />

        <ClinicGallery cmsPhotos={data.photos} whatsappHref={whatsappHref} />

        <Team
          teamPhotoSrc={teamPhotoSrc}
          whatsappNumber={data.contact.whatsappNumber}
        />

        <TrustSection
          addressFull={addressFull}
          instagramHandle={instagramHandle}
          instagramUrl={instagramUrl}
        />

        {/* Módulos extras exibidos no site quando o Plano Premium está ativo no CMS */}
        {state.plan === 'premium' && adminUnlocked && activeProducts.length > 0 && (
          <section
            id="produtos-demo"
            className="py-16 bg-surface/50 border-t border-border-subtle"
          >
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-8">
              <div className="space-y-2 max-w-[60ch]">
                <p className="text-sm font-medium text-rose">
                  Catálogo Demonstrativo (Plano Premium)
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
                  Acessórios e itens de apoio
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeProducts.map((prod) => (
                  <article
                    key={prod.id}
                    className="rounded-fl-lg border border-border-subtle bg-surface-elevated overflow-hidden flex flex-col justify-between"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="p-5 space-y-2">
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        {prod.name}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed">
                        {prod.description}
                      </p>
                      <div className="pt-2.5 flex items-center justify-between text-xs border-t border-border-subtle">
                        <span className="font-mono text-base font-semibold text-turquoise tabular-nums">
                          {formatBrlFromCents(prod.priceCents)}
                        </span>
                        <span className="text-muted">{prod.availability}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {state.plan === 'premium' && adminUnlocked && extraVideos.length > 0 && (
          <section
            id="videos-extras"
            className="py-16 bg-canvas border-t border-border-subtle"
          >
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-8">
              <div className="space-y-2">
                <p className="text-sm font-medium text-turquoise">
                  Biblioteca de Vídeos (Plano Premium)
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
                  Vídeos adicionados pelo painel
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {extraVideos.map((vid) => {
                  const embed = getEmbedUrl(vid.url);
                  return (
                    <div key={vid.id} className="space-y-3">
                      {vid.sourceType === 'mp4' ? (
                        <SmartClinicVideo
                          src={vid.url}
                          label={vid.title}
                          badgeText="Vídeo cadastrado"
                          className="aspect-[9/16] w-full max-w-[300px] mx-auto border border-border-subtle"
                        />
                      ) : embed ? (
                        <iframe
                          title={vid.title}
                          src={embed}
                          className="aspect-video w-full rounded-fl-md border border-border-subtle"
                          allowFullScreen
                        />
                      ) : (
                        <div className="rounded-fl-md border border-border-subtle bg-surface p-6 text-xs text-muted">
                          Link de vídeo: {vid.url}
                        </div>
                      )}
                      <div className="space-y-1">
                        <h3 className="font-display text-xl font-semibold text-ink">
                          {vid.title}
                        </h3>
                        <p className="text-xs text-muted">{vid.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <ContactSection
          selectedServiceId={selectedServiceId}
          onChangeServiceId={setSelectedServiceId}
          bookingTitle={data.texts.bookingTitle}
          bookingSubtitle={data.texts.bookingSubtitle}
          whatsappDisplay={data.contact.whatsappDisplay}
          whatsappNumber={data.contact.whatsappNumber}
          directGreeting={data.contact.directGreeting}
          addressFull={addressFull}
          hoursNote={data.contact.hoursNote}
          instagramHandle={instagramHandle}
          instagramUrl={instagramUrl}
          mapsSearchUrl={data.contact.mapsUrl}
          onLeadCaptured={onLeadCaptured}
        />

        <FinalCta
          cityState={data.contact.cityState}
          addressFull={addressFull}
          whatsappHref={whatsappHref}
        />
      </main>

      <Footer
        brandName={data.contact.clinicName}
        tagline={data.contact.tagline}
        summaryText={data.texts.footerSummary}
        cityState={data.contact.cityState}
        addressFull={addressFull}
        whatsappDisplay={data.contact.whatsappDisplay}
        whatsappHref={whatsappHref}
        instagramHandle={instagramHandle}
        instagramUrl={instagramUrl}
        mapsSearchUrl={data.contact.mapsUrl}
        onOpenAdmin={handleOpenAdmin}
        adminUnlocked={adminUnlocked}
      />

      <AdminLoginModal
        open={loginModalOpen}
        currentPlan={state.plan}
        onClose={() => setLoginModalOpen(false)}
        onEnterAdmin={(chosenPlan) => {
          setLoginModalOpen(false);
          onEnterCms(chosenPlan);
        }}
      />
    </div>
  );
}
