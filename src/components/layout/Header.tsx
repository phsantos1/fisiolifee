import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Lock, Menu, MessageCircle, X } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppLink } from '@/src/config/clinic';
import { trackConversionEvent } from '@/src/lib/analytics';
import { cn } from '@/src/lib/cn';
import { buttonClasses } from '@/src/components/ui/Button';

const NAV_ITEMS = [
  { label: 'O que fazemos', href: '#o-que-fazemos' },
  { label: 'Fotos', href: '#fotos' },
  { label: 'Relatos', href: '#relatos' },
  { label: 'Profissionais', href: '#profissionais' },
  { label: 'Agendar', href: '#agendamento' },
] as const;

interface HeaderProps {
  brandName?: string;
  addressFull?: string;
  whatsappHref?: string;
  onOpenAdmin?: () => void;
  adminUnlocked?: boolean;
}

export function Header({
  brandName = CLINIC_CONFIG.brandName,
  addressFull = CLINIC_CONFIG.address.full,
  whatsappHref = buildWhatsAppLink(CLINIC_CONFIG.contact.directTalkMessage),
  onOpenAdmin,
  adminUnlocked = false,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        triggerRef.current?.focus();
      }
    };

    closeBtnRef.current?.focus();
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 transition-colors duration-200 border-b',
          scrolled
            ? 'bg-canvas/98 border-border-subtle shadow-xs'
            : 'bg-canvas border-border-subtle/50',
        )}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-2.5 sm:gap-6 px-4 py-3 sm:px-8">
          {/* Zona 1: Brand Wordmark único */}
          <a
            href="#inicio"
            className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
            aria-label={`${brandName} — ir para o início`}
          >
            <img
              src={CLINIC_CONFIG.assets.logo}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-md object-contain bg-white p-0.5 border border-border-subtle shrink-0"
            />
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink whitespace-nowrap">
              {brandName}
            </span>
          </a>

          {/* Zona 2: 5 links diretos em linha única */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-muted"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 text-ink/85 hover:text-turquoise transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-turquoise after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-turquoise after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zona 3: Entrada discreta Painel ADM + 1 CTA primário direto + menu mobile */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2 px-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                title="Acessar painel administrativo demonstrativo"
              >
                <Lock className="h-3.5 w-3.5 text-turquoise shrink-0" aria-hidden="true" />
                <span>{adminUnlocked ? 'Painel' : 'Painel ADM'}</span>
              </button>
            )}

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent('whatsapp_handoff', {
                  cta_id: 'header_whatsapp',
                  section: 'header',
                })
              }
              className={cn(
                buttonClasses({ variant: 'primary', size: 'md' }),
                'hidden sm:inline-flex text-xs px-4 min-h-10',
              )}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Falar com a clínica</span>
            </a>

            <button
              ref={triggerRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-surface-elevated text-ink hover:bg-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Drawer Mobile com animação expressiva de entrada e saída */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 lg:hidden bg-deep text-deep-ink flex flex-col justify-between px-6 py-6"
          >
            <div className="flex items-center justify-between border-b border-border-deep pb-4">
              <span className="font-display text-2xl font-semibold text-white">
                {brandName}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Fechar menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-deep text-white hover:bg-deep-elevated transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Menu móvel" className="my-auto flex flex-col gap-2 py-8">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.045, duration: 0.32 }}
                  className="flex items-baseline gap-4 border-b border-border-deep/60 py-3.5 text-2xl font-display font-medium text-white hover:text-turquoise-soft transition-colors focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="font-mono text-xs text-deep-muted tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-3 border-t border-border-deep pt-5">
              <p className="text-xs text-deep-muted">{addressFull}</p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackConversionEvent('whatsapp_handoff', {
                    cta_id: 'mobile_drawer_whatsapp',
                    section: 'header_mobile',
                  });
                  setMobileOpen(false);
                }}
                className={cn(buttonClasses({ variant: 'deep', size: 'lg' }), 'w-full')}
              >
                <MessageCircle className="h-4 w-4 text-turquoise" aria-hidden="true" />
                <span>Falar direto no WhatsApp</span>
              </a>

              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAdmin();
                  }}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-medium text-deep-muted hover:text-white hover:border-white/40 transition-colors cursor-pointer"
                >
                  <Lock className="h-3.5 w-3.5 text-turquoise-soft" aria-hidden="true" />
                  <span>{adminUnlocked ? 'Voltar ao Painel ADM' : 'Acessar Painel ADM'}</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
