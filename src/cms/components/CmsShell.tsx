import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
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
  Moon,
  Package,
  Palette,
  PenLine,
  Phone,
  Send,
  Settings,
  Stethoscope,
  Sun,
  UserCog,
  Video,
  X,
} from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/config/clinic';
import { CMS_MODULES, PLAN_META } from '@/src/cms/initialData';
import { useCmsTheme } from '@/src/cms/theme/CmsThemeContext';
import type { ModuleId, PlanTier, ToastItem } from '@/src/cms/types';
import { cn } from '@/src/lib/cn';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { Butterfly } from '@/src/components/motion/Butterfly';
import { CmsModal } from '@/src/cms/components/CmsModal';

interface CmsShellProps {
  plan: PlanTier;
  activeModule: ModuleId;
  canGoBack: boolean;
  pendingCount: number;
  toasts: ToastItem[];
  onDismissToast: (id: string) => void;
  onSelectPlan: (plan: PlanTier) => void;
  onSelectModule: (moduleId: ModuleId) => void;
  onGoBack: () => void;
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
  appearance: Palette,
  profile: UserCog,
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
  canGoBack,
  pendingCount,
  toasts,
  onDismissToast,
  onSelectPlan,
  onSelectModule,
  onGoBack,
  onPublishNow,
  onOpenFullSite,
  children,
}: CmsShellProps) {
  const { theme: cmsTheme, toggleTheme } = useCmsTheme();
  const reducedMotion = usePrefersReducedMotion();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  const gerenciamentoModules = CMS_MODULES.filter((m) => m.group === 'gerenciamento');
  const configuracoesModules = CMS_MODULES.filter((m) => m.group === 'configuracoes');
  const premiumModules = CMS_MODULES.filter((m) => m.group === 'premium');
  const currentModule =
    CMS_MODULES.find((m) => m.id === activeModule) ?? CMS_MODULES[0];

  const handleNavClick = (id: ModuleId) => {
    onSelectModule(id);
    setMobileMenuOpen(false);
  };

  const renderNavItem = (
    mod: (typeof CMS_MODULES)[number],
    isCompact: boolean,
    accent: 'turquoise' | 'rose' = 'turquoise',
  ) => {
    const Icon = MODULE_ICONS[mod.id];
    const active = activeModule === mod.id;

    return (
      <button
        key={mod.id}
        type="button"
        onClick={() => handleNavClick(mod.id)}
        title={isCompact ? mod.label : undefined}
        className={cn(
          'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-turquoise',
          isCompact && 'justify-center px-2',
          active
            ? accent === 'rose'
              ? 'bg-rose-soft/35 text-ink font-semibold'
              : 'bg-turquoise-soft/45 text-ink font-semibold'
            : 'text-muted font-medium hover:bg-[#f4f6f7] hover:text-ink',
        )}
      >
        <Icon
          className={cn(
            'h-4 w-4 shrink-0 stroke-[1.75]',
            active
              ? accent === 'rose'
                ? 'text-rose'
                : 'text-turquoise'
              : 'text-muted/85',
          )}
          aria-hidden="true"
        />
        {!isCompact && <span className="truncate">{mod.label}</span>}
      </button>
    );
  };

  const themeActionLabel =
    cmsTheme === 'light' ? 'Alternar para tema escuro' : 'Alternar para tema claro';

  const renderSidebarContent = (isCompact: boolean) => (
    <div
      data-cms-sidebar
      className="flex h-full flex-col justify-between bg-white text-ink"
    >
      {/* Cabeçalho discreto da marca */}
      <div>
        <div className="h-14 px-3.5 border-b border-border-subtle flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => handleNavClick('overview')}
            className={cn(
              'flex items-center gap-2.5 min-w-0 rounded-lg px-1 py-1 hover:bg-[#f6f8f9] transition-colors cursor-pointer',
              isCompact && 'mx-auto',
            )}
            title="Fisio Life · Visão geral"
          >
            <img
              src={CLINIC_CONFIG.assets.logo}
              alt="Logotipo Fisio Life"
              referrerPolicy="no-referrer"
              className="h-7 w-7 shrink-0 rounded-md bg-white object-contain border border-border-subtle"
            />
            {!isCompact && (
              <div className="text-left min-w-0">
                <p className="text-sm font-semibold tracking-tight leading-none text-ink truncate">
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
              className="hidden lg:inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted hover:bg-[#f4f6f7] hover:text-ink transition-colors cursor-pointer"
            >
              <ChevronsLeft className="h-4 w-4 stroke-[1.75]" />
            </button>
          )}
        </div>

        {isCompact && (
          <div className="hidden lg:flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Expandir barra lateral"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted hover:bg-[#f4f6f7] hover:text-ink transition-colors cursor-pointer"
            >
              <ChevronsRight className="h-4 w-4 stroke-[1.75]" />
            </button>
          </div>
        )}
      </div>

      {/* Menu agrupado minimalista */}
      <nav
        aria-label="Navegação do painel"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
      >
        <div className="space-y-0.5">
          {!isCompact && (
            <p className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted/75">
              Gerenciamento
            </p>
          )}
          {gerenciamentoModules.map((mod) => renderNavItem(mod, isCompact, 'turquoise'))}
        </div>

        <div className="space-y-0.5 pt-2 border-t border-border-subtle/70">
          {!isCompact && (
            <p className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted/75">
              Configurações
            </p>
          )}
          {configuracoesModules.map((mod) => renderNavItem(mod, isCompact, 'turquoise'))}
        </div>

        {plan === 'premium' && (
          <div className="space-y-0.5 pt-2 border-t border-border-subtle/70">
            {!isCompact && (
              <div className="flex items-center justify-between px-2.5 pb-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-rose">
                  Recursos Premium
                </span>
                <Crown className="h-3 w-3 text-rose" aria-hidden="true" />
              </div>
            )}
            {premiumModules.map((mod) => renderNavItem(mod, isCompact, 'rose'))}
          </div>
        )}
      </nav>

      {/* Rodapé discreto com comparador de planos + acesso rápido ao site */}
      <div className="border-t border-border-subtle p-3 space-y-2">
        {!isCompact && (
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 py-2 text-left hover:bg-[#f3f5f7] transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-ink">
                {PLAN_META[plan].name}
              </span>
              <span
                className={cn(
                  'font-mono text-[11px] font-medium tabular-nums',
                  plan === 'premium' ? 'text-rose' : 'text-turquoise',
                )}
              >
                {PLAN_META[plan].priceLabel}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-muted">
              {plan === 'profissional' ? 'Comparar ou testar Premium' : 'Alterar plano demonstrado'}
            </p>
          </button>
        )}

        <button
          type="button"
          onClick={toggleTheme}
          title={themeActionLabel}
          aria-label={themeActionLabel}
          className={cn(
            'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-muted hover:bg-[#f4f6f7] hover:text-ink active:scale-[0.98] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise',
            isCompact && 'justify-center px-2',
          )}
        >
          {cmsTheme === 'light' ? (
            <Sun className="h-3.5 w-3.5 text-turquoise shrink-0" aria-hidden="true" />
          ) : (
            <Moon className="h-3.5 w-3.5 text-turquoise shrink-0" aria-hidden="true" />
          )}
          {!isCompact && (
            <span className="truncate">
              {cmsTheme === 'light' ? 'Tema claro ativo' : 'Tema escuro ativo'}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onOpenFullSite();
          }}
          title="Voltar ao site público"
          className={cn(
            'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-muted hover:bg-[#f4f6f7] hover:text-ink transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise',
            isCompact && 'justify-center px-2',
          )}
        >
          <ArrowLeft className="h-3.5 w-3.5 text-turquoise shrink-0" aria-hidden="true" />
          {!isCompact && <span className="truncate">Voltar ao site</span>}
        </button>

        <div
          className={cn(
            'flex items-center gap-2 px-2 pt-1',
            isCompact && 'justify-center',
          )}
        >
          <div className="shrink-0" aria-hidden="true">
            <Butterfly
              size={18}
              flapSpeed={1.1}
              variant={cmsTheme === 'dark' ? 'light' : 'brand'}
              intensity="gentle"
              paused={reducedMotion}
            />
          </div>
          {!isCompact && (
            <p className="text-[11px] text-muted truncate">
              Demonstração local
            </p>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div
      data-cms-root
      data-cms-theme={cmsTheme}
      className="min-h-screen bg-[#f9fafb] text-ink flex flex-col lg:flex-row overflow-x-clip"
    >
      {/* Sidebar Desktop Minimalista */}
      <aside
        data-cms-sidebar-shell
        className={cn(
          'hidden lg:block lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-border-subtle',
          collapsed ? 'lg:w-[72px]' : 'lg:w-[244px]',
        )}
      >
        {renderSidebarContent(collapsed)}
      </aside>

      {/* Drawer Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              data-cms-modal-backdrop
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#18343b]/45"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-[264px] max-w-[85vw] h-full border-r border-border-subtle bg-white"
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

      {/* Área Principal */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Minimalista */}
        <header
          data-cms-topbar
          className="sticky top-0 z-30 h-auto min-h-14 border-b border-border-subtle bg-white/95 backdrop-blur-xs px-4 py-2.5 sm:px-8"
        >
          <div className="mx-auto max-w-[1260px] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Abrir navegação"
                className="inline-flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-white text-ink hover:bg-[#f6f8f9]"
              >
                <Menu className="h-4 w-4" />
              </button>

              {canGoBack && (
                <button
                  type="button"
                  onClick={onGoBack}
                  aria-label="Voltar para a tela anterior do painel"
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-border-subtle bg-white px-2.5 text-xs font-medium text-ink hover:bg-[#f6f8f9] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-turquoise" aria-hidden="true" />
                  <span className="hidden xs:inline">Voltar</span>
                </button>
              )}

              <div className="flex items-center gap-2.5 min-w-0">
                <h1 className="text-sm sm:text-base font-semibold tracking-tight text-ink truncate">
                  {currentModule.label}
                </h1>
                <span className="hidden md:inline text-border-strong">·</span>
                <span className="hidden md:inline text-xs text-muted truncate">
                  Fisio Life
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Status discreto de publicação */}
              <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-muted pr-1">
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    pendingCount > 0 ? 'bg-rose' : 'bg-turquoise',
                  )}
                  aria-hidden="true"
                />
                {pendingCount > 0 ? (
                  <span className="tabular-nums">
                    {pendingCount} {pendingCount === 1 ? 'alteração' : 'alterações'}
                  </span>
                ) : (
                  <span>Publicado</span>
                )}
              </span>

              {/* Seletor compacto de plano */}
              <div
                role="group"
                aria-label="Alternar plano"
                className="hidden sm:inline-flex items-center rounded-lg border border-border-subtle bg-[#f7f8fa] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectPlan('profissional')}
                  aria-pressed={plan === 'profissional'}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap',
                    plan === 'profissional'
                      ? 'bg-white text-ink shadow-[0_1px_2px_rgba(17,42,54,0.06)]'
                      : 'text-muted hover:text-ink',
                  )}
                >
                  Profissional
                </button>
                <button
                  type="button"
                  onClick={() => onSelectPlan('premium')}
                  aria-pressed={plan === 'premium'}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap',
                    plan === 'premium'
                      ? 'bg-white text-rose shadow-[0_1px_2px_rgba(17,42,54,0.06)]'
                      : 'text-muted hover:text-ink',
                  )}
                >
                  <Crown className="h-3 w-3" aria-hidden="true" />
                  <span>Premium</span>
                </button>
              </div>

              {/* Botão de alternância de tema com 1 clique (Sol = Claro, Lua = Escuro) */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={themeActionLabel}
                title={themeActionLabel}
                aria-pressed={cmsTheme === 'dark'}
                className="inline-flex h-9 w-9 sm:w-auto sm:px-2.5 items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-white text-xs font-medium text-ink hover:bg-[#f6f8f9] active:scale-[0.97] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {cmsTheme === 'light' ? (
                    <motion.span
                      key="sun"
                      initial={reducedMotion ? false : { opacity: 0, rotate: -45, scale: 0.8 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={reducedMotion ? undefined : { opacity: 0, rotate: 45, scale: 0.8 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="inline-flex items-center justify-center text-turquoise"
                    >
                      <Sun className="h-4 w-4 stroke-[1.9]" aria-hidden="true" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={reducedMotion ? false : { opacity: 0, rotate: 45, scale: 0.8 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={reducedMotion ? undefined : { opacity: 0, rotate: -45, scale: 0.8 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="inline-flex items-center justify-center text-turquoise"
                    >
                      <Moon className="h-4 w-4 stroke-[1.9]" aria-hidden="true" />
                    </motion.span>
                  )}
                </AnimatePresence>
                <span className="hidden xl:inline text-[11px] font-medium whitespace-nowrap">
                  {cmsTheme === 'light' ? 'Claro' : 'Escuro'}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenFullSite}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-white px-3 text-xs font-medium text-ink hover:bg-[#f6f8f9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5 text-turquoise" aria-hidden="true" />
                <span className="hidden sm:inline">Ver site</span>
                <span className="sm:hidden">Site</span>
              </button>

              <button
                type="button"
                onClick={onPublishNow}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-turquoise px-3 sm:px-3.5 text-xs font-semibold text-white hover:bg-turquoise-vivid transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Publicar</span>
                {pendingCount > 0 && (
                  <span className="font-mono tabular-nums text-[10px] opacity-90">
                    ({pendingCount})
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('profile')}
                aria-label="Perfil e acesso"
                title="Perfil e acesso"
                className={cn(
                  'hidden sm:inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold transition-colors cursor-pointer',
                  activeModule === 'profile'
                    ? 'border-turquoise bg-turquoise-soft/40 text-turquoise'
                    : 'border-border-subtle bg-white text-ink hover:bg-[#f6f8f9]',
                )}
              >
                FL
              </button>
            </div>
          </div>
        </header>

        {/* Área Interna */}
        <main className="flex-1 w-full min-w-0 mx-auto max-w-[1260px] px-4 py-6 sm:px-8 sm:py-8">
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
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.16 }}
              className={cn(
                'pointer-events-auto flex items-start gap-3 rounded-xl border p-3.5 shadow-sm bg-white',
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
        subtitle="Alterne entre Profissional e Premium para apresentar os recursos de cada versão."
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
                    ? 'border-rose/35 bg-rose-soft/10'
                    : 'border-border-subtle bg-[#fafbfc]',
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2 border-b border-border-subtle pb-3">
                    <div>
                      <h3 className="text-sm font-semibold text-ink">{meta.name}</h3>
                      <p className="mt-0.5 text-xs text-muted">{meta.summary}</p>
                    </div>
                    <span className="font-mono text-base font-semibold text-ink tabular-nums shrink-0">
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
