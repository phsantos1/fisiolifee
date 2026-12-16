import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  CMS_MODULES,
  PLAN_META,
  countPendingSections,
  createInitialCmsState,
  formatNowTimestamp,
} from '@/src/cms/initialData';
import type {
  CmsAppState,
  CmsDraft,
  CmsPublishableContent,
  ModuleId,
  PlanTier,
  ToastItem,
} from '@/src/cms/types';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { useLenis } from '@/src/hooks/useLenis';
import { ErrorBoundary } from '@/src/components/ui/ErrorBoundary';
import { CmsThemeProvider } from '@/src/cms/theme/CmsThemeContext';
import { CmsShell } from '@/src/cms/components/CmsShell';
import { PublicClinicWebsite } from '@/src/components/PublicClinicWebsite';
import { DashboardModule } from '@/src/cms/modules/DashboardModule';
import { SiteEditorModule } from '@/src/cms/modules/SiteEditorModule';
import { ContactModule, PhotosModule } from '@/src/cms/modules/CoreContentModules';
import { ServicesModule } from '@/src/cms/modules/ServicesModule';
import {
  AppearanceModule,
  ProfileAccessModule,
  SettingsModule,
} from '@/src/cms/modules/PreviewAndPublishModules';
import {
  CategoriesModule,
  ProductsModule,
  VideosModule,
} from '@/src/cms/modules/PremiumCatalogModules';
import {
  HistoryModule,
  LeadsModule,
  PagesModule,
  ReportsModule,
} from '@/src/cms/modules/PremiumOperationsModules';

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const [viewMode, setViewMode] = useState<'cms' | 'site'>('site');
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  useLenis(reducedMotion || viewMode !== 'site');

  const [state, setState] = useState<CmsAppState>(() => createInitialCmsState());
  const [activeModule, setActiveModule] = useState<ModuleId>('overview');
  const [moduleHistory, setModuleHistory] = useState<ModuleId[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [viewMode, activeModule]);

  const pushToast = useCallback(
    (type: ToastItem['type'], title: string, message: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, title, message }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    [],
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleSelectModule = useCallback(
    (nextModule: ModuleId) => {
      if (nextModule === activeModule) return;
      setModuleHistory((prev) => [...prev.slice(-15), activeModule]);
      setActiveModule(nextModule);
    },
    [activeModule],
  );

  const handleGoBack = useCallback(() => {
    if (moduleHistory.length > 0) {
      const prevModule = moduleHistory[moduleHistory.length - 1];
      setModuleHistory((prev) => prev.slice(0, -1));
      setActiveModule(prevModule);
      return;
    }
    if (activeModule !== 'overview') {
      setActiveModule('overview');
      return;
    }
    setViewMode('site');
  }, [activeModule, moduleHistory]);

  // Garante separação real dos planos ao trocar para Profissional
  useEffect(() => {
    const modDef = CMS_MODULES.find((m) => m.id === activeModule);
    if (state.plan === 'profissional' && modDef?.tier === 'premium') {
      setActiveModule('overview');
      setModuleHistory([]);
    }
  }, [state.plan, activeModule]);

  const handleSelectPlan = (nextPlan: PlanTier) => {
    if (nextPlan === state.plan) return;
    const modDef = CMS_MODULES.find((m) => m.id === activeModule);
    const shouldRedirect = nextPlan === 'profissional' && modDef?.tier === 'premium';

    setState((prev) => ({
      ...prev,
      plan: nextPlan,
    }));

    if (shouldRedirect) {
      setActiveModule('overview');
      setModuleHistory([]);
    }

    pushToast(
      'info',
      `${PLAN_META[nextPlan].name} (${PLAN_META[nextPlan].priceLabel})`,
      nextPlan === 'premium'
        ? 'Recursos extras liberados no menu e na prévia do site.'
        : 'Exibindo apenas os recursos do Plano Profissional.',
    );
  };

  const updateWorkingSection = <K extends keyof CmsPublishableContent>(
    key: K,
    value: CmsPublishableContent[K],
    moduleLabel: string,
    summary: string,
  ) => {
    const timestamp = formatNowTimestamp();
    setState((prev) => {
      const nextWorking: CmsPublishableContent = {
        ...prev.working,
        [key]: value,
      };
      return {
        ...prev,
        working: nextWorking,
        lastSavedAt: timestamp,
        history: [
          {
            id: `hist-${Date.now()}`,
            timestamp,
            moduleLabel,
            action: summary,
            author: 'Demonstração local',
            details: `Editado no ${PLAN_META[prev.plan].name}`,
            snapshot: structuredClone(nextWorking),
          },
          ...prev.history.slice(0, 39),
        ],
      };
    });
  };

  // Para digitação fluida no editor lado a lado sem gerar excesso de entradas repetidas no histórico
  const updateTextsLive = (nextTexts: CmsPublishableContent['texts'], summary: string) => {
    const timestamp = formatNowTimestamp();
    setState((prev) => ({
      ...prev,
      working: { ...prev.working, texts: nextTexts },
      lastSavedAt: timestamp,
      history:
        prev.history[0]?.moduleLabel === 'Editar site' &&
        prev.history[0]?.action === summary
          ? prev.history
          : [
              {
                id: `hist-${Date.now()}`,
                timestamp,
                moduleLabel: 'Editar site',
                action: summary,
                author: 'Demonstração local',
                details: `Editado no ${PLAN_META[prev.plan].name}`,
                snapshot: structuredClone({ ...prev.working, texts: nextTexts }),
              },
              ...prev.history.slice(0, 39),
            ],
    }));
  };

  const handlePublishNow = () => {
    const timestamp = formatNowTimestamp();
    setState((prev) => ({
      ...prev,
      published: structuredClone(prev.working),
      lastPublishedAt: timestamp,
      history: [
        {
          id: `hist-pub-${Date.now()}`,
          timestamp,
          moduleLabel: 'Publicação',
          action: 'Alterações publicadas na prévia',
          author: 'Demonstração local',
          details: `Publicado no ${PLAN_META[prev.plan].name}.`,
          snapshot: structuredClone(prev.working),
        },
        ...prev.history.slice(0, 39),
      ],
    }));
    pushToast(
      'success',
      'Prévia publicada',
      'Alterações aplicadas localmente no navegador (sem banco de dados real).',
    );
  };

  const handleSaveDraft = (name: string, note = 'Rascunho salvo no navegador.') => {
    const timestamp = formatNowTimestamp();
    setState((prev) => {
      const newDraft: CmsDraft = {
        id: `draft-${Date.now()}`,
        name,
        createdAt: timestamp,
        note,
        content: structuredClone(prev.working),
      };
      return {
        ...prev,
        drafts: [newDraft, ...prev.drafts],
        history: [
          {
            id: `hist-draft-${Date.now()}`,
            timestamp,
            moduleLabel: 'Rascunhos',
            action: `Rascunho "${name}" salvo`,
            author: 'Demonstração local',
            details: note,
          },
          ...prev.history.slice(0, 39),
        ],
      };
    });
    pushToast('success', 'Rascunho salvo', `"${name}" foi guardado na aba de Histórico.`);
  };

  const handleResetDemo = () => {
    const fresh = createInitialCmsState();
    setState((prev) => ({
      ...fresh,
      plan: prev.plan,
    }));
    setActiveModule('overview');
    pushToast(
      'info',
      'Demonstração restaurada',
      'Os textos, fotos e serviços voltaram para a versão inicial.',
    );
  };

  const pendingCount = useMemo(() => {
    const items = countPendingSections(state.working, state.published).filter((item) => {
      if (state.plan === 'profissional') {
        return [
          'Textos do site',
          'Fotos',
          'Serviços',
          'Banners',
          'Contato e endereço',
          'Redes sociais',
          'Aparência visual',
        ].includes(item.section);
      }
      return true;
    });
    return items.filter((i) => i.changed).length;
  }, [state.working, state.published, state.plan]);

  const handleEnterCms = useCallback(
    (selectedPlan?: PlanTier) => {
      if (selectedPlan && selectedPlan !== state.plan) {
        setState((prev) => ({
          ...prev,
          plan: selectedPlan,
        }));
      }
      setAdminUnlocked(true);
      setViewMode('cms');
      pushToast(
        'info',
        'Painel Administrativo aberto',
        'Modo de demonstração local ativo. Use "Ver site" para conferir as alterações no site.',
      );
    },
    [pushToast, state.plan],
  );

  const handleLeadCaptured = useCallback(
    (leadInput: {
      name: string;
      phone: string;
      serviceName: string;
      preferredDate: string;
      preferredTime: string;
      message: string;
    }) => {
      const timestamp = formatNowTimestamp();
      setState((prev) => ({
        ...prev,
        leads: [
          {
            id: `lead-${Date.now()}`,
            name: leadInput.name,
            phone: leadInput.phone,
            serviceName: leadInput.serviceName,
            preferredDate: leadInput.preferredDate,
            preferredTime: leadInput.preferredTime,
            message: leadInput.message,
            status: 'Novo',
            internalNote: 'Solicitação registrada via formulário do site (demonstração local).',
            createdAt: timestamp,
            isDemoExample: false,
          },
          ...prev.leads,
        ],
      }));
    },
    [],
  );

  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary fallbackTitle="Não foi possível carregar o site da Fisio Life">
        {viewMode === 'site' ? (
          <PublicClinicWebsite
            state={state}
            adminUnlocked={adminUnlocked}
            onEnterCms={handleEnterCms}
            onLeadCaptured={handleLeadCaptured}
          />
        ) : (
          <CmsThemeProvider>
            <CmsShell
              plan={state.plan}
              activeModule={activeModule}
              canGoBack={activeModule !== 'overview' || moduleHistory.length > 0}
              pendingCount={pendingCount}
              toasts={toasts}
              onDismissToast={dismissToast}
              onSelectPlan={handleSelectPlan}
              onSelectModule={handleSelectModule}
              onGoBack={handleGoBack}
              onPublishNow={handlePublishNow}
              onOpenFullSite={() => setViewMode('site')}
            >
              {activeModule === 'overview' && (
                <DashboardModule
                  state={state}
                  pendingCount={pendingCount}
                  onNavigate={handleSelectModule}
                  onSwitchPlan={handleSelectPlan}
                  onOpenFullSite={() => setViewMode('site')}
                />
              )}

            {activeModule === 'editor' && (
              <SiteEditorModule
                state={state}
                onUpdateTexts={updateTextsLive}
                onUpdateBanners={(next, summary) =>
                  updateWorkingSection('banners', next, 'Editar site', summary)
                }
                onNavigate={handleSelectModule}
                onPublishNow={handlePublishNow}
                onOpenFullSite={() => setViewMode('site')}
                onNotify={pushToast}
              />
            )}

            {activeModule === 'photos' && (
              <PhotosModule
                photos={state.working.photos}
                onChange={(next, summary) =>
                  updateWorkingSection('photos', next, 'Fotos e imagens', summary)
                }
                onNotify={pushToast}
              />
            )}

            {activeModule === 'services' && (
              <ServicesModule
                services={state.working.services}
                categories={state.working.categories}
                onChange={(next, summary) =>
                  updateWorkingSection('services', next, 'Serviços', summary)
                }
                onNotify={pushToast}
              />
            )}

            {activeModule === 'contact' && (
              <ContactModule
                contact={state.working.contact}
                socials={state.working.socials}
                onChangeContact={(next, summary) =>
                  updateWorkingSection('contact', next, 'Contato', summary)
                }
                onChangeSocials={(next, summary) =>
                  updateWorkingSection('socials', next, 'Contato', summary)
                }
                onNotify={pushToast}
              />
            )}

            {activeModule === 'settings' && (
              <SettingsModule
                plan={state.plan}
                state={state}
                onPublish={handlePublishNow}
                onResetDemo={handleResetDemo}
                onOpenFullSite={() => setViewMode('site')}
              />
            )}

            {activeModule === 'appearance' && (
              <AppearanceModule
                appearance={state.working.appearance}
                onChange={(next, summary) =>
                  updateWorkingSection('appearance', next, 'Aparência', summary)
                }
                onNotify={pushToast}
              />
            )}

            {activeModule === 'profile' && (
              <ProfileAccessModule
                plan={state.plan}
                onSelectPlan={handleSelectPlan}
                onOpenFullSite={() => setViewMode('site')}
              />
            )}

            {/* MÓDULOS EXCLUSIVOS PREMIUM */}
            {state.plan === 'premium' && activeModule === 'products' && (
              <ProductsModule
                products={state.working.products}
                categories={state.working.categories}
                onChange={(next, summary) =>
                  updateWorkingSection('products', next, 'Produtos', summary)
                }
                onNotify={pushToast}
              />
            )}

            {state.plan === 'premium' && activeModule === 'categories' && (
              <CategoriesModule
                categories={state.working.categories}
                services={state.working.services}
                products={state.working.products}
                videos={state.working.videos}
                onChange={(next, summary) =>
                  updateWorkingSection('categories', next, 'Categorias', summary)
                }
                onNotify={pushToast}
              />
            )}

            {state.plan === 'premium' && activeModule === 'videos' && (
              <VideosModule
                videos={state.working.videos}
                categories={state.working.categories}
                onChange={(next, summary) =>
                  updateWorkingSection('videos', next, 'Vídeos', summary)
                }
                onNotify={pushToast}
              />
            )}

            {state.plan === 'premium' && activeModule === 'pages' && (
              <PagesModule
                pages={state.working.pages}
                onChange={(next, summary) =>
                  updateWorkingSection('pages', next, 'Páginas', summary)
                }
                onNotify={pushToast}
              />
            )}

            {state.plan === 'premium' && activeModule === 'leads' && (
              <LeadsModule
                leads={state.leads}
                onChange={(nextLeads, summary) => {
                  const timestamp = formatNowTimestamp();
                  setState((prev) => ({
                    ...prev,
                    leads: nextLeads,
                    history: [
                      {
                        id: `hist-lead-${Date.now()}`,
                        timestamp,
                        moduleLabel: 'Mensagens',
                        action: summary,
                        author: 'Demonstração local',
                        details: 'Atualização de exemplo demonstrativo.',
                      },
                      ...prev.history.slice(0, 39),
                    ],
                  }));
                }}
                onNotify={pushToast}
              />
            )}

            {state.plan === 'premium' && activeModule === 'history' && (
              <HistoryModule
                history={state.history}
                drafts={state.drafts}
                onRestoreSnapshot={(snapshot, label) => {
                  const timestamp = formatNowTimestamp();
                  setState((prev) => ({
                    ...prev,
                    working: structuredClone(snapshot),
                    history: [
                      {
                        id: `hist-rest-${Date.now()}`,
                        timestamp,
                        moduleLabel: 'Histórico',
                        action: `Versão de ${label} restaurada`,
                        author: 'Demonstração local',
                        details: 'Conteúdo retornado ao editor.',
                      },
                      ...prev.history.slice(0, 39),
                    ],
                  }));
                  pushToast(
                    'success',
                    'Versão restaurada',
                    `O editor voltou para a versão de ${label}.`,
                  );
                }}
                onSaveCurrentAsDraft={handleSaveDraft}
                onLoadDraft={(draft) => {
                  const timestamp = formatNowTimestamp();
                  setState((prev) => ({
                    ...prev,
                    working: structuredClone(draft.content),
                    history: [
                      {
                        id: `hist-load-${Date.now()}`,
                        timestamp,
                        moduleLabel: 'Rascunhos',
                        action: `Rascunho "${draft.name}" carregado`,
                        author: 'Demonstração local',
                        details: 'Aplicado ao editor atual.',
                      },
                      ...prev.history.slice(0, 39),
                    ],
                  }));
                  pushToast(
                    'success',
                    'Rascunho carregado',
                    `"${draft.name}" pronto para editar ou publicar.`,
                  );
                }}
                onDeleteDraft={(id) => {
                  setState((prev) => ({
                    ...prev,
                    drafts: prev.drafts.filter((d) => d.id !== id),
                  }));
                  pushToast('info', 'Rascunho removido', 'Lista atualizada.');
                }}
              />
            )}

            {state.plan === 'premium' && activeModule === 'reports' && (
              <ReportsModule onNotify={pushToast} />
            )}
            </CmsShell>
          </CmsThemeProvider>
        )}
      </ErrorBoundary>
    </MotionConfig>
  );
}
