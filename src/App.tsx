import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { scrollToTarget, useLenis } from '@/src/hooks/useLenis';
import type { SpecialtyId } from '@/src/data/specialties';
import { ErrorBoundary } from '@/src/components/ui/ErrorBoundary';
import { ScrollProgressBar } from '@/src/components/motion/ScrollProgressBar';
import { ButterflyField } from '@/src/components/motion/ButterflyField';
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

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  useLenis(reducedMotion);
  const [bookingServiceId, setBookingServiceId] = useState<SpecialtyId>('pilates-clinico');

  const handleSelectForBooking = (serviceId: SpecialtyId) => {
    setBookingServiceId(serviceId);
    scrollToTarget('agendamento', reducedMotion);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink selection:bg-turquoise-soft selection:text-ink">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-deep focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Ir para o conteúdo principal
        </a>

        <ScrollProgressBar />
        <Header />

        <ErrorBoundary fallbackTitle="Não foi possível carregar a página da Fisio Life">
          <main id="conteudo-principal">
            <Hero />

            <Specialties onSelectForBooking={handleSelectForBooking} />

            {/* Momento narrativo de continuidade com borboleta guiada pelo scroll */}
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 text-turquoise/60">
              <ButterflyField preset="transition" variant="brand" />
            </div>

            <About />
            <ClinicGallery />
            <Team />
            <TrustSection />

            <ContactSection
              selectedServiceId={bookingServiceId}
              onChangeServiceId={setBookingServiceId}
            />

            <FinalCta />
          </main>
        </ErrorBoundary>

        <Footer />
      </div>
    </MotionConfig>
  );
}
