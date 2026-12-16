import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ExternalLink,
  FolderTree,
  Pencil,
  Play,
  Plus,
  Search,
  Trash2,
  Upload,
  Video,
} from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/config/clinic';
import {
  detectVideoSourceType,
  formatBrlFromCents,
  getEmbedUrl,
  isValidUrlOrLocalAsset,
  readImageFileAsDataUrl,
} from '@/src/cms/initialData';
import type {
  CmsCategory,
  CmsProduct,
  CmsService,
  CmsVideo,
} from '@/src/cms/types';
import { cn } from '@/src/lib/cn';
import { CmsModal, ConfirmDialog } from '@/src/cms/components/CmsModal';

// ---------------------------------------------------------------------------
// 1. PRODUTOS (Exclusivo Premium — Exemplos Ilustrativos)
// ---------------------------------------------------------------------------
interface ProductsModuleProps {
  products: CmsProduct[];
  categories: CmsCategory[];
  onChange: (next: CmsProduct[], summary: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export function ProductsModule({
  products,
  categories,
  onChange,
  onNotify,
}: ProductsModuleProps) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('todas');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CmsProduct | null>(null);
  const [pendingDelete, setPendingDelete] = useState<CmsProduct | null>(null);

  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');
  const [priceStr, setPriceStr] = useState('49,90');
  const [description, setDescription] = useState('');
  const [availability, setAvailability] =
    useState<CmsProduct['availability']>('Disponível');
  const [image, setImage] = useState<string>(CLINIC_CONFIG.assets.editorialPilatesDetail);

  const filtered = products.filter((p) => {
    const matchText =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    if (!matchText) return false;
    if (catFilter !== 'todas' && p.categoryId !== catFilter) return false;
    return true;
  });

  const openModal = (prod?: CmsProduct) => {
    if (prod) {
      setEditing(prod);
      setName(prod.name);
      setCategoryId(prod.categoryId);
      setPriceStr((prod.priceCents / 100).toFixed(2).replace('.', ','));
      setDescription(prod.description);
      setAvailability(prod.availability);
      setImage(prod.image);
    } else {
      setEditing(null);
      setName('');
      setCategoryId(categories[0]?.id ?? '');
      setPriceStr('59,90');
      setDescription('Item ilustrativo de demonstração comercial.');
      setAvailability('Disponível');
      setImage(CLINIC_CONFIG.assets.editorialPilatesDetail);
    }
    setModalOpen(true);
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      setImage(dataUrl);
      onNotify('info', 'Imagem carregada', 'Foto local vinculada ao produto.');
    } catch (err) {
      onNotify(
        'error',
        'Erro na imagem',
        err instanceof Error ? err.message : 'Selecione um arquivo válido.',
      );
    }
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const numeric = Number(priceStr.replace(/\./g, '').replace(',', '.'));
    if (!name.trim() || Number.isNaN(numeric) || numeric <= 0) {
      onNotify('error', 'Dados inválidos', 'Informe nome e valor numérico válido em reais.');
      return;
    }
    const priceCents = Math.round(numeric * 100);

    if (editing) {
      onChange(
        products.map((p) =>
          p.id === editing.id
            ? {
                ...p,
                name: name.trim(),
                categoryId,
                priceCents,
                description: description.trim(),
                availability,
                image,
              }
            : p,
        ),
        `Produto "${name.trim()}" atualizado.`,
      );
      onNotify('success', 'Produto atualizado', 'Alteração refletida na prévia Premium.');
    } else {
      const created: CmsProduct = {
        id: `prod-${Date.now()}`,
        name: name.trim(),
        categoryId,
        priceCents,
        description: description.trim() || 'Exemplo demonstrativo.',
        availability,
        image,
        active: true,
        isDemoExample: true,
      };
      onChange([created, ...products], `Produto "${created.name}" adicionado.`);
      onNotify('success', 'Produto adicionado', 'Item incluído no catálogo demonstrativo.');
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-0.5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Produtos</h2>
          <p className="text-xs text-muted">
            Exemplos fictícios para demonstrar o catálogo de acessórios e apoio no Plano Premium.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-turquoise px-4 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Adicionar produto</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-64">
          <Search className="h-3.5 w-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar produto..."
            className="h-9 w-full rounded-lg border border-border-subtle bg-white pl-9 pr-3 text-xs text-ink"
          />
        </div>

        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          aria-label="Filtrar por categoria"
          className="h-9 rounded-lg border border-border-subtle bg-white px-3 text-xs text-ink"
        >
          <option value="todas">Todas as categorias</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border-subtle bg-white p-12 text-center space-y-3">
          <p className="text-base font-semibold text-ink">Nenhum produto encontrado</p>
          <button
            type="button"
            onClick={() => openModal()}
            className="inline-flex items-center gap-2 rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Adicionar produto</span>
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-border-subtle bg-white divide-y divide-border-subtle">
          {filtered.map((prod) => {
            const catName =
              categories.find((c) => c.id === prod.categoryId)?.name ?? 'Sem categoria';
            return (
              <div
                key={prod.id}
                className="p-4 sm:px-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between hover:bg-[#fafbfc]"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="h-12 w-14 rounded-lg object-cover border border-border-subtle shrink-0"
                  />
                  <div className="space-y-1 min-w-0">
                    <p className="text-sm font-semibold text-ink">{prod.name}</p>
                    <p className="text-xs text-muted line-clamp-1">{prod.description}</p>
                    <p className="text-[11px] text-muted">
                      {catName} · {prod.availability}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <span className="font-mono text-sm font-semibold text-ink tabular-nums">
                    {formatBrlFromCents(prod.priceCents)}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      onChange(
                        products.map((p) =>
                          p.id === prod.id ? { ...p, active: !p.active } : p,
                        ),
                        `Visibilidade de "${prod.name}" alterada.`,
                      )
                    }
                    className="rounded-lg border border-border-subtle bg-white px-3 py-1.5 text-xs font-medium text-ink hover:bg-[#f6f8f9] cursor-pointer"
                  >
                    {prod.active ? 'Visível' : 'Oculto'}
                  </button>

                  <button
                    type="button"
                    onClick={() => openModal(prod)}
                    aria-label={`Editar ${prod.name}`}
                    className="rounded-lg border border-border-subtle bg-white p-1.5 text-muted hover:text-ink cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setPendingDelete(prod)}
                    aria-label={`Excluir ${prod.name}`}
                    className="rounded-lg border border-border-subtle bg-white p-1.5 text-muted hover:text-rose cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <CmsModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Editar produto (exemplo)' : 'Novo produto (exemplo)'}
        subtitle="Item demonstrativo exibido apenas no Plano Premium."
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
              form="cms-product-form"
              className="rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Salvar produto
            </button>
          </>
        }
      >
        <form id="cms-product-form" onSubmit={handleSave} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <img
              src={image}
              alt="Prévia do produto"
              className="h-20 w-28 rounded-lg border border-border-subtle object-cover shrink-0"
            />
            <label className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-[#fafbfc] px-3 py-2 text-xs font-medium text-ink hover:bg-[#f3f5f7] cursor-pointer">
              <Upload className="h-3.5 w-3.5 text-turquoise" />
              <span>Escolher foto local</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="sr-only" />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Nome do produto *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Meia Antiderrapante (Exemplo)"
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Valor ilustrativo (R$) *</label>
              <input
                type="text"
                value={priceStr}
                onChange={(e) => setPriceStr(e.target.value)}
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs font-mono tabular-nums text-ink"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Disponibilidade</label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value as CmsProduct['availability'])}
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
              >
                <option value="Disponível">Disponível</option>
                <option value="Sob encomenda">Sob encomenda</option>
                <option value="Indisponível">Indisponível</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Descrição</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-border-subtle bg-[#fafbfc] p-3 text-xs text-ink"
            />
          </div>
        </form>
      </CmsModal>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return;
          onChange(
            products.filter((p) => p.id !== pendingDelete.id),
            `Produto "${pendingDelete.name}" removido.`,
          );
          onNotify('info', 'Produto removido', 'Catálogo atualizado.');
        }}
        title="Remover produto"
        description={`Deseja remover "${pendingDelete?.name ?? ''}" do catálogo demonstrativo?`}
        confirmLabel="Remover produto"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. CATEGORIAS (Exclusivo Premium)
// ---------------------------------------------------------------------------
interface CategoriesModuleProps {
  categories: CmsCategory[];
  services: CmsService[];
  products: CmsProduct[];
  videos: CmsVideo[];
  onChange: (next: CmsCategory[], summary: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export function CategoriesModule({
  categories,
  services,
  products,
  videos,
  onChange,
  onNotify,
}: CategoriesModuleProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CmsCategory | null>(null);
  const [pendingDelete, setPendingDelete] = useState<CmsCategory | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [accent, setAccent] = useState<CmsCategory['accent']>('turquoise');

  const openModal = (cat?: CmsCategory) => {
    if (cat) {
      setEditing(cat);
      setName(cat.name);
      setDescription(cat.description);
      setAccent(cat.accent);
    } else {
      setEditing(null);
      setName('');
      setDescription('');
      setAccent('turquoise');
    }
    setModalOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onNotify('error', 'Nome obrigatório', 'Informe o nome da categoria.');
      return;
    }

    if (editing) {
      onChange(
        categories.map((c) =>
          c.id === editing.id
            ? { ...c, name: name.trim(), description: description.trim(), accent }
            : c,
        ),
        `Categoria "${name.trim()}" atualizada.`,
      );
      onNotify('success', 'Categoria atualizada', 'Alteração salva.');
    } else {
      const created: CmsCategory = {
        id: `cat-${Date.now()}`,
        name: name.trim(),
        description: description.trim() || 'Categoria criada na demonstração.',
        accent,
      };
      onChange([...categories, created], `Categoria "${created.name}" criada.`);
      onNotify('success', 'Categoria criada', 'Já disponível em serviços, produtos e vídeos.');
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-0.5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Categorias</h2>
          <p className="text-xs text-muted">
            Organize os atendimentos, produtos e vídeos da clínica por área.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-turquoise px-4 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Criar categoria</span>
        </button>
      </div>

      {categories.length === 0 ? (
        <div className="rounded-xl border border-border-subtle bg-white p-12 text-center space-y-3">
          <p className="text-base font-semibold text-ink">Nenhuma categoria criada</p>
          <button
            type="button"
            onClick={() => openModal()}
            className="inline-flex items-center gap-2 rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Criar categoria</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categories.map((cat) => {
            const srvCount = services.filter((s) => s.categoryId === cat.id).length;
            const prodCount = products.filter((p) => p.categoryId === cat.id).length;
            const vidCount = videos.filter((v) => v.categoryId === cat.id).length;

            return (
              <div
                key={cat.id}
                className="rounded-xl border border-border-subtle bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-semibold text-ink text-sm">
                      <FolderTree
                        className={cn(
                          'h-4 w-4',
                          cat.accent === 'rose'
                            ? 'text-rose'
                            : cat.accent === 'deep'
                              ? 'text-deep'
                              : 'text-turquoise',
                        )}
                      />
                      {cat.name}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openModal(cat)}
                        aria-label={`Editar ${cat.name}`}
                        className="rounded-lg border border-border-subtle p-1.5 text-muted hover:text-ink cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDelete(cat)}
                        aria-label={`Excluir ${cat.name}`}
                        className="rounded-lg border border-border-subtle p-1.5 text-muted hover:text-rose cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-muted leading-relaxed">{cat.description}</p>
                </div>

                <div className="border-t border-border-subtle pt-3 flex flex-wrap gap-3 text-xs text-muted font-mono tabular-nums">
                  <span>{srvCount} serviços</span>
                  <span>·</span>
                  <span>{prodCount} produtos</span>
                  <span>·</span>
                  <span>{vidCount} vídeos</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <CmsModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Editar categoria' : 'Nova categoria'}
        size="md"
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
              form="cms-cat-form"
              className="rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Salvar categoria
            </button>
          </>
        }
      >
        <form id="cms-cat-form" onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Nome da categoria *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Pilates para Gestantes"
              className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Cor de referência</label>
            <select
              value={accent}
              onChange={(e) => setAccent(e.target.value as CmsCategory['accent'])}
              className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
            >
              <option value="turquoise">Turquesa</option>
              <option value="rose">Rosa suave</option>
              <option value="deep">Azul profundo</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Descrição</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-border-subtle bg-[#fafbfc] p-3 text-xs text-ink"
            />
          </div>
        </form>
      </CmsModal>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return;
          onChange(
            categories.filter((c) => c.id !== pendingDelete.id),
            `Categoria "${pendingDelete.name}" removida.`,
          );
          onNotify('info', 'Categoria removida', 'Lista de categorias atualizada.');
        }}
        title="Remover categoria"
        description={`Deseja excluir a categoria "${pendingDelete?.name ?? ''}"?`}
        confirmLabel="Remover categoria"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. BIBLIOTECA DE VÍDEOS (Exclusivo Premium)
// ---------------------------------------------------------------------------
interface VideosModuleProps {
  videos: CmsVideo[];
  categories: CmsCategory[];
  onChange: (next: CmsVideo[], summary: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export function VideosModule({
  videos,
  categories,
  onChange,
  onNotify,
}: VideosModuleProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [previewVideo, setPreviewVideo] = useState<CmsVideo | null>(null);
  const [editing, setEditing] = useState<CmsVideo | null>(null);
  const [pendingDelete, setPendingDelete] = useState<CmsVideo | null>(null);

  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '');
  const [description, setDescription] = useState('');
  const [autoplayOnScroll, setAutoplayOnScroll] = useState(true);

  const openModal = (vid?: CmsVideo) => {
    if (vid) {
      setEditing(vid);
      setTitle(vid.title);
      setUrl(vid.url);
      setCategoryId(vid.categoryId);
      setDescription(vid.description);
      setAutoplayOnScroll(vid.autoplayOnScroll);
    } else {
      setEditing(null);
      setTitle('');
      setUrl('https://');
      setCategoryId(categories[0]?.id ?? '');
      setDescription('');
      setAutoplayOnScroll(true);
    }
    setModalOpen(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !isValidUrlOrLocalAsset(url)) {
      onNotify(
        'error',
        'Link inválido',
        'Informe o título e um link válido de vídeo (YouTube, Vimeo ou .mp4).',
      );
      return;
    }

    const sourceType = detectVideoSourceType(url.trim());

    if (editing) {
      onChange(
        videos.map((v) =>
          v.id === editing.id
            ? {
                ...v,
                title: title.trim(),
                url: url.trim(),
                categoryId,
                description: description.trim(),
                autoplayOnScroll,
                sourceType,
              }
            : v,
        ),
        `Vídeo "${title.trim()}" atualizado.`,
      );
      onNotify('success', 'Vídeo atualizado', 'Alteração salva na biblioteca.');
    } else {
      const created: CmsVideo = {
        id: `vid-${Date.now()}`,
        title: title.trim(),
        url: url.trim(),
        categoryId,
        description: description.trim() || 'Vídeo adicionado via link.',
        autoplayOnScroll,
        active: true,
        sourceType,
      };
      onChange([created, ...videos], `Vídeo "${created.title}" adicionado por link.`);
      onNotify('success', 'Vídeo adicionado', 'Novo vídeo incluído na prévia do site.');
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-0.5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Vídeos</h2>
          <p className="text-xs text-muted">
            Gerencie os vídeos reais da clínica e adicione novos por link (YouTube, Vimeo ou MP4).
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-turquoise px-4 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Adicionar vídeo por link</span>
        </button>
      </div>

      {videos.length === 0 ? (
        <div className="rounded-xl border border-border-subtle bg-white p-12 text-center space-y-3">
          <p className="text-base font-semibold text-ink">Nenhum vídeo cadastrado</p>
          <button
            type="button"
            onClick={() => openModal()}
            className="inline-flex items-center gap-2 rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Adicionar vídeo</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {videos.map((vid) => {
            const catName =
              categories.find((c) => c.id === vid.categoryId)?.name ?? 'Sem categoria';
            return (
              <article
                key={vid.id}
                className="rounded-xl border border-border-subtle bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Video className="h-3.5 w-3.5 text-turquoise" />
                      {catName}
                    </span>
                    <span
                      className={
                        vid.active ? 'text-turquoise font-medium' : 'text-muted font-medium'
                      }
                    >
                      {vid.active ? 'Visível no site' : 'Oculto'}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-ink">{vid.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{vid.description}</p>
                </div>

                <div className="border-t border-border-subtle pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setPreviewVideo(vid)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-[#fafbfc] px-3 py-1.5 text-xs font-medium text-ink hover:bg-[#f3f5f7] cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 text-turquoise" />
                    <span>Assistir</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        onChange(
                          videos.map((v) =>
                            v.id === vid.id ? { ...v, active: !v.active } : v,
                          ),
                          `Vídeo "${vid.title}" ${vid.active ? 'ocultado' : 'ativado'}.`,
                        )
                      }
                      className="rounded-lg border border-border-subtle px-2.5 py-1 text-[11px] font-medium text-ink hover:bg-[#f6f8f9] cursor-pointer"
                    >
                      {vid.active ? 'Pausar' : 'Ativar'}
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal(vid)}
                      aria-label={`Editar ${vid.title}`}
                      className="rounded-lg border border-border-subtle p-1.5 text-muted hover:text-ink cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPendingDelete(vid)}
                      aria-label={`Excluir ${vid.title}`}
                      className="rounded-lg border border-border-subtle p-1.5 text-muted hover:text-rose cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <CmsModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Editar vídeo' : 'Adicionar vídeo por link'}
        subtitle="Cole o endereço do YouTube, Vimeo ou arquivo MP4."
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
              form="cms-video-form"
              className="rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Salvar vídeo
            </button>
          </>
        }
      >
        <form id="cms-video-form" onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Título do vídeo *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: Orientação sobre RPG"
              className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Link do vídeo *</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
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

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Descrição</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-border-subtle bg-[#fafbfc] p-3 text-xs text-ink"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={autoplayOnScroll}
              onChange={(e) => setAutoplayOnScroll(e.target.checked)}
              className="accent-turquoise h-4 w-4"
            />
            <span>Iniciar mudo automaticamente ao aparecer no site</span>
          </label>
        </form>
      </CmsModal>

      <CmsModal
        open={Boolean(previewVideo)}
        onClose={() => setPreviewVideo(null)}
        title={previewVideo?.title ?? 'Vídeo'}
        subtitle={previewVideo?.description}
      >
        {previewVideo && (
          <div className="space-y-4">
            {previewVideo.sourceType === 'mp4' ? (
              <video
                src={previewVideo.url}
                controls
                autoPlay
                muted
                playsInline
                className="max-h-[60vh] w-full rounded-lg bg-deep object-contain"
              />
            ) : getEmbedUrl(previewVideo.url) ? (
              <iframe
                title={previewVideo.title}
                src={getEmbedUrl(previewVideo.url) ?? undefined}
                className="aspect-video w-full rounded-lg border border-border-subtle"
                allowFullScreen
              />
            ) : (
              <div className="rounded-lg border border-border-subtle bg-[#fafbfc] p-6 text-center space-y-3">
                <p className="text-xs text-muted">Link externo cadastrado:</p>
                <a
                  href={previewVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-turquoise hover:underline"
                >
                  <span>Abrir em nova aba</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        )}
      </CmsModal>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return;
          onChange(
            videos.filter((v) => v.id !== pendingDelete.id),
            `Vídeo "${pendingDelete.title}" removido.`,
          );
          onNotify('info', 'Vídeo removido', 'Biblioteca de vídeos atualizada.');
        }}
        title="Remover vídeo"
        description={`Deseja excluir "${pendingDelete?.title ?? ''}" da biblioteca de vídeos?`}
        confirmLabel="Remover vídeo"
      />
    </div>
  );
}
