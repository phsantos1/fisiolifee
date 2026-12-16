import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Pencil, Plus, Search, Trash2, Upload } from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/config/clinic';
import { readImageFileAsDataUrl } from '@/src/cms/initialData';
import type { CmsCategory, CmsService } from '@/src/cms/types';
import { cn } from '@/src/lib/cn';
import { CmsModal, ConfirmDialog } from '@/src/cms/components/CmsModal';

interface ServicesModuleProps {
  services: CmsService[];
  categories: CmsCategory[];
  onChange: (next: CmsService[], summary: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export function ServicesModule({
  services,
  categories,
  onChange,
  onNotify,
}: ServicesModuleProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'todos' | 'ativos' | 'pausados'>('todos');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CmsService | null>(null);
  const [pendingDelete, setPendingDelete] = useState<CmsService | null>(null);

  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? 'cat-pilates');
  const [focusLabel, setFocusLabel] = useState('');
  const [summary, setSummary] = useState('');
  const [bookingTemplate, setBookingTemplate] = useState('');
  const [image, setImage] = useState<string>(CLINIC_CONFIG.assets.editorialPilatesDetail);
  const [isIllustrative, setIsIllustrative] = useState(false);

  const filtered = services.filter((srv) => {
    const matchText =
      srv.name.toLowerCase().includes(search.toLowerCase()) ||
      srv.summary.toLowerCase().includes(search.toLowerCase());
    if (!matchText) return false;
    if (statusFilter === 'ativos') return srv.active;
    if (statusFilter === 'pausados') return !srv.active;
    return true;
  });

  const openModal = (srv?: CmsService) => {
    if (srv) {
      setEditing(srv);
      setName(srv.name);
      setCategoryId(srv.categoryId);
      setFocusLabel(srv.focusLabel);
      setSummary(srv.summary);
      setBookingTemplate(srv.bookingTemplate);
      setImage(srv.image);
      setIsIllustrative(Boolean(srv.isIllustrative));
    } else {
      setEditing(null);
      setName('');
      setCategoryId(categories[0]?.id ?? 'cat-pilates');
      setFocusLabel('Atendimento individual');
      setSummary('');
      setBookingTemplate('Olá! Gostaria de saber mais sobre este atendimento na Fisio Life.');
      setImage(CLINIC_CONFIG.assets.editorialPilatesDetail);
      setIsIllustrative(true);
    }
    setModalOpen(true);
  };

  const handleUploadImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      setImage(dataUrl);
      onNotify('info', 'Imagem carregada', 'Nova foto vinculada ao atendimento.');
    } catch (err) {
      onNotify(
        'error',
        'Erro ao abrir imagem',
        err instanceof Error ? err.message : 'Selecione um arquivo válido.',
      );
    }
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !summary.trim()) {
      onNotify('error', 'Campos obrigatórios', 'Informe o nome e uma descrição curta do serviço.');
      return;
    }

    if (editing) {
      onChange(
        services.map((s) =>
          s.id === editing.id
            ? {
                ...s,
                name: name.trim(),
                categoryId,
                focusLabel: focusLabel.trim() || 'Atendimento individual',
                summary: summary.trim(),
                bookingTemplate: bookingTemplate.trim(),
                image,
                isIllustrative,
              }
            : s,
        ),
        `Serviço "${name.trim()}" atualizado.`,
      );
      onNotify('success', 'Serviço atualizado', 'Alteração refletida na prévia do site.');
    } else {
      const created: CmsService = {
        id: `srv-${Date.now()}`,
        name: name.trim(),
        categoryId,
        focusLabel: focusLabel.trim() || 'Atendimento individual',
        summary: summary.trim(),
        approach: 'Acompanhamento individualizado na clínica.',
        sessionInfo: isIllustrative ? 'Conteúdo ilustrativo a validar' : 'Sessão individual',
        bookingTemplate:
          bookingTemplate.trim() || `Olá! Gostaria de agendar ${name.trim()} na Fisio Life.`,
        image,
        active: true,
        featured: false,
        isIllustrative,
      };
      onChange([...services, created], `Novo serviço "${created.name}" criado.`);
      onNotify('success', 'Serviço adicionado', 'Novo atendimento já está ativo na prévia.');
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-0.5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Serviços</h2>
          <p className="text-xs text-muted">
            Organize os atendimentos da clínica exibidos no site e no formulário de agendamento.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-turquoise px-4 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Adicionar serviço</span>
        </button>
      </div>

      {/* Filtros discretos */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-64">
          <Search
            className="h-3.5 w-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar atendimento..."
            aria-label="Buscar serviço"
            className="h-9 w-full rounded-lg border border-border-subtle bg-white pl-9 pr-3 text-xs text-ink placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-turquoise"
          />
        </div>

        <div className="inline-flex gap-1 rounded-lg border border-border-subtle bg-white p-0.5">
          {(
            [
              { id: 'todos', label: 'Todos' },
              { id: 'ativos', label: 'Ativos' },
              { id: 'pausados', label: 'Pausados' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors',
                statusFilter === f.id ? 'bg-turquoise text-white' : 'text-muted hover:text-ink',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border-subtle bg-white p-12 text-center space-y-3">
          <p className="text-base font-semibold text-ink">Nenhum serviço encontrado</p>
          <p className="text-xs text-muted">
            Tente limpar a busca ou adicione um novo atendimento.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setStatusFilter('todos');
            }}
            className="rounded-lg border border-border-subtle px-4 py-2 text-xs font-medium text-ink hover:bg-[#f6f8f9] cursor-pointer"
          >
            Mostrar todos
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-border-subtle bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-border-subtle bg-[#fafbfc] text-muted">
                  <th className="py-3 px-5 font-medium">Serviço</th>
                  <th className="py-3 px-4 font-medium hidden md:table-cell">
                    Descrição resumida
                  </th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-5 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {filtered.map((srv) => (
                  <tr key={srv.id} className="hover:bg-[#fafbfc] transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3 min-w-[180px]">
                        <img
                          src={srv.image}
                          alt={srv.name}
                          className="h-10 w-12 rounded-md object-cover border border-border-subtle shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-ink truncate">{srv.name}</p>
                          <p className="text-[11px] text-muted truncate">
                            {srv.isIllustrative
                              ? 'Conteúdo ilustrativo a validar'
                              : srv.focusLabel}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 hidden md:table-cell max-w-[380px]">
                      <p className="text-muted line-clamp-2 leading-relaxed">{srv.summary}</p>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          onChange(
                            services.map((s) =>
                              s.id === srv.id ? { ...s, active: !s.active } : s,
                            ),
                            `Serviço "${srv.name}" ${srv.active ? 'pausado' : 'ativado'}.`,
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:underline cursor-pointer"
                      >
                        <span
                          className={cn(
                            'h-1.5 w-1.5 rounded-full',
                            srv.active ? 'bg-turquoise' : 'bg-muted/40',
                          )}
                          aria-hidden="true"
                        />
                        <span className={srv.active ? 'text-turquoise' : 'text-muted'}>
                          {srv.active ? 'Ativo' : 'Pausado'}
                        </span>
                      </button>
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openModal(srv)}
                          aria-label={`Editar ${srv.name}`}
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-subtle bg-white px-2.5 text-xs font-medium text-ink hover:bg-[#f6f8f9] cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5 text-turquoise" />
                          <span>Editar</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPendingDelete(srv)}
                          aria-label={`Remover ${srv.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-white text-muted hover:text-rose cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <CmsModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Editar: ${editing.name}` : 'Novo serviço'}
        subtitle="Edite como este atendimento aparece no site da clínica."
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
              form="cms-service-form"
              className="rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Salvar serviço
            </button>
          </>
        }
      >
        <form id="cms-service-form" onSubmit={handleSave} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <img
              src={image}
              alt="Prévia"
              className="h-20 w-28 rounded-lg border border-border-subtle object-cover shrink-0"
            />
            <label className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-[#fafbfc] px-3 py-2 text-xs font-medium text-ink hover:bg-[#f3f5f7] cursor-pointer">
              <Upload className="h-3.5 w-3.5 text-turquoise" />
              <span>Trocar foto por arquivo local</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleUploadImage}
                className="sr-only"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Nome do serviço *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Pilates Clínico"
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Categoria</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Descrição simples *</label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full rounded-lg border border-border-subtle bg-[#fafbfc] p-3 text-xs text-ink"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">
              Mensagem pronta para WhatsApp
            </label>
            <textarea
              rows={2}
              value={bookingTemplate}
              onChange={(e) => setBookingTemplate(e.target.value)}
              className="w-full rounded-lg border border-border-subtle bg-[#fafbfc] p-3 text-xs text-ink"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={isIllustrative}
              onChange={(e) => setIsIllustrative(e.target.checked)}
              className="accent-rose h-4 w-4"
            />
            <span>Marcar como conteúdo ilustrativo a validar com a clínica</span>
          </label>
        </form>
      </CmsModal>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return;
          onChange(
            services.filter((s) => s.id !== pendingDelete.id),
            `Serviço "${pendingDelete.name}" removido.`,
          );
          onNotify('info', 'Serviço removido', 'A lista de atendimentos foi atualizada.');
        }}
        title="Remover serviço"
        description={`Deseja remover "${pendingDelete?.name ?? ''}" da lista de serviços?`}
        confirmLabel="Remover serviço"
      />
    </div>
  );
}
