import { useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Monitor,
  Pencil,
  Plus,
  RotateCcw,
  Send,
  Smartphone,
  Trash2,
} from 'lucide-react';
import { formatBrlFromCents } from '@/src/cms/initialData';
import type {
  BannerTone,
  CmsAppState,
  CmsBanner,
  CmsTexts,
  ModuleId,
} from '@/src/cms/types';
import { cn } from '@/src/lib/cn';
import { CmsModal, ConfirmDialog } from '@/src/cms/components/CmsModal';

interface SiteEditorModuleProps {
  state: CmsAppState;
  onUpdateTexts: (next: CmsTexts, summary: string) => void;
  onUpdateBanners: (next: CmsBanner[], summary: string) => void;
  onNavigate: (moduleId: ModuleId) => void;
  onPublishNow: () => void;
  onOpenFullSite: () => void;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

type EditorTab = 'texts' | 'institutional' | 'banners' | 'links';

export function SiteEditorModule({
  state,
  onUpdateTexts,
  onUpdateBanners,
  onNavigate,
  onPublishNow,
  onOpenFullSite,
  onNotify,
}: SiteEditorModuleProps) {
  const [tab, setTab] = useState<EditorTab>('texts');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  const texts = state.working.texts;
  const banners = state.working.banners;
  const activeServices = state.working.services.filter((s) => s.active);
  const visiblePhotos = state.working.photos.filter((p) => p.visible);
  const activeProducts = state.working.products.filter((p) => p.active);

  // Modal de banners + confirmação de remoção
  const [bannerModalOpen, setBannerModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<CmsBanner | null>(null);
  const [pendingDeleteBanner, setPendingDeleteBanner] = useState<CmsBanner | null>(null);
  const [bTitle, setBTitle] = useState('');
  const [bSubtitle, setBSubtitle] = useState('');
  const [bCta, setBCta] = useState('Agendar horário');
  const [bTarget, setBTarget] = useState('#agendamento');
  const [bTone, setBTone] = useState<BannerTone>('turquoise');
  const [bPlacement, setBPlacement] = useState<CmsBanner['placement']>('Topo do site');

  const patchTexts = (partial: Partial<CmsTexts>, label: string) => {
    onUpdateTexts({ ...texts, ...partial }, label);
  };

  const openBannerModal = (banner?: CmsBanner) => {
    if (banner) {
      setEditingBanner(banner);
      setBTitle(banner.title);
      setBSubtitle(banner.subtitle);
      setBCta(banner.ctaLabel);
      setBTarget(banner.ctaTarget || '#agendamento');
      setBTone(banner.tone);
      setBPlacement(banner.placement);
    } else {
      setEditingBanner(null);
      setBTitle('');
      setBSubtitle('');
      setBCta('Agendar horário');
      setBTarget('#agendamento');
      setBTone('turquoise');
      setBPlacement('Topo do site');
    }
    setBannerModalOpen(true);
  };

  const handleSaveBanner = (e: FormEvent) => {
    e.preventDefault();
    if (!bTitle.trim()) {
      onNotify('error', 'Título necessário', 'Escreva uma frase curta para o aviso.');
      return;
    }

    if (editingBanner) {
      onUpdateBanners(
        banners.map((b) =>
          b.id === editingBanner.id
            ? {
                ...b,
                title: bTitle.trim(),
                subtitle: bSubtitle.trim(),
                ctaLabel: bCta.trim() || 'Saiba mais',
                ctaTarget: bTarget.trim() || '#agendamento',
                tone: bTone,
                placement: bPlacement,
              }
            : b,
        ),
        `Aviso "${bTitle.trim()}" atualizado.`,
      );
      onNotify('success', 'Aviso atualizado', 'Alteração já aparece na prévia ao lado.');
    } else {
      const created: CmsBanner = {
        id: `ban-${Date.now()}`,
        title: bTitle.trim(),
        subtitle: bSubtitle.trim() || 'Atendimento individual em Formiga–MG.',
        ctaLabel: bCta.trim() || 'Saiba mais',
        ctaTarget: bTarget.trim() || '#agendamento',
        tone: bTone,
        active: true,
        placement: bPlacement,
      };
      onUpdateBanners([created, ...banners], `Novo aviso "${created.title}" adicionado.`);
      onNotify('success', 'Aviso adicionado', 'O aviso já aparece na prévia do site.');
    }
    setBannerModalOpen(false);
  };

  const moveBanner = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= banners.length) return;
    const next = [...banners];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    onUpdateBanners(next, `Ordem de "${item.title}" ajustada.`);
  };

  const activeTopBanners = banners.filter((b) => b.active && b.placement === 'Topo do site');

  return (
    <div className="space-y-6">
      {/* Cabeçalho limpo da área de edição */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Editar site</h2>
          <p className="text-xs text-muted">
            Edite textos, avisos e chamadas à esquerda e confira o resultado em tempo real ao lado.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onUpdateTexts(state.published.texts, 'Textos revertidos para a versão publicada.');
              onNotify('info', 'Alterações desfeitas', 'Os textos voltaram à última versão publicada.');
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-white px-3 text-xs font-medium text-ink hover:bg-[#f6f8f9] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-muted" />
            <span>Desfazer textos</span>
          </button>

          <button
            type="button"
            onClick={onOpenFullSite}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-white px-3 text-xs font-medium text-ink hover:bg-[#f6f8f9] transition-colors cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5 text-turquoise" />
            <span>Pré-visualizar</span>
          </button>

          <button
            type="button"
            onClick={onPublishNow}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-turquoise px-3.5 text-xs font-semibold text-white hover:bg-turquoise-vivid transition-colors cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Salvar e publicar</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 xl:items-start">
        {/* COLUNA ESQUERDA: Campos simples e organizados */}
        <section className="xl:col-span-5 min-w-0 rounded-xl border border-border-subtle bg-white p-5 sm:p-6 space-y-5">
          <div
            role="tablist"
            aria-label="Seções do editor"
            className="flex flex-wrap gap-1 rounded-lg border border-border-subtle bg-[#f8f9fa] p-1"
          >
            {(
              [
                { id: 'texts', label: 'Abertura' },
                { id: 'institutional', label: 'Institucional' },
                { id: 'banners', label: 'Banners' },
                { id: 'links', label: 'Botões e links' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                  tab === item.id
                    ? 'bg-white text-ink shadow-[0_1px_2px_rgba(17,42,54,0.06)]'
                    : 'text-muted hover:text-ink',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === 'texts' && (
            <div className="space-y-4">
              <SimpleField
                label="Frase de identificação acima do título"
                value={texts.heroEyebrow}
                onChange={(v) => patchTexts({ heroEyebrow: v }, 'Identificação inicial editada.')}
              />
              <SimpleField
                label="Título principal"
                value={texts.heroHeadline}
                onChange={(v) => patchTexts({ heroHeadline: v }, 'Título principal editado.')}
              />
              <SimpleField
                label="Segunda frase em destaque"
                value={texts.heroHighlight}
                onChange={(v) => patchTexts({ heroHighlight: v }, 'Destaque do título editado.')}
              />
              <SimpleTextarea
                label="Texto de apresentação"
                value={texts.heroSubtitle}
                onChange={(v) => patchTexts({ heroSubtitle: v }, 'Texto de apresentação editado.')}
                rows={3}
              />
            </div>
          )}

          {tab === 'institutional' && (
            <div className="space-y-4">
              <SimpleField
                label="Título da seção Sobre a clínica"
                value={texts.aboutTitle}
                onChange={(v) => patchTexts({ aboutTitle: v }, 'Título da seção Sobre editado.')}
              />
              <SimpleTextarea
                label="Frase de destaque"
                value={texts.aboutLead}
                onChange={(v) => patchTexts({ aboutLead: v }, 'Frase de destaque Sobre editada.')}
                rows={2}
              />
              <SimpleTextarea
                label="História e espaço em Formiga–MG"
                value={texts.aboutBody}
                onChange={(v) => patchTexts({ aboutBody: v }, 'Descrição institucional editada.')}
                rows={4}
              />
              <SimpleTextarea
                label="Resumo no rodapé"
                value={texts.footerSummary}
                onChange={(v) => patchTexts({ footerSummary: v }, 'Resumo do rodapé editado.')}
                rows={2}
              />
            </div>
          )}

          {tab === 'banners' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-muted">
                  Banners e avisos no topo ou entre seções do site.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('photos')}
                    className="rounded-lg border border-border-subtle bg-white px-2.5 py-1.5 text-xs font-medium text-ink hover:bg-[#f6f8f9] cursor-pointer"
                  >
                    Gerenciar fotos
                  </button>
                  <button
                    type="button"
                    onClick={() => openBannerModal()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-turquoise px-3 py-1.5 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Novo aviso</span>
                  </button>
                </div>
              </div>

              {banners.length === 0 ? (
                <div className="rounded-lg border border-border-subtle bg-[#fafbfc] p-6 text-center text-xs text-muted">
                  Nenhum aviso cadastrado no momento.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {banners.map((banner, idx) => (
                    <div
                      key={banner.id}
                      className="rounded-lg border border-border-subtle bg-[#fafbfc] p-3.5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-ink truncate">
                            {banner.title}
                          </p>
                          <p className="text-[11px] text-muted truncate">{banner.subtitle}</p>
                        </div>
                        <span
                          className={cn(
                            'text-[11px] font-medium shrink-0',
                            banner.active ? 'text-turquoise' : 'text-muted',
                          )}
                        >
                          {banner.active ? 'Ativo' : 'Pausado'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-subtle">
                        <span className="text-[11px] text-muted">{banner.placement}</span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => moveBanner(idx, -1)}
                            disabled={idx === 0}
                            aria-label="Subir"
                            className="rounded border border-border-subtle bg-white p-1 text-muted hover:text-ink disabled:opacity-40 cursor-pointer"
                          >
                            <ArrowUp className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveBanner(idx, 1)}
                            disabled={idx === banners.length - 1}
                            aria-label="Descer"
                            className="rounded border border-border-subtle bg-white p-1 text-muted hover:text-ink disabled:opacity-40 cursor-pointer"
                          >
                            <ArrowDown className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateBanners(
                                banners.map((b) =>
                                  b.id === banner.id ? { ...b, active: !b.active } : b,
                                ),
                                `Aviso "${banner.title}" ${banner.active ? 'pausado' : 'ativado'}.`,
                              )
                            }
                            className="rounded border border-border-subtle bg-white px-2 py-1 text-[11px] font-medium text-ink hover:bg-[#f6f8f9] cursor-pointer"
                          >
                            {banner.active ? 'Pausar' : 'Ativar'}
                          </button>
                          <button
                            type="button"
                            onClick={() => openBannerModal(banner)}
                            aria-label={`Editar ${banner.title}`}
                            className="rounded border border-border-subtle bg-white p-1 text-muted hover:text-ink cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingDeleteBanner(banner)}
                            aria-label={`Remover ${banner.title}`}
                            className="rounded border border-border-subtle bg-white p-1 text-muted hover:text-rose cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'links' && (
            <div className="space-y-4">
              <SimpleField
                label="Texto do botão principal da abertura"
                value={texts.heroPrimaryCta}
                onChange={(v) => patchTexts({ heroPrimaryCta: v }, 'Botão principal editado.')}
              />
              <SimpleField
                label="Título da área de agendamento"
                value={texts.bookingTitle}
                onChange={(v) => patchTexts({ bookingTitle: v }, 'Chamada de agendamento editada.')}
              />
              <SimpleTextarea
                label="Subtítulo da área de agendamento"
                value={texts.bookingSubtitle}
                onChange={(v) => patchTexts({ bookingSubtitle: v }, 'Texto de agendamento editado.')}
                rows={2}
              />

              <div className="rounded-lg border border-border-subtle bg-[#fafbfc] p-3.5 flex items-center justify-between gap-3">
                <div className="text-xs">
                  <p className="font-medium text-ink">WhatsApp, endereço e redes sociais</p>
                  <p className="text-[11px] text-muted">
                    Atualize links externos e canais de atendimento.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="shrink-0 rounded-lg border border-border-subtle bg-white px-3 py-1.5 text-xs font-medium text-turquoise hover:bg-[#f6f8f9] cursor-pointer"
                >
                  Abrir Contato
                </button>
              </div>
            </div>
          )}
        </section>

        {/* COLUNA DIREITA: Prévia visual limpa */}
        <section className="xl:col-span-7 min-w-0 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted">
              Pré-visualização ao vivo
            </p>
            <div className="inline-flex gap-1 rounded-lg border border-border-subtle bg-white p-0.5">
              <button
                type="button"
                onClick={() => setDevice('desktop')}
                className={cn(
                  'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer',
                  device === 'desktop' ? 'bg-turquoise text-white' : 'text-muted hover:text-ink',
                )}
              >
                <Monitor className="h-3 w-3" />
                <span>Computador</span>
              </button>
              <button
                type="button"
                onClick={() => setDevice('mobile')}
                className={cn(
                  'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium cursor-pointer',
                  device === 'mobile' ? 'bg-turquoise text-white' : 'text-muted hover:text-ink',
                )}
              >
                <Smartphone className="h-3 w-3" />
                <span>Celular</span>
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-border-subtle bg-[#f3f5f7] p-3 sm:p-4">
            <div
              data-cms-site-preview
              className={cn(
                'mx-auto rounded-lg border border-border-subtle bg-canvas overflow-hidden transition-all duration-200',
                device === 'mobile' ? 'max-w-[360px]' : 'w-full',
              )}
            >
              {activeTopBanners.slice(0, 1).map((banner) => (
                <div
                  key={banner.id}
                  className={cn(
                    'px-4 py-2 text-[11px] text-white flex flex-wrap items-center justify-between gap-2',
                    banner.tone === 'turquoise' && 'bg-turquoise',
                    banner.tone === 'rose' && 'bg-rose',
                    banner.tone === 'deep' && 'bg-deep',
                  )}
                >
                  <span className="font-medium truncate">{banner.title}</span>
                  <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-deep shrink-0">
                    {banner.ctaLabel}
                  </span>
                </div>
              ))}

              <div className="border-b border-border-subtle bg-white px-5 py-3 flex items-center justify-between">
                <span className="font-display text-lg font-semibold text-ink">
                  {state.working.contact.clinicName}
                </span>
                <span className="text-[11px] text-muted font-mono tabular-nums">
                  {state.working.contact.whatsappDisplay}
                </span>
              </div>

              <div className="bg-deep text-white px-5 py-7 sm:px-7 space-y-3">
                <p className="text-[11px] text-turquoise-soft">{texts.heroEyebrow}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight">
                  {texts.heroHeadline}{' '}
                  <span className="italic font-medium text-rose-soft">
                    {texts.heroHighlight}
                  </span>
                </h3>
                <p className="text-xs text-deep-muted leading-relaxed max-w-[48ch]">
                  {texts.heroSubtitle}
                </p>
                <div className="pt-1">
                  <span
                    className={cn(
                      'inline-flex rounded-lg px-4 py-2 text-[11px] font-semibold',
                      state.working.appearance.accentPreference === 'rose'
                        ? 'bg-rose text-white'
                        : 'bg-white text-deep',
                    )}
                  >
                    {texts.heroPrimaryCta}
                  </span>
                </div>
              </div>

              <div className="px-5 py-5 sm:px-7 border-b border-border-subtle bg-white space-y-1.5">
                <p className="text-[11px] font-medium text-turquoise">Sobre a clínica</p>
                <h4 className="font-display text-xl font-semibold text-ink">{texts.aboutTitle}</h4>
                <p className="text-xs text-ink/85 font-medium">{texts.aboutLead}</p>
                <p className="text-xs text-muted leading-relaxed">{texts.aboutBody}</p>
              </div>

              <div className="px-5 py-5 sm:px-7 space-y-4 bg-canvas">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-ink">
                    Serviços ({activeServices.length})
                  </span>
                  <span className="text-[11px] text-muted">
                    {visiblePhotos.length} fotos visíveis
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {activeServices.slice(0, 4).map((srv) => (
                    <div
                      key={srv.id}
                      className="rounded-lg border border-border-subtle bg-white p-3 space-y-1"
                    >
                      <p className="text-xs font-semibold text-ink truncate">{srv.name}</p>
                      <p className="text-[11px] text-muted line-clamp-2">{srv.summary}</p>
                    </div>
                  ))}
                </div>

                {state.plan === 'premium' && activeProducts.length > 0 && (
                  <div className="pt-2 border-t border-border-subtle space-y-2">
                    <span className="text-[11px] font-medium text-rose">
                      Catálogo Premium ({activeProducts.length} itens)
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {activeProducts.slice(0, 2).map((prod) => (
                        <div
                          key={prod.id}
                          className="rounded-lg border border-border-subtle bg-white p-2.5 flex items-center justify-between gap-2 text-[11px]"
                        >
                          <span className="font-medium text-ink truncate">{prod.name}</span>
                          <span className="font-mono text-turquoise shrink-0 tabular-nums">
                            {formatBrlFromCents(prod.priceCents)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Modal Criar / Editar Aviso */}
      <CmsModal
        open={bannerModalOpen}
        onClose={() => setBannerModalOpen(false)}
        title={editingBanner ? 'Editar aviso' : 'Novo aviso no site'}
        size="md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setBannerModalOpen(false)}
              className="rounded-lg border border-border-subtle px-4 py-2 text-xs font-medium text-ink cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form="editor-banner-form"
              className="rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Salvar aviso
            </button>
          </>
        }
      >
        <form id="editor-banner-form" onSubmit={handleSaveBanner} className="space-y-4">
          <SimpleField
            label="Frase principal do aviso *"
            value={bTitle}
            onChange={setBTitle}
            placeholder="Ex.: Sessões individuais em Formiga–MG"
          />
          <SimpleTextarea
            label="Complemento curto"
            value={bSubtitle}
            onChange={setBSubtitle}
            rows={2}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <SimpleField label="Texto do botão" value={bCta} onChange={setBCta} />
            <SimpleField label="Destino do botão" value={bTarget} onChange={setBTarget} placeholder="#agendamento" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Cor</label>
              <select
                value={bTone}
                onChange={(e) => setBTone(e.target.value as BannerTone)}
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
              >
                <option value="turquoise">Turquesa</option>
                <option value="rose">Rosa suave</option>
                <option value="deep">Azul profundo</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Posição no site</label>
              <select
                value={bPlacement}
                onChange={(e) => setBPlacement(e.target.value as CmsBanner['placement'])}
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
              >
                <option value="Topo do site">Topo do site</option>
                <option value="Entre seções">Entre seções</option>
              </select>
            </div>
          </div>
        </form>
      </CmsModal>

      <ConfirmDialog
        open={Boolean(pendingDeleteBanner)}
        onClose={() => setPendingDeleteBanner(null)}
        onConfirm={() => {
          if (!pendingDeleteBanner) return;
          onUpdateBanners(
            banners.filter((b) => b.id !== pendingDeleteBanner.id),
            `Aviso "${pendingDeleteBanner.title}" removido.`,
          );
          onNotify('info', 'Aviso removido', 'Lista de avisos atualizada.');
        }}
        title="Remover aviso"
        description={`Tem certeza que deseja excluir o aviso "${pendingDeleteBanner?.title ?? ''}"?`}
        confirmLabel="Remover"
      />
    </div>
  );
}

function SimpleField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-ink">{label}</label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink focus-visible:outline-2 focus-visible:outline-turquoise"
      />
    </div>
  );
}

function SimpleTextarea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-ink">{label}</label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-border-subtle bg-[#fafbfc] p-3 text-xs text-ink focus-visible:outline-2 focus-visible:outline-turquoise"
      />
    </div>
  );
}
