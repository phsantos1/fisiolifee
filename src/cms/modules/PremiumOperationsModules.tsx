import { useState, type FormEvent } from 'react';
import {
  Copy,
  Download,
  ExternalLink,
  MessageCircle,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
} from 'lucide-react';
import { buildWhatsAppLink } from '@/src/config/clinic';
import type {
  CmsDraft,
  CmsHistoryEntry,
  CmsLead,
  CmsPage,
  CmsPublishableContent,
  LeadStatus,
} from '@/src/cms/types';
import { cn } from '@/src/lib/cn';
import { CmsModal } from '@/src/cms/components/CmsModal';

// ---------------------------------------------------------------------------
// 1. PÁGINAS DO SITE (Exclusivo Premium)
// ---------------------------------------------------------------------------
interface PagesModuleProps {
  pages: CmsPage[];
  onChange: (next: CmsPage[], summary: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export function PagesModule({ pages, onChange, onNotify }: PagesModuleProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CmsPage | null>(null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [status, setStatus] = useState<CmsPage['status']>('Publicada');
  const [showBanner, setShowBanner] = useState(true);
  const [showServices, setShowServices] = useState(true);
  const [showVideos, setShowVideos] = useState(true);

  const openModal = (pg?: CmsPage) => {
    if (pg) {
      setEditing(pg);
      setTitle(pg.title);
      setSlug(pg.slug);
      setSeoTitle(pg.seoTitle);
      setSeoDescription(pg.seoDescription);
      setStatus(pg.status);
      setShowBanner(pg.showBanner);
      setShowServices(pg.showServices);
      setShowVideos(pg.showVideos);
    } else {
      setEditing(null);
      setTitle('');
      setSlug('/');
      setSeoTitle('');
      setSeoDescription('');
      setStatus('Rascunho');
      setShowBanner(true);
      setShowServices(true);
      setShowVideos(false);
    }
    setModalOpen(true);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!editing) {
      const normalized =
        '/' +
        val
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
      setSlug(normalized === '/' ? '/' : normalized);
      setSeoTitle(val ? `${val} | Fisio Life` : '');
    }
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) {
      onNotify('error', 'Campos obrigatórios', 'Informe o nome e o endereço da página.');
      return;
    }

    const today = new Date().toLocaleDateString('pt-BR');

    if (editing) {
      onChange(
        pages.map((p) =>
          p.id === editing.id
            ? {
                ...p,
                title: title.trim(),
                slug: slug.startsWith('/') ? slug.trim() : `/${slug.trim()}`,
                seoTitle: seoTitle.trim() || title.trim(),
                seoDescription: seoDescription.trim(),
                status,
                showBanner,
                showServices,
                showVideos,
                updatedAt: today,
              }
            : p,
        ),
        `Página "${title.trim()}" atualizada.`,
      );
      onNotify('success', 'Página atualizada', 'Configurações salvas.');
    } else {
      const created: CmsPage = {
        id: `page-${Date.now()}`,
        title: title.trim(),
        slug: slug.startsWith('/') ? slug.trim() : `/${slug.trim()}`,
        seoTitle: seoTitle.trim() || `${title.trim()} | Fisio Life`,
        seoDescription: seoDescription.trim() || 'Página adicional da clínica.',
        status,
        showBanner,
        showServices,
        showVideos,
        updatedAt: today,
      };
      onChange([...pages, created], `Nova página "${created.title}" criada.`);
      onNotify('success', 'Página criada', 'Nova página adicionada à lista.');
    }
    setModalOpen(false);
  };

  const duplicatePage = (pg: CmsPage) => {
    onChange(
      [
        ...pages,
        {
          ...pg,
          id: `page-${Date.now()}`,
          title: `${pg.title} (Cópia)`,
          slug: `${pg.slug === '/' ? '/inicio' : pg.slug}-copia`,
          status: 'Rascunho',
          updatedAt: new Date().toLocaleDateString('pt-BR'),
        },
      ],
      `Página "${pg.title}" duplicada.`,
    );
    onNotify('info', 'Página duplicada', 'Cópia salva como rascunho.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted">
          Crie e organize páginas dedicadas para cada atendimento da clínica.
        </p>
        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Nova página</span>
        </button>
      </div>

      <div className="rounded-xl border border-border-subtle bg-white overflow-x-auto shadow-[0_1px_2px_rgba(17,42,54,0.03)]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-border-subtle text-muted">
              <th className="py-3 px-4 font-medium">Nome da página</th>
              <th className="py-3 px-4 font-medium">Endereço</th>
              <th className="py-3 px-4 font-medium">Situação</th>
              <th className="py-3 px-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {pages.map((pg) => (
              <tr key={pg.id} className="hover:bg-canvas/50">
                <td className="py-3.5 px-4">
                  <p className="font-semibold text-ink">{pg.title}</p>
                  <p className="text-[11px] text-muted truncate max-w-[300px]">{pg.seoTitle}</p>
                </td>
                <td className="py-3.5 px-4 font-mono text-muted">{pg.slug}</td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <span
                    className={
                      pg.status === 'Publicada'
                        ? 'text-emerald-700 font-medium'
                        : 'text-amber-700 font-medium'
                    }
                  >
                    {pg.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-1.5">
                  <button
                    type="button"
                    onClick={() => duplicatePage(pg)}
                    aria-label={`Duplicar ${pg.title}`}
                    className="rounded-lg border border-border-subtle p-1.5 text-muted hover:text-ink cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openModal(pg)}
                    aria-label={`Editar ${pg.title}`}
                    className="rounded-lg border border-border-subtle p-1.5 text-muted hover:text-ink cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  {pg.slug !== '/' && (
                    <button
                      type="button"
                      onClick={() => {
                        onChange(
                          pages.filter((p) => p.id !== pg.id),
                          `Página "${pg.title}" excluída.`,
                        );
                        onNotify('info', 'Página removida', 'Lista atualizada.');
                      }}
                      aria-label={`Excluir ${pg.title}`}
                      className="rounded-lg border border-border-subtle p-1.5 text-muted hover:text-rose cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CmsModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Editar: ${editing.title}` : 'Nova página'}
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-border-subtle px-4 py-2 text-xs font-medium text-ink cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form="cms-page-form"
              className="rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Salvar página
            </button>
          </>
        }
      >
        <form id="cms-page-form" onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Nome da página *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Ex.: Liberação Miofascial"
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-canvas px-3 text-xs text-ink"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Endereço no site *</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-canvas px-3 font-mono text-xs text-ink"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Título para o Google</label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-canvas px-3 text-xs text-ink"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Situação</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as CmsPage['status'])}
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-canvas px-3 text-xs text-ink"
              >
                <option value="Publicada">Publicada</option>
                <option value="Rascunho">Rascunho</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Resumo no Google</label>
            <textarea
              rows={2}
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              className="w-full rounded-lg border border-border-subtle bg-canvas p-3 text-xs text-ink"
            />
          </div>

          <div className="flex flex-wrap gap-5 pt-1 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showBanner}
                onChange={(e) => setShowBanner(e.target.checked)}
                className="accent-turquoise h-4 w-4"
              />
              <span>Mostrar avisos</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showServices}
                onChange={(e) => setShowServices(e.target.checked)}
                className="accent-turquoise h-4 w-4"
              />
              <span>Mostrar serviços</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showVideos}
                onChange={(e) => setShowVideos(e.target.checked)}
                className="accent-turquoise h-4 w-4"
              />
              <span>Mostrar vídeos</span>
            </label>
          </div>
        </form>
      </CmsModal>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. MENSAGENS RECEBIDAS (Exclusivo Premium — Exemplos Demonstrativos)
// ---------------------------------------------------------------------------
interface LeadsModuleProps {
  leads: CmsLead[];
  onChange: (next: CmsLead[], summary: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export function LeadsModule({ leads, onChange, onNotify }: LeadsModuleProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Todos' | LeadStatus>('Todos');
  const [selectedLead, setSelectedLead] = useState<CmsLead | null>(null);
  const [noteInput, setNoteInput] = useState('');

  const filtered = leads.filter((l) => {
    const matchText =
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.serviceName.toLowerCase().includes(search.toLowerCase());
    if (!matchText) return false;
    if (statusFilter !== 'Todos' && l.status !== statusFilter) return false;
    return true;
  });

  const simulateNewLead = () => {
    const samples = [
      {
        name: 'Fernanda A. (Exemplo)',
        phone: '(37) 99944-7788',
        serviceName: 'Pilates Clínico',
        message: 'Exemplo demonstrativo: gostaria de saber horários livres às 08h.',
      },
      {
        name: 'Lucas P. (Exemplo)',
        phone: '(37) 99855-1200',
        serviceName: 'Fisioterapia',
        message: 'Exemplo demonstrativo: interesse em avaliação inicial.',
      },
    ];
    const pick = samples[leads.length % samples.length];
    const created: CmsLead = {
      id: `lead-${Date.now()}`,
      name: pick.name,
      phone: pick.phone,
      serviceName: pick.serviceName,
      preferredDate: '2026-12-22',
      preferredTime: '08:00',
      message: pick.message,
      status: 'Novo',
      internalNote: 'Contato simulado para testar o fluxo de atendimento.',
      createdAt: 'Agora (exemplo)',
      isDemoExample: true,
    };
    onChange([created, ...leads], `Novo contato simulado (${created.serviceName}).`);
    onNotify('success', 'Mensagem simulada', 'Novo exemplo adicionado à caixa de entrada.');
  };

  const updateLeadStatus = (id: string, status: LeadStatus) => {
    const target = leads.find((l) => l.id === id);
    onChange(
      leads.map((l) => (l.id === id ? { ...l, status } : l)),
      `Contato de "${target?.name ?? ''}" marcado como ${status}.`,
    );
    if (selectedLead?.id === id) {
      setSelectedLead({ ...selectedLead, status });
    }
  };

  const saveLeadNote = () => {
    if (!selectedLead) return;
    onChange(
      leads.map((l) =>
        l.id === selectedLead.id ? { ...l, internalNote: noteInput } : l,
      ),
      `Anotação salva para "${selectedLead.name}".`,
    );
    setSelectedLead({ ...selectedLead, internalNote: noteInput });
    onNotify('success', 'Anotação salva', 'Observação atualizada localmente.');
  };

  return (
    <div className="space-y-6">
      <p className="text-xs text-muted">
        Contatos de exemplo para demonstrar como a equipe acompanha pedidos vindos do site.
      </p>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar nome ou serviço..."
              className="min-h-10 w-56 rounded-lg border border-border-subtle bg-white pl-9 pr-3 text-xs text-ink"
            />
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-lg border border-border-subtle bg-white p-1">
            {(['Todos', 'Novo', 'Em atendimento', 'Respondido', 'Arquivado'] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={cn(
                    'rounded-md px-2.5 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap',
                    statusFilter === st ? 'bg-turquoise text-white' : 'text-muted hover:text-ink',
                  )}
                >
                  {st}
                </button>
              ),
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={simulateNewLead}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer whitespace-nowrap self-start"
        >
          <Plus className="h-4 w-4" />
          <span>Simular mensagem</span>
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border-subtle bg-white p-12 text-center space-y-3">
          <p className="font-display text-2xl font-semibold text-ink">
            Nenhuma mensagem neste filtro
          </p>
          <button
            type="button"
            onClick={simulateNewLead}
            className="inline-flex items-center gap-2 rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Simular nova mensagem</span>
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-border-subtle bg-white overflow-x-auto shadow-[0_1px_2px_rgba(17,42,54,0.03)]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-border-subtle text-muted">
                <th className="py-3 px-4 font-medium">Pessoa</th>
                <th className="py-3 px-4 font-medium">Serviço de interesse</th>
                <th className="py-3 px-4 font-medium">Horário sugerido</th>
                <th className="py-3 px-4 font-medium">Situação</th>
                <th className="py-3 px-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {filtered.map((lead) => (
                <tr key={lead.id} className="hover:bg-canvas/50">
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-ink">{lead.name}</p>
                    <p className="font-mono text-[11px] text-muted tabular-nums">{lead.phone}</p>
                  </td>
                  <td className="py-3.5 px-4 text-ink">{lead.serviceName}</td>
                  <td className="py-3.5 px-4 font-mono text-muted tabular-nums">
                    {lead.preferredDate} · {lead.preferredTime}
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={lead.status}
                      onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                      aria-label={`Situação de ${lead.name}`}
                      className="rounded-md border border-border-subtle bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink"
                    >
                      <option value="Novo">Novo</option>
                      <option value="Em atendimento">Em atendimento</option>
                      <option value="Respondido">Respondido</option>
                      <option value="Arquivado">Arquivado</option>
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedLead(lead);
                        setNoteInput(lead.internalNote);
                      }}
                      className="rounded-lg border border-border-subtle px-3 py-1.5 text-[11px] font-medium text-ink hover:bg-canvas cursor-pointer"
                    >
                      Ver mensagem
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <CmsModal
        open={Boolean(selectedLead)}
        onClose={() => setSelectedLead(null)}
        title={selectedLead?.name ?? 'Mensagem'}
        subtitle={`${selectedLead?.serviceName ?? ''} · ${selectedLead?.createdAt ?? ''}`}
      >
        {selectedLead && (
          <div className="space-y-4 text-xs">
            <div className="rounded-lg border border-border-subtle bg-canvas p-4 space-y-2">
              <p className="font-medium text-ink">Mensagem:</p>
              <p className="text-muted leading-relaxed">{selectedLead.message}</p>
              <p className="font-mono text-[11px] text-muted tabular-nums pt-1">
                Data preferida: {selectedLead.preferredDate} às {selectedLead.preferredTime}
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block font-medium text-ink">Anotação da clínica</label>
              <textarea
                rows={3}
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                className="w-full rounded-lg border border-border-subtle bg-canvas p-3 text-xs text-ink"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <a
                href={buildWhatsAppLink(
                  `Olá! Recebemos sua solicitação sobre ${selectedLead.serviceName} na Fisio Life.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-turquoise px-4 py-2 font-semibold text-white hover:bg-turquoise-vivid"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Responder no WhatsApp</span>
                <ExternalLink className="h-3 w-3" />
              </a>

              <button
                type="button"
                onClick={saveLeadNote}
                className="rounded-lg border border-border-subtle bg-canvas px-4 py-2 font-semibold text-ink hover:bg-surface cursor-pointer"
              >
                Salvar anotação
              </button>
            </div>
          </div>
        )}
      </CmsModal>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. HISTÓRICO & RASCUNHOS SALVOS (Exclusivo Premium)
// ---------------------------------------------------------------------------
interface HistoryModuleProps {
  history: CmsHistoryEntry[];
  drafts: CmsDraft[];
  onRestoreSnapshot: (snapshot: CmsPublishableContent, label: string) => void;
  onSaveCurrentAsDraft: (name: string, note: string) => void;
  onLoadDraft: (draft: CmsDraft) => void;
  onDeleteDraft: (id: string) => void;
}

export function HistoryModule({
  history,
  drafts,
  onRestoreSnapshot,
  onSaveCurrentAsDraft,
  onLoadDraft,
  onDeleteDraft,
}: HistoryModuleProps) {
  const [tab, setTab] = useState<'timeline' | 'drafts'>('timeline');
  const [draftName, setDraftName] = useState('');
  const [draftNote, setDraftNote] = useState('');

  const handleSaveDraft = (e: FormEvent) => {
    e.preventDefault();
    onSaveCurrentAsDraft(
      draftName.trim() || `Rascunho ${drafts.length + 1}`,
      draftNote.trim() || 'Versão guardada para revisar depois.',
    );
    setDraftName('');
    setDraftNote('');
  };

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Histórico e rascunhos"
        className="inline-flex gap-1 rounded-lg border border-border-subtle bg-white p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'timeline'}
          onClick={() => setTab('timeline')}
          className={cn(
            'rounded-md px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors',
            tab === 'timeline' ? 'bg-turquoise text-white' : 'text-muted hover:text-ink',
          )}
        >
          Alterações realizadas ({history.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'drafts'}
          onClick={() => setTab('drafts')}
          className={cn(
            'rounded-md px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors',
            tab === 'drafts' ? 'bg-turquoise text-white' : 'text-muted hover:text-ink',
          )}
        >
          Rascunhos salvos ({drafts.length})
        </button>
      </div>

      {tab === 'timeline' ? (
        <div className="rounded-xl border border-border-subtle bg-white divide-y divide-border-subtle shadow-[0_1px_2px_rgba(17,42,54,0.03)]">
          {history.map((entry) => (
            <div
              key={entry.id}
              className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted">
                  <span className="font-mono tabular-nums text-ink">{entry.timestamp}</span>
                  <span>·</span>
                  <span className="font-medium text-turquoise">{entry.moduleLabel}</span>
                </div>
                <p className="font-semibold text-ink">{entry.action}</p>
                <p className="text-muted">{entry.details}</p>
              </div>

              {entry.snapshot && (
                <button
                  type="button"
                  onClick={() => onRestoreSnapshot(entry.snapshot!, entry.timestamp)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-subtle bg-canvas px-3 py-1.5 font-medium text-ink hover:bg-surface cursor-pointer self-start sm:self-center"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-rose" />
                  <span>Voltar para esta versão</span>
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSaveDraft}
            className="lg:col-span-5 rounded-xl border border-border-subtle bg-white p-5 shadow-[0_1px_2px_rgba(17,42,54,0.03)] space-y-4 h-fit"
          >
            <h2 className="text-sm font-semibold text-ink">Guardar rascunho agora</h2>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Nome do rascunho</label>
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Ex.: Campanha de Pilates"
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-canvas px-3 text-xs text-ink"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Observação</label>
              <textarea
                rows={2}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                placeholder="O que foi ajustado"
                className="w-full rounded-lg border border-border-subtle bg-canvas p-3 text-xs text-ink"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Salvar rascunho</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {drafts.length === 0 ? (
              <div className="rounded-xl border border-border-subtle bg-white p-10 text-center text-xs text-muted">
                Nenhum rascunho salvo no momento.
              </div>
            ) : (
              drafts.map((draft) => (
                <div
                  key={draft.id}
                  className="rounded-xl border border-border-subtle bg-white p-5 shadow-[0_1px_2px_rgba(17,42,54,0.03)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] text-muted tabular-nums">
                      {draft.createdAt}
                    </p>
                    <h3 className="text-sm font-semibold text-ink">{draft.name}</h3>
                    <p className="text-xs text-muted">{draft.note}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onLoadDraft(draft)}
                      className="rounded-lg bg-turquoise px-3.5 py-2 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer"
                    >
                      Usar no editor
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteDraft(draft.id)}
                      aria-label={`Excluir ${draft.name}`}
                      className="rounded-lg border border-border-subtle p-2 text-muted hover:text-rose cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. INDICADORES ÚTEIS (Exclusivo Premium — Sem gráficos decorativos)
// ---------------------------------------------------------------------------
const ILLUSTRATIVE_REPORT: Record<
  '7d' | '30d' | '90d',
  {
    visits: number;
    whatsappClicks: number;
    formStarts: number;
    servicesBreakdown: { name: string; views: number; contacts: number }[];
  }
> = {
  '7d': {
    visits: 284,
    whatsappClicks: 31,
    formStarts: 18,
    servicesBreakdown: [
      { name: 'Pilates Clínico', views: 148, contacts: 15 },
      { name: 'Fisioterapia', views: 112, contacts: 8 },
      { name: 'RPG', views: 74, contacts: 4 },
      { name: 'Tratamento para Escoliose', views: 61, contacts: 3 },
      { name: 'Liberação Miofascial (ilustrativo)', views: 44, contacts: 1 },
    ],
  },
  '30d': {
    visits: 1140,
    whatsappClicks: 126,
    formStarts: 74,
    servicesBreakdown: [
      { name: 'Pilates Clínico', views: 590, contacts: 58 },
      { name: 'Fisioterapia', views: 412, contacts: 33 },
      { name: 'RPG', views: 278, contacts: 17 },
      { name: 'Tratamento para Escoliose', views: 214, contacts: 12 },
      { name: 'Liberação Miofascial (ilustrativo)', views: 162, contacts: 6 },
    ],
  },
  '90d': {
    visits: 3290,
    whatsappClicks: 368,
    formStarts: 215,
    servicesBreakdown: [
      { name: 'Pilates Clínico', views: 1680, contacts: 171 },
      { name: 'Fisioterapia', views: 1190, contacts: 94 },
      { name: 'RPG', views: 790, contacts: 48 },
      { name: 'Tratamento para Escoliose', views: 610, contacts: 36 },
      { name: 'Liberação Miofascial (ilustrativo)', views: 445, contacts: 19 },
    ],
  },
};

export function ReportsModule({
  onNotify,
}: {
  onNotify: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}) {
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');
  const data = ILLUSTRATIVE_REPORT[period];

  const exportCsv = () => {
    const rows = [
      ['Indicador (Exemplo ilustrativo)', 'Periodo', 'Valor'],
      ['Acessos ilustrativos', period, String(data.visits)],
      ['Cliques no WhatsApp', period, String(data.whatsappClicks)],
      ['Pedidos iniciados', period, String(data.formStarts)],
      ...data.servicesBreakdown.map((s) => [
        s.name,
        period,
        `${s.views} visualizacoes / ${s.contacts} contatos`,
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fisiolife-indicadores-${period}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('success', 'Resumo exportado', 'Arquivo CSV baixado com sucesso.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted">
          Números ilustrativos de exemplo para mostrar o relatório de interesse por atendimento.
        </p>

        <div className="flex items-center gap-2">
          <div className="inline-flex gap-1 rounded-lg border border-border-subtle bg-white p-1">
            {(
              [
                { id: '7d', label: '7 dias' },
                { id: '30d', label: '30 dias' },
                { id: '90d', label: '90 dias' },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPeriod(p.id)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer',
                  period === p.id ? 'bg-turquoise text-white' : 'text-muted hover:text-ink',
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-white px-3.5 py-1.5 text-xs font-medium text-ink hover:bg-canvas cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5 text-turquoise" />
            <span>Baixar CSV</span>
          </button>
        </div>
      </div>

      {/* 3 indicadores objetivos */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Acessos ao site (exemplo)', value: data.visits },
          { label: 'Cliques para falar no WhatsApp', value: data.whatsappClicks },
          { label: 'Solicitações de agendamento', value: data.formStarts },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-border-subtle bg-white p-5 shadow-[0_1px_2px_rgba(17,42,54,0.03)] space-y-1.5"
          >
            <p className="text-xs text-muted">{item.label}</p>
            <p className="font-display text-4xl font-semibold text-ink tabular-nums">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Tabela útil de interesse por atendimento */}
      <div className="rounded-xl border border-border-subtle bg-white p-6 shadow-[0_1px_2px_rgba(17,42,54,0.03)] space-y-4">
        <h2 className="text-sm font-semibold text-ink">
          Serviços mais procurados pelos visitantes (exemplo)
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-border-subtle text-muted">
                <th className="py-2.5 pr-4 font-medium">Serviço</th>
                <th className="py-2.5 px-4 font-medium text-right">Visualizações</th>
                <th className="py-2.5 pl-4 font-medium text-right">Pedidos no WhatsApp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {data.servicesBreakdown.map((item) => (
                <tr key={item.name} className="hover:bg-canvas/50">
                  <td className="py-3.5 pr-4 font-medium text-ink">{item.name}</td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-muted">
                    {item.views}
                  </td>
                  <td className="py-3.5 pl-4 text-right font-mono tabular-nums font-semibold text-turquoise">
                    {item.contacts}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
