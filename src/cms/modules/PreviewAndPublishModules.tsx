import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Moon,
  RotateCcw,
  Send,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { PLAN_META, countPendingSections } from '@/src/cms/initialData';
import { useCmsTheme } from '@/src/cms/theme/CmsThemeContext';
import type { CmsAppearance, CmsAppState, PlanTier } from '@/src/cms/types';
import { cn } from '@/src/lib/cn';
import { ConfirmDialog } from '@/src/cms/components/CmsModal';

// ---------------------------------------------------------------------------
// 1. CONFIGURAÇÕES GERAIS (Publicação, Revisão e Restauração)
// ---------------------------------------------------------------------------
interface SettingsModuleProps {
  plan: PlanTier;
  state: CmsAppState;
  onPublish: () => void;
  onResetDemo: () => void;
  onOpenFullSite: () => void;
}

export function SettingsModule({
  plan,
  state,
  onPublish,
  onResetDemo,
  onOpenFullSite,
}: SettingsModuleProps) {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const sectionStatuses = countPendingSections(state.working, state.published).filter((item) => {
    if (plan === 'profissional') {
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

  const pendingCount = sectionStatuses.filter((s) => s.changed).length;

  return (
    <div className="space-y-7">
      <div className="space-y-0.5">
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          Configurações gerais
        </h2>
        <p className="text-xs text-muted">
          Revise alterações pendentes, publique na prévia ou restaure os dados originais da demonstração.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-xl border border-border-subtle bg-white p-6 space-y-5">
          <div className="border-b border-border-subtle pb-4 space-y-1">
            <h3 className="text-sm font-semibold text-ink">Situação das seções do site</h3>
            <p className="text-xs text-muted">
              Confira o que foi editado nesta sessão antes de publicar na prévia.
            </p>
          </div>

          <div className="divide-y divide-border-subtle rounded-lg border border-border-subtle bg-[#fafbfc]">
            {sectionStatuses.map((item) => (
              <div
                key={item.section}
                className="flex items-center justify-between px-4 py-2.5 text-xs"
              >
                <span className="font-medium text-ink">{item.section}</span>
                <span className={item.changed ? 'text-turquoise font-semibold' : 'text-muted'}>
                  {item.changed ? 'Pendente' : 'Atualizado'}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onPublish}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-turquoise px-4 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Publicar alterações ({pendingCount})</span>
            </button>

            <button
              type="button"
              onClick={onOpenFullSite}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-border-subtle bg-white px-4 text-xs font-medium text-ink hover:bg-[#f6f8f9] cursor-pointer"
            >
              <ExternalLink className="h-3.5 w-3.5 text-turquoise" />
              <span>Abrir site completo</span>
            </button>
          </div>
        </section>

        <aside className="lg:col-span-5 rounded-xl border border-border-subtle bg-white p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-ink">Demonstração local</h3>
            <p className="text-xs leading-relaxed text-muted">
              Esta demonstração funciona localmente no navegador para apresentar os recursos da
              Fisio Life sem gravação em servidor externo.
            </p>
            <div className="rounded-lg border border-border-subtle bg-[#fafbfc] p-3.5 text-xs space-y-1">
              <p className="text-muted">Última publicação na sessão</p>
              <p className="font-mono font-semibold text-ink tabular-nums">
                {state.lastPublishedAt ?? 'Ainda não publicada'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-border-subtle bg-white px-4 text-xs font-medium text-ink hover:bg-[#f6f8f9] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-muted" />
            <span>Restaurar demonstração original</span>
          </button>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        onConfirm={onResetDemo}
        title="Restaurar demonstração original"
        description="Todas as edições de textos, fotos, serviços e aparência feitas nesta sessão voltarão ao estado inicial."
        confirmLabel="Restaurar tudo"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. APARÊNCIA (Ajustes visuais preservando a identidade Fisio Life)
// ---------------------------------------------------------------------------
interface AppearanceModuleProps {
  appearance: CmsAppearance;
  onChange: (next: CmsAppearance, summary: string) => void;
  onNotify: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export function AppearanceModule({
  appearance,
  onChange,
  onNotify,
}: AppearanceModuleProps) {
  const { theme: cmsTheme, setTheme: setCmsTheme } = useCmsTheme();

  const update = (partial: Partial<CmsAppearance>, summary: string) => {
    onChange({ ...appearance, ...partial }, summary);
    onNotify('success', 'Aparência atualizada', 'Preferência aplicada na prévia.');
  };

  return (
    <div className="space-y-6">
      <div className="space-y-0.5">
        <h2 className="text-xl font-semibold tracking-tight text-ink">Aparência</h2>
        <p className="text-xs text-muted">
          Escolha o tema do painel administrativo e personalize destaques mantendo a identidade da Fisio Life.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-xl border border-border-subtle bg-white p-6 space-y-6">
          {/* Tema claro ou escuro do painel */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-ink">Tema do painel administrativo</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  if (cmsTheme === 'light') return;
                  setCmsTheme('light');
                  onNotify('success', 'Tema claro ativado', 'O painel administrativo agora usa o tema claro.');
                }}
                aria-pressed={cmsTheme === 'light'}
                className={cn(
                  'rounded-xl border p-4 text-left transition-colors cursor-pointer flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise',
                  cmsTheme === 'light'
                    ? 'border-turquoise bg-turquoise-soft/50'
                    : 'border-border-subtle bg-[#fafbfc] hover:bg-white',
                )}
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E1E8E8] bg-[#F5F7F7] text-[#087F83]">
                  <Sun className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-ink">Tema claro</p>
                  <p className="text-[11px] text-muted">
                    Fundo claro (#F5F7F7) e cartões leves (#FFFFFF)
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (cmsTheme === 'dark') return;
                  setCmsTheme('dark');
                  onNotify('success', 'Tema escuro ativado', 'O painel administrativo agora usa o tema escuro.');
                }}
                aria-pressed={cmsTheme === 'dark'}
                className={cn(
                  'rounded-xl border p-4 text-left transition-colors cursor-pointer flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise',
                  cmsTheme === 'dark'
                    ? 'border-turquoise bg-turquoise-soft/60'
                    : 'border-border-subtle bg-[#fafbfc] hover:bg-white',
                )}
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#343E44] bg-[#101317] text-[#63D5C8]">
                  <Moon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-ink">Tema escuro</p>
                  <p className="text-[11px] text-muted">
                    Modo noturno (#101317) com turquesa suave (#63D5C8)
                  </p>
                </div>
              </button>
            </div>
          </div>

          <div className="space-y-2.5 border-t border-border-subtle pt-5">
            <p className="text-xs font-semibold text-ink">Cor de destaque nos gráficos e botões</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  {
                    id: 'turquoise',
                    label: 'Turquesa Fisio Life',
                    desc: 'Principal da clínica (padrão)',
                    swatch: 'var(--fl-turquoise)',
                  },
                  {
                    id: 'rose',
                    label: 'Rosa Suave',
                    desc: 'Tom acolhedor complementar',
                    swatch: '#E9A5C2',
                  },
                ] as const
              ).map((item) => {
                const selected = appearance.accentPreference === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      update(
                        { accentPreference: item.id },
                        `Cor de destaque alterada para ${item.label}.`,
                      )
                    }
                    className={cn(
                      'rounded-xl border p-4 text-left transition-colors cursor-pointer flex items-start gap-3',
                      selected
                        ? 'border-turquoise bg-turquoise-soft/35'
                        : 'border-border-subtle bg-[#fafbfc] hover:bg-white',
                    )}
                  >
                    <span
                      className="h-5 w-5 rounded-full shrink-0 mt-0.5 border border-black/10"
                      style={{ backgroundColor: item.swatch }}
                    />
                    <div className="space-y-0.5">
                      <p className="text-xs font-semibold text-ink">{item.label}</p>
                      <p className="text-[11px] text-muted">{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 border-t border-border-subtle pt-5">
            <p className="text-xs font-semibold text-ink">Elementos da apresentação</p>
            <label className="flex items-center justify-between rounded-lg border border-border-subtle bg-[#fafbfc] px-4 py-3 text-xs cursor-pointer">
              <div>
                <p className="font-medium text-ink">Selo no vídeo de boas-vindas</p>
                <p className="text-[11px] text-muted">Exibe identificação discreta na abertura</p>
              </div>
              <input
                type="checkbox"
                checked={appearance.showWelcomeBadge}
                onChange={(e) =>
                  update(
                    { showWelcomeBadge: e.target.checked },
                    'Selo do vídeo de boas-vindas atualizado.',
                  )
                }
                className="accent-turquoise h-4 w-4"
              />
            </label>

            <label className="flex items-center justify-between rounded-lg border border-border-subtle bg-[#fafbfc] px-4 py-3 text-xs cursor-pointer">
              <div>
                <p className="font-medium text-ink">Bloco de localização no rodapé</p>
                <p className="text-[11px] text-muted">Mostra o atalho direto para o mapa da clínica</p>
              </div>
              <input
                type="checkbox"
                checked={appearance.showClinicMapPreview}
                onChange={(e) =>
                  update(
                    { showClinicMapPreview: e.target.checked },
                    'Exibição do mapa no rodapé atualizada.',
                  )
                }
                className="accent-turquoise h-4 w-4"
              />
            </label>
          </div>
        </section>

        <aside className="lg:col-span-5 rounded-xl border border-border-subtle bg-white p-6 space-y-4 h-fit">
          <h3 className="text-sm font-semibold text-ink">
            {cmsTheme === 'dark' ? 'Paleta do painel · Tema escuro' : 'Paleta do painel · Tema claro'}
          </h3>
          <p className="text-xs text-muted leading-relaxed">
            O site público mantém a paleta original da Fisio Life, enquanto o painel alterna com conforto entre claro e escuro.
          </p>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            {(cmsTheme === 'dark'
              ? [
                  { name: 'Fundo principal', hex: '#101317' },
                  { name: 'Cards', hex: '#20262B' },
                  { name: 'Turquesa principal', hex: '#63D5C8' },
                  { name: 'Rosa destaque', hex: '#E9A5C2' },
                ]
              : [
                  { name: 'Fundo principal', hex: '#F5F7F7' },
                  { name: 'Cards', hex: '#FFFFFF' },
                  { name: 'Turquesa principal', hex: '#087F83' },
                  { name: 'Rosa destaque', hex: '#E9A5C2' },
                ]
            ).map((c) => (
              <div
                key={c.name}
                className="flex items-center gap-2.5 rounded-lg border border-border-subtle p-2.5"
              >
                <span
                  className="h-5 w-5 rounded border border-border-strong shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <div className="min-w-0">
                  <p className="font-medium text-ink truncate">{c.name}</p>
                  <p className="font-mono text-[10px] text-muted">{c.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. PERFIL E ACESSO (Sessão local + Seletor claro de Planos Profissional vs Premium)
// ---------------------------------------------------------------------------
interface ProfileAccessModuleProps {
  plan: PlanTier;
  onSelectPlan: (plan: PlanTier) => void;
  onOpenFullSite: () => void;
}

export function ProfileAccessModule({
  plan,
  onSelectPlan,
  onOpenFullSite,
}: ProfileAccessModuleProps) {
  return (
    <div className="space-y-7">
      <div className="space-y-0.5">
        <h2 className="text-xl font-semibold tracking-tight text-ink">Perfil e acesso</h2>
        <p className="text-xs text-muted">
          Dados da conta demonstrativa e seleção de nível do painel comercial.
        </p>
      </div>

      {/* Resumo discreto do perfil */}
      <section className="rounded-xl border border-border-subtle bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-turquoise-soft/50 text-turquoise font-semibold text-sm flex items-center justify-center shrink-0">
            FL
          </div>
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-ink">Administração Fisio Life</p>
            <p className="text-xs text-muted">
              Formiga, MG · Modo de demonstração local no navegador
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-turquoise font-medium">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Sessão ativa</span>
          </span>
          <button
            type="button"
            onClick={onOpenFullSite}
            className="rounded-lg border border-border-subtle bg-white px-3.5 py-2 text-xs font-medium text-ink hover:bg-[#f6f8f9] cursor-pointer"
          >
            Voltar ao site
          </button>
        </div>
      </section>

      {/* Seletor comercial claro dos planos */}
      <section className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-ink">
            Versão do painel em demonstração
          </h3>
          <p className="text-xs text-muted">
            Alterne entre Profissional e Premium para validar permissões e módulos exclusivos.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {(['profissional', 'premium'] as const).map((tier) => {
            const meta = PLAN_META[tier];
            const active = plan === tier;
            return (
              <div
                key={tier}
                className={cn(
                  'rounded-xl border bg-white p-6 flex flex-col justify-between gap-5',
                  active
                    ? tier === 'premium'
                      ? 'border-rose/50'
                      : 'border-turquoise/55'
                    : 'border-border-subtle',
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-3">
                    <div>
                      <h4 className="text-base font-semibold text-ink">{meta.name}</h4>
                      <p className="mt-0.5 text-xs text-muted">{meta.summary}</p>
                    </div>
                    <span className="font-mono text-base font-semibold text-ink tabular-nums shrink-0">
                      {meta.priceLabel}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {meta.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-ink">
                        <CheckCircle2
                          className={cn(
                            'h-4 w-4 shrink-0 mt-0.5',
                            tier === 'premium' ? 'text-rose' : 'text-turquoise',
                          )}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier)}
                  className={cn(
                    'w-full rounded-lg px-4 py-2.5 text-xs font-semibold cursor-pointer transition-colors',
                    active
                      ? 'border border-border-strong bg-[#fafbfc] text-ink'
                      : tier === 'premium'
                        ? 'bg-rose text-white hover:opacity-95'
                        : 'bg-turquoise text-white hover:bg-turquoise-vivid',
                  )}
                >
                  {active ? 'Plano ativo no momento' : `Demonstrar ${meta.shortName}`}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
