import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Eye,
  EyeOff,
  Instagram,
  Link2,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { isValidUrlOrLocalAsset, readImageFileAsDataUrl } from '@/src/cms/initialData';
import type { CmsContactInfo, CmsPhoto, CmsSocialLink } from '@/src/cms/types';
import { cn } from '@/src/lib/cn';
import { CmsModal, ConfirmDialog } from '@/src/cms/components/CmsModal';

// ---------------------------------------------------------------------------
// 1. FOTOS E IMAGENS (Galeria limpa com origem no site, substituição e confirmação)
// ---------------------------------------------------------------------------
interface PhotosModuleProps {
  photos: CmsPhoto[];
  onChange: (next: CmsPhoto[], summary: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export function PhotosModule({ photos, onChange, onNotify }: PhotosModuleProps) {
  const [filter, setFilter] = useState<'Todas' | CmsPhoto['category']>('Todas');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CmsPhoto | null>(null);
  const [pendingDelete, setPendingDelete] = useState<CmsPhoto | null>(null);

  const [formTitle, setFormTitle] = useState('');
  const [formCaption, setFormCaption] = useState('');
  const [formCategory, setFormCategory] =
    useState<CmsPhoto['category']>('Clientes em prática');
  const [formSrc, setFormSrc] = useState('');
  const [formIsLocal, setFormIsLocal] = useState(false);

  const filtered = photos.filter((p) => (filter === 'Todas' ? true : p.category === filter));

  const getUsageLabel = (photo: CmsPhoto) => {
    if (photo.id === 'photo-team') return 'Seção Sobre · Equipe';
    if (photo.category === 'Clientes em prática') return 'Galeria · Clientes';
    if (photo.category === 'Aparelhos & Estúdio') return 'Galeria · Estúdio';
    return 'Seção Equipe';
  };

  const openAddModal = () => {
    setEditing(null);
    setFormTitle('');
    setFormCaption('');
    setFormCategory('Clientes em prática');
    setFormSrc('');
    setFormIsLocal(false);
    setModalOpen(true);
  };

  const openEditModal = (photo: CmsPhoto) => {
    setEditing(photo);
    setFormTitle(photo.title);
    setFormCaption(photo.caption);
    setFormCategory(photo.category);
    setFormSrc(photo.src);
    setFormIsLocal(Boolean(photo.isLocalUpload));
    setModalOpen(true);
  };

  const handleUploadInModal = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      setFormSrc(dataUrl);
      setFormIsLocal(true);
      if (!formTitle) {
        setFormTitle(file.name.replace(/\.[^.]+$/, ''));
      }
      onNotify('info', 'Foto selecionada', 'Clique em salvar para incluir na galeria.');
    } catch (err) {
      onNotify(
        'error',
        'Erro ao abrir foto',
        err instanceof Error ? err.message : 'Arquivo inválido.',
      );
    }
  };

  const handleReplaceDirect = async (photoId: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      const target = photos.find((p) => p.id === photoId);
      onChange(
        photos.map((p) => (p.id === photoId ? { ...p, src: dataUrl, isLocalUpload: true } : p)),
        `Foto "${target?.title ?? ''}" substituída por arquivo local.`,
      );
      onNotify('success', 'Foto substituída', 'A nova imagem já aparece na prévia do site.');
    } catch (err) {
      onNotify(
        'error',
        'Não foi possível trocar a foto',
        err instanceof Error ? err.message : 'Selecione PNG, JPG ou WEBP.',
      );
    }
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formSrc.trim()) {
      onNotify('error', 'Faltam informações', 'Escolha uma imagem e dê um nome curto para ela.');
      return;
    }

    if (editing) {
      onChange(
        photos.map((p) =>
          p.id === editing.id
            ? {
                ...p,
                title: formTitle.trim(),
                caption: formCaption.trim(),
                alt: formTitle.trim(),
                category: formCategory,
                src: formSrc,
                isLocalUpload: formIsLocal,
              }
            : p,
        ),
        `Foto "${formTitle.trim()}" atualizada.`,
      );
      onNotify('success', 'Foto atualizada', 'Alteração aplicada na galeria.');
    } else {
      const created: CmsPhoto = {
        id: `photo-${Date.now()}`,
        title: formTitle.trim(),
        caption: formCaption.trim() || 'Registro da clínica Fisio Life',
        alt: formTitle.trim(),
        category: formCategory,
        src: formSrc,
        visible: true,
        isLocalUpload: formIsLocal,
      };
      onChange([created, ...photos], `Nova foto "${created.title}" adicionada.`);
      onNotify('success', 'Foto adicionada', 'Nova imagem incluída na galeria do site.');
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-0.5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Fotos e imagens</h2>
          <p className="text-xs text-muted">
            Substitua imagens por arquivos locais ou controle o que fica visível na galeria do site.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-turquoise px-4 text-xs font-semibold text-white hover:bg-turquoise-vivid transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Adicionar foto</span>
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Filtrar fotos"
        className="inline-flex flex-wrap gap-1 rounded-lg border border-border-subtle bg-white p-0.5"
      >
        {(['Todas', 'Clientes em prática', 'Aparelhos & Estúdio', 'Equipe'] as const).map(
          (cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              onClick={() => setFilter(cat)}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap',
                filter === cat ? 'bg-turquoise text-white' : 'text-muted hover:text-ink',
              )}
            >
              {cat}
            </button>
          ),
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border-subtle bg-white p-12 text-center space-y-3">
          <p className="text-base font-semibold text-ink">Nenhuma foto nesta categoria</p>
          <p className="text-xs text-muted">
            Envie uma foto do seu computador ou celular para aparecer aqui e na prévia do site.
          </p>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Adicionar foto</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((photo) => (
            <article
              key={photo.id}
              className="rounded-xl border border-border-subtle bg-white overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-[#f4f6f7] overflow-hidden border-b border-border-subtle">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className={cn(
                      'h-full w-full object-cover transition-opacity',
                      !photo.visible && 'opacity-45 grayscale',
                    )}
                  />
                </div>
                <div className="p-4 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
                    <span>{getUsageLabel(photo)}</span>
                    <span className={photo.visible ? 'text-turquoise font-medium' : 'text-muted'}>
                      {photo.visible ? 'Visível' : 'Oculta'}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-ink">{photo.title}</h3>
                  <p className="text-xs text-muted line-clamp-1">{photo.caption}</p>
                </div>
              </div>

              <div className="border-t border-border-subtle px-4 py-3 flex items-center justify-between gap-2 bg-[#fafbfc]">
                <label className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-subtle bg-white px-3 text-xs font-medium text-ink hover:bg-[#f4f6f7] cursor-pointer">
                  <Upload className="h-3.5 w-3.5 text-turquoise" aria-hidden="true" />
                  <span>Alterar imagem</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleReplaceDirect(photo.id, e)}
                    className="sr-only"
                  />
                </label>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditModal(photo)}
                    aria-label={`Editar ${photo.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-white text-muted hover:text-ink cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange(
                        photos.map((p) =>
                          p.id === photo.id ? { ...p, visible: !p.visible } : p,
                        ),
                        `Visibilidade de "${photo.title}" alterada.`,
                      )
                    }
                    aria-label={photo.visible ? `Ocultar ${photo.title}` : `Mostrar ${photo.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-white text-muted hover:text-ink cursor-pointer"
                  >
                    {photo.visible ? (
                      <Eye className="h-3.5 w-3.5" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(photo)}
                    aria-label={`Remover ${photo.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-white text-muted hover:text-rose cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <CmsModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Editar foto' : 'Adicionar foto'}
        subtitle="Escolha uma imagem do seu computador ou celular."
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
              form="cms-photo-form"
              className="rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Salvar foto
            </button>
          </>
        }
      >
        <form id="cms-photo-form" onSubmit={handleSave} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <div className="w-full sm:w-40 aspect-[4/3] rounded-lg border border-border-subtle bg-[#fafbfc] overflow-hidden shrink-0 flex items-center justify-center">
              {formSrc ? (
                <img src={formSrc} alt="Prévia" className="h-full w-full object-cover" />
              ) : (
                <span className="text-xs text-muted text-center px-2">Sem imagem</span>
              )}
            </div>
            <label className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-[#fafbfc] px-3.5 py-2 text-xs font-medium text-ink hover:bg-[#f3f5f7] cursor-pointer">
              <Upload className="h-3.5 w-3.5 text-turquoise" />
              <span>Escolher arquivo do computador</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleUploadInModal}
                className="sr-only"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Nome da foto *</label>
              <input
                type="text"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="Ex.: Aula de Pilates no Cadillac"
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">Categoria</label>
              <select
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value as CmsPhoto['category'])}
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
              >
                <option value="Clientes em prática">Clientes em prática</option>
                <option value="Aparelhos & Estúdio">Aparelhos &amp; Estúdio</option>
                <option value="Equipe">Equipe</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Legenda curta</label>
            <input
              type="text"
              value={formCaption}
              onChange={(e) => setFormCaption(e.target.value)}
              placeholder="Descrição breve que aparece abaixo da foto"
              className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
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
            photos.filter((p) => p.id !== pendingDelete.id),
            `Foto "${pendingDelete.title}" removida.`,
          );
          onNotify('info', 'Foto removida', 'A galeria do site foi atualizada.');
        }}
        title="Remover foto"
        description={`Deseja remover "${pendingDelete?.title ?? ''}" da galeria do site?`}
        confirmLabel="Remover foto"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. CONTATO (Endereço, WhatsApp e Redes Sociais com visualização limpa)
// ---------------------------------------------------------------------------
interface ContactSectionProps {
  contact: CmsContactInfo;
  socials: CmsSocialLink[];
  onChangeContact: (next: CmsContactInfo, summary: string) => void;
  onChangeSocials: (next: CmsSocialLink[], summary: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export function ContactModule({
  contact,
  socials,
  onChangeContact,
  onChangeSocials,
  onNotify,
}: ContactSectionProps) {
  const [tab, setTab] = useState<'info' | 'social'>('info');
  const [form, setForm] = useState<CmsContactInfo>(contact);

  const [socialModalOpen, setSocialModalOpen] = useState(false);
  const [editingSocial, setEditingSocial] = useState<CmsSocialLink | null>(null);
  const [pendingDeleteSocial, setPendingDeleteSocial] = useState<CmsSocialLink | null>(null);
  const [network, setNetwork] = useState<CmsSocialLink['network']>('Instagram');
  const [handle, setHandle] = useState('');
  const [url, setUrl] = useState('');

  const handleSaveContact = (e: FormEvent) => {
    e.preventDefault();
    if (!form.streetAddress.trim() || !form.whatsappDisplay.trim()) {
      onNotify('error', 'Campos obrigatórios', 'Preencha o endereço e o número de WhatsApp.');
      return;
    }
    onChangeContact(form, 'Endereço e WhatsApp atualizados.');
    onNotify('success', 'Contato salvo', 'Os dados já aparecem na prévia do site.');
  };

  const openSocialModal = (item?: CmsSocialLink) => {
    if (item) {
      setEditingSocial(item);
      setNetwork(item.network);
      setHandle(item.handle);
      setUrl(item.url);
    } else {
      setEditingSocial(null);
      setNetwork('Instagram');
      setHandle('');
      setUrl('https://');
    }
    setSocialModalOpen(true);
  };

  const handleSaveSocial = (e: FormEvent) => {
    e.preventDefault();
    if (!handle.trim() || !isValidUrlOrLocalAsset(url)) {
      onNotify(
        'error',
        'Endereço inválido',
        'Informe o usuário e um link válido começando com https://.',
      );
      return;
    }

    if (editingSocial) {
      onChangeSocials(
        socials.map((s) =>
          s.id === editingSocial.id
            ? { ...s, network, handle: handle.trim(), url: url.trim() }
            : s,
        ),
        `Canal ${network} atualizado.`,
      );
      onNotify('success', 'Rede social atualizada', 'Canal salvo com sucesso.');
    } else {
      onChangeSocials(
        [
          ...socials,
          {
            id: `soc-${Date.now()}`,
            network,
            handle: handle.trim(),
            url: url.trim(),
            active: true,
          },
        ],
        `Rede ${network} adicionada.`,
      );
      onNotify('success', 'Canal adicionado', `${network} incluído no site.`);
    }
    setSocialModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-0.5">
        <h2 className="text-xl font-semibold tracking-tight text-ink">Contato</h2>
        <p className="text-xs text-muted">
          Mantenha endereço, WhatsApp, horários e redes sociais sempre atualizados no site.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Opções de contato"
        className="inline-flex gap-1 rounded-lg border border-border-subtle bg-white p-0.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'info'}
          onClick={() => setTab('info')}
          className={cn(
            'rounded-md px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors',
            tab === 'info' ? 'bg-turquoise text-white' : 'text-muted hover:text-ink',
          )}
        >
          Endereço e WhatsApp
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'social'}
          onClick={() => setTab('social')}
          className={cn(
            'rounded-md px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors',
            tab === 'social' ? 'bg-turquoise text-white' : 'text-muted hover:text-ink',
          )}
        >
          Redes sociais
        </button>
      </div>

      {tab === 'info' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSaveContact}
            className="lg:col-span-8 rounded-xl border border-border-subtle bg-white p-6 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-ink">Nome da clínica</label>
                <input
                  type="text"
                  value={form.clinicName}
                  onChange={(e) => setForm({ ...form, clinicName: e.target.value })}
                  className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-ink">WhatsApp exibido *</label>
                <input
                  type="text"
                  value={form.whatsappDisplay}
                  onChange={(e) => setForm({ ...form, whatsappDisplay: e.target.value })}
                  className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink font-mono tabular-nums"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-ink">Rua, número e bairro *</label>
                <input
                  type="text"
                  value={form.streetAddress}
                  onChange={(e) => setForm({ ...form, streetAddress: e.target.value })}
                  className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-ink">Cidade e Estado</label>
                <input
                  type="text"
                  value={form.cityState}
                  onChange={(e) => setForm({ ...form, cityState: e.target.value })}
                  className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">
                Observação sobre horários
              </label>
              <input
                type="text"
                value={form.hoursNote}
                onChange={(e) => setForm({ ...form, hoursNote: e.target.value })}
                className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-ink">
                Mensagem automática ao abrir WhatsApp
              </label>
              <textarea
                rows={3}
                value={form.directGreeting}
                onChange={(e) => setForm({ ...form, directGreeting: e.target.value })}
                className="w-full rounded-lg border border-border-subtle bg-[#fafbfc] p-3 text-xs text-ink"
              />
            </div>

            <div className="flex justify-end gap-2.5 border-t border-border-subtle pt-4">
              <button
                type="button"
                onClick={() => setForm(contact)}
                className="rounded-lg border border-border-subtle px-4 py-2 text-xs font-medium text-ink hover:bg-[#f6f8f9] cursor-pointer"
              >
                Desfazer
              </button>
              <button
                type="submit"
                className="rounded-lg bg-turquoise px-5 py-2 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer"
              >
                Salvar contato
              </button>
            </div>
          </form>

          <aside className="lg:col-span-4 rounded-xl border border-border-subtle bg-white p-6 space-y-4 h-fit text-xs">
            <p className="font-semibold text-ink">Prévia no rodapé</p>
            <div className="space-y-3 text-muted">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-rose shrink-0 mt-0.5" />
                <span>
                  {form.streetAddress}, {form.cityState}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-turquoise shrink-0" />
                <span className="font-mono tabular-nums text-ink">{form.whatsappDisplay}</span>
              </div>
              <p className="rounded-lg bg-[#fafbfc] border border-border-subtle p-3 leading-relaxed">
                {form.hoursNote}
              </p>
            </div>
          </aside>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted">
              Canais digitais exibidos no rodapé e nos botões de contato do site.
            </p>
            <button
              type="button"
              onClick={() => openSocialModal()}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-turquoise px-4 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Adicionar canal</span>
            </button>
          </div>

          <div className="rounded-xl border border-border-subtle bg-white overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-border-subtle bg-[#fafbfc] text-muted">
                  <th className="py-3 px-4 font-medium">Canal</th>
                  <th className="py-3 px-4 font-medium">Usuário</th>
                  <th className="py-3 px-4 font-medium">Link</th>
                  <th className="py-3 px-4 font-medium">Situação</th>
                  <th className="py-3 px-4 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {socials.map((item) => (
                  <tr key={item.id} className="hover:bg-[#fafbfc]">
                    <td className="py-3.5 px-4 font-semibold text-ink whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        {item.network === 'Instagram' ? (
                          <Instagram className="h-3.5 w-3.5 text-rose" />
                        ) : (
                          <Link2 className="h-3.5 w-3.5 text-turquoise" />
                        )}
                        {item.network}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-ink">{item.handle}</td>
                    <td className="py-3.5 px-4 text-muted font-mono truncate max-w-[260px]">
                      {item.url}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={
                          item.active ? 'text-turquoise font-medium' : 'text-muted font-medium'
                        }
                      >
                        {item.active ? 'Visível' : 'Oculto'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          onChangeSocials(
                            socials.map((s) =>
                              s.id === item.id ? { ...s, active: !s.active } : s,
                            ),
                            `Canal ${item.network} ${item.active ? 'ocultado' : 'ativado'}.`,
                          )
                        }
                        className="rounded-lg border border-border-subtle px-2.5 py-1 text-[11px] font-medium text-ink hover:bg-[#f6f8f9] cursor-pointer"
                      >
                        {item.active ? 'Ocultar' : 'Ativar'}
                      </button>
                      <button
                        type="button"
                        onClick={() => openSocialModal(item)}
                        aria-label={`Editar ${item.network}`}
                        className="rounded-lg border border-border-subtle p-1.5 text-muted hover:text-ink cursor-pointer align-middle"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteSocial(item)}
                        aria-label={`Excluir ${item.network}`}
                        className="rounded-lg border border-border-subtle p-1.5 text-muted hover:text-rose cursor-pointer align-middle"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <CmsModal
        open={socialModalOpen}
        onClose={() => setSocialModalOpen(false)}
        title={editingSocial ? 'Editar canal social' : 'Adicionar canal social'}
        size="md"
        footer={
          <>
            <button
              type="button"
              onClick={() => setSocialModalOpen(false)}
              className="rounded-lg border border-border-subtle px-4 py-2 text-xs font-medium text-ink cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form="cms-social-form"
              className="rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Salvar
            </button>
          </>
        }
      >
        <form id="cms-social-form" onSubmit={handleSaveSocial} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Rede</label>
            <select
              value={network}
              onChange={(e) => setNetwork(e.target.value as CmsSocialLink['network'])}
              className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
            >
              <option value="Instagram">Instagram</option>
              <option value="WhatsApp">WhatsApp</option>
              <option value="YouTube">YouTube</option>
              <option value="Facebook">Facebook</option>
              <option value="TikTok">TikTok</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Nome / @ *</label>
            <input
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@fisiolifeclinicaa_"
              className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-ink">Link completo *</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.instagram.com/..."
              className="min-h-10 w-full rounded-lg border border-border-subtle bg-[#fafbfc] px-3 text-xs text-ink"
            />
          </div>
        </form>
      </CmsModal>

      <ConfirmDialog
        open={Boolean(pendingDeleteSocial)}
        onClose={() => setPendingDeleteSocial(null)}
        onConfirm={() => {
          if (!pendingDeleteSocial) return;
          onChangeSocials(
            socials.filter((s) => s.id !== pendingDeleteSocial.id),
            `Canal ${pendingDeleteSocial.network} removido.`,
          );
          onNotify('info', 'Canal removido', 'Redes sociais atualizadas.');
        }}
        title="Remover canal social"
        description={`Deseja excluir o canal ${pendingDeleteSocial?.network ?? ''} (${pendingDeleteSocial?.handle ?? ''})?`}
        confirmLabel="Remover"
      />
    </div>
  );
}
