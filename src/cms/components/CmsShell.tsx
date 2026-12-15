import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  ChevronsLeft,
  ChevronsRight,
  Crown,
  ExternalLink,
  FolderTree,
  History,
  Image,
  Info,
  Layers,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Package,
  PenLine,
  Phone,
  Send,
  Settings,
  Stethoscope,
  Video,
  X,
} from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/config/clinic';
import { CMS_MODULES, PLAN_META } from '@/src/cms/initialData';
import type { ModuleId, PlanTier, ToastItem } from '@/src/cms/types';
import { cn } from '@/src/lib/cn';
import { Butterfly } from '@/src/components/motion/Butterfly';
import { CmsModal } from '@/src/cms/components/CmsModal';

interface CmsShellProps {
  plan: PlanTier;
  activeModule: ModuleId;
  pendingCount: number;
  toasts: ToastItem[];
  onDismissToast: (id: string) => void;
  onSelectPlan: (plan: PlanTier) => void;
  onSelectModule: (moduleId: ModuleId) => void;
  onPublishNow: () => void;
  onOpenFullSite: () => void;
  children: ReactNode;
}

const MODULE_ICONS: Record<ModuleId, typeof LayoutDashboard> = {
  overview: LayoutDashboard,
  editor: PenLine,
  photos: Image,
  services: Stethoscope,
  contact: Phone,
  settings: Settings,
  products: Package,
  categories: FolderTree,
  videos: Video,
  pages: Layers,
  leads: MessageSquare,
  history: History,
  reports: BarChart3,
};

export function CmsShell({
  plan,
  activeModule,
  pendingCount,
  toasts,
  onDismissToast,
  onSelectPlan,
  onSelectModule,
  onPublishNow,
  onOpenFullSite,
  children,
}: CmsShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  const primaryModules = CMS_MODULES.filter((m) => m.tier === 'profissional');
  const premiumModules = CMS_MODULES.filter((m) => m.tier === 'premium');
  const currentModule =
    CMS_MODULES.find((m) => m.id === activeModule) ?? CMS_MODULES[0];

  const handleNavClick = (id: ModuleId) => {
    onSelectModule(id);
    setMobileMenuOpen(false);
  };

  const renderSidebarContent = (isCompact: boolean) => (
    <div className="flex h-full flex-col justify-between bg-[#f3ede6] text-ink">
      {/* Cabeçalho compacto da marca na Sidebar */}
      <div className="px-3.5 pt-4 pb-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
          className={cn(
            'flex items-center gap-2.5 min-w-0 rounded-lg px-1.5 py-1 hover:bg-white/60 transition-colors cursor-pointer',
            isCompact && 'mx-auto',
          )}
          title="Fisio Life · Visão geral"
        >
          <img
            src={CLINIC_CONFIG.assets.logo}
            alt="Logotipo Fisio Life"
            referrerPolicy="no-referrer"
            className="h-8 w-8 shrink-0 rounded-md bg-white p-0.5 object-contain border border-border-subtle"
          />
          {!isCompact && (
            <div className="text-left min-w-0">
              <p className="font-display text-lg font-semibold leading-none text-ink truncate">
                Fisio Life
              </p>
              <p className="mt-0.5 text-[11px] text-muted truncate">Formiga, MG</p>
            </div>
          )}
        </button>

        {!isCompact && (
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Recolher barra lateral"
            className="hidden lg:inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted hover:bg-white/80 hover:text-ink transition-colors cursor-pointer"
          >
            <ChevronsLeft className="h-4 w-4" />
          </button>
        )}
      </div>

      {isCompact && (
        <div className="hidden lg:flex justify-center pb-1">
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            aria-label="Expandir barra lateral"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted hover:bg-white/80 hover:text-ink transition-colors cursor-pointer"
          >
            <ChevronsRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Menu de Navegação */}
      <nav
        aria-label="Navegação do painel"
        className="flex-1 overflow-y-auto px-3 py-3 space-y-5"
      >
        <div className="space-y-1">
          {primaryModules.map((mod) => {
            const Icon = MODULE_ICONS[mod.id];
            const active = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleNavClick(mod.id)}
                title={isCompact ? mod.label : undefined}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-turquoise',
                  isCompact && 'justify-center px-2',
                  active
                    ? 'bg-white text-ink font-semibold shadow-[0_1px_2px_rgba(17,42,54,0.06)] border border-border-subtle'
                    : 'text-muted font-medium hover:bg-white/60 hover:text-ink border border-transparent',
                )}
              >
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0',
                    active ? 'text-turquoise' : 'text-muted',
                  )}
                  aria-hidden="true"
                />
                {!isCompact && <span className="truncate">{mod.label}</span>}
              </button>
            );
          })}
        </div>

        {/* Grupo Exclusivo Premium */}
        {plan === 'premium' && (
          <div className="space-y-1 border-t border-border-subtle pt-4">
            {!isCompact && (
              <div className="flex items-center justify-between px-3 pb-1.5">
                <span className="text-[11px] font-medium text-rose">
                  Recursos Premium
                </span>
                <Crown className="h-3.5 w-3.5 text-rose" aria-hidden="true" />
              </div>
            )}

            {premiumModules.map((mod) => {
              const Icon = MODULE_ICONS[mod.id];
              const active = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleNavClick(mod.id)}
                  title={isCompact ? mod.label : undefined}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-turquoise',
                    isCompact && 'justify-center px-2',
                    active
                      ? 'bg-white text-ink font-semibold shadow-[0_1px_2px_rgba(17,42,54,0.06)] border border-rose/30'
                      : 'text-muted font-medium hover:bg-white/60 hover:text-ink border border-transparent',
                  )}
                >
                  <Icon
                    className={cn(
                      'h-4 w-4 shrink-0',
                      active ? 'text-rose' : 'text-muted',
                    )}
                    aria-hidden="true"
                  />
                  {!isCompact && <span className="truncate">{mod.label}</span>}
                </button>
              );
            })}
          </div>
        )}
      </nav>

      {/* Rodapé suave com assinatura da marca + comparativo de planos */}
      <div className="border-t border-border-subtle p-3 space-y-2.5">
        {!isCompact && (
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="w-full rounded-lg border border-border-subtle bg-white/80 px-3 py-2 text-left hover:bg-white transition-colors cursor-pointer space-y-0.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink">
                {PLAN_META[plan].shortName}
              </span>
              <span className="font-mono text-[11px] font-medium text-turquoise tabular-nums">
                {PLAN_META[plan].priceLabel}
              </span>
            </div>
            <p className="text-[11px] text-muted">Comparar planos</p>
          </button>
        )}

        <div
          className={cn(
            'flex items-center gap-2.5 px-1.5 py-1',
            isCompact && 'justify-center',
          )}
        >
          <div className="shrink-0" aria-hidden="true">
            <Butterfly size={22} flapSpeed={1.1} variant="brand" intensity="gentle" />
          </div>
          {!isCompact && (
            <div className="min-w-0">
              <p className="text-xs font-medium text-ink truncate">Painel demonstrativo</p>
              <p className="text-[11px] text-muted truncate">Salvo apenas no navegador</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col lg:flex-row">
      {/* Sidebar Desktop Clara e Compacta */}
      <aside
        className={cn(
          'hidden lg:block lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-border-subtle transition-[width] duration-200',
          collapsed ? 'lg:w-[76px]' : 'lg:w-[240px]',
        )}
      >
        {renderSidebarContent(collapsed)}
      </aside>

      {/* Drawer Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#112a36]/35"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-[264px] max-w-[85vw] h-full shadow-xl border-r border-border-subtle"
            >
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar menu"
                className="absolute top-3.5 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
              {renderSidebarContent(false)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Área de Conteúdo Principal */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Cabeçalho Minimalista e Funcional */}
        <header className="sticky top-0 z-30 border-b border-border-subtle bg-canvas/95 backdrop-blur-xs px-5 py-3.5 sm:px-8">
          <div className="mx-auto max-w-[1280px] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Abrir navegação"
                className="inline-flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-white text-ink hover:bg-surface"
              >
                <Menu className="h-4 w-4" />
              </button>

              <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-ink truncate">
                {currentModule.label}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {/* Seletor de Planos claro e direto */}
              <div
                role="group"
                aria-label="Alternar plano demonstrado"
                className="inline-flex items-center rounded-lg border border-border-subtle bg-white p-1 shadow-[0_1px_2px_rgba(17,42,54,0.03)]"
              >
                <button
                  type="button"
                  onClick={() => onSelectPlan('profissional')}
                  aria-pressed={plan === 'profissional'}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors',
                    plan === 'profissional'
                      ? 'bg-turquoise text-white'
                      : 'text-muted hover:text-ink',
                  )}
                >
                  <span>Profissional</span>
                  <span className="font-mono tabular-nums opacity-90">R$ 997</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectPlan('premium')}
                  aria-pressed={plan === 'premium'}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors',
                    plan === 'premium'
                      ? 'bg-rose text-white'
                      : 'text-muted hover:text-ink',
                  )}
                >
                  <Crown className="h-3 w-3" aria-hidden="true" />
                  <span>Premium</span>
                  <span className="font-mono tabular-nums opacity-90">R$ 1.497</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenFullSite}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-white px-3.5 py-1.5 text-xs font-medium text-ink hover:bg-surface transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5 text-turquoise" aria-hidden="true" />
                <span>Ver site</span>
              </button>

              <button
                type="button"
                onClick={onPublishNow}
                className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-turquoise px-4 py-1.5 text-xs font-semibold text-white hover:bg-turquoise-vivid transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Publicar</span>
                {pendingCount > 0 && (
                  <span className="font-mono tabular-nums rounded bg-white/25 px-1.5 py-0.5 text-[10px]">
                    {pendingCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Área Interna com Espaçamento Generoso */}
        <main className="flex-1 w-full mx-auto max-w-[1280px] px-5 py-7 sm:px-8 sm:py-9">
          {children}
        </main>
      </div>

      {/* Notificações discretas */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.16 }}
              className={cn(
                'pointer-events-auto flex items-start gap-3 rounded-xl border p-3.5 shadow-md bg-white',
                toast.type === 'success' && 'border-emerald-600/30',
                toast.type === 'error' && 'border-rose/50',
                toast.type === 'info' && 'border-turquoise/35',
              )}
            >
              {toast.type === 'success' && (
                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
              )}
              {toast.type === 'error' && (
                <AlertCircle className="h-4 w-4 text-rose shrink-0 mt-0.5" />
              )}
              {toast.type === 'info' && (
                <Info className="h-4 w-4 text-turquoise shrink-0 mt-0.5" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-ink">{toast.title}</p>
                <p className="mt-0.5 text-xs text-muted leading-relaxed">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={() => onDismissToast(toast.id)}
                aria-label="Fechar aviso"
                className="text-muted hover:text-ink p-0.5 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modal Comparativo dos Planos */}
      <CmsModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title="Comparar planos da Fisio Life"
        subtitle="Alterne entre as duas versões para mostrar ao cliente o que muda em cada plano."
        size="xl"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {(['profissional', 'premium'] as const).map((tier) => {
            const meta = PLAN_META[tier];
            const isActive = plan === tier;
            return (
              <div
                key={tier}
                className={cn(
                  'rounded-xl border p-5 flex flex-col justify-between gap-5',
                  tier === 'premium'
                    ? 'border-rose/35 bg-rose-soft/15'
                    : 'border-border-subtle bg-canvas/70',
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2 border-b border-border-subtle pb-3">
                    <div>
                      <h3 className="text-base font-semibold text-ink">{meta.name}</h3>
                      <p className="mt-0.5 text-xs text-muted">{meta.summary}</p>
                    </div>
                    <span className="font-mono text-lg font-semibold text-ink tabular-nums shrink-0">
                      {meta.priceLabel}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {meta.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-ink">
                        <CheckCircle2
                          className={cn(
                            'h-4 w-4 shrink-0 mt-0.5',
                            tier === 'premium' ? 'text-rose' : 'text-turquoise',
                          )}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSelectPlan(tier);
                    setCompareOpen(false);
                  }}
                  className={cn(
                    'w-full rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer',
                    isActive
                      ? 'border border-border-strong bg-white text-ink'
                      : tier === 'premium'
                        ? 'bg-rose text-white hover:opacity-95'
                        : 'bg-turquoise text-white hover:bg-turquoise-vivid',
                  )}
                >
                  {isActive ? 'Plano selecionado no momento' : `Ativar ${meta.shortName}`}
                </button>
              </div>
            );
          })}
        </div>
      </CmsModal>
    </div>
  );
}
