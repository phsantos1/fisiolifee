import { CheckCircle2, ExternalLink, RotateCcw, Send } from 'lucide-react';
import { PLAN_META, countPendingSections } from '@/src/cms/initialData';
import type { CmsAppState, PlanTier } from '@/src/cms/types';
import { cn } from '@/src/lib/cn';

interface SettingsModuleProps {
  plan: PlanTier;
  state: CmsAppState;
  onSelectPlan: (plan: PlanTier) => void;
  onPublish: () => void;
  onResetDemo: () => void;
  onOpenFullSite: () => void;
}

export function SettingsModule({
  plan,
  state,
  onSelectPlan,
  onPublish,
  onResetDemo,
  onOpenFullSite,
}: SettingsModuleProps) {
  const sectionStatuses = countPendingSections(state.working, state.published).filter((item) => {
    if (plan === 'profissional') {
      return [
        'Textos do site',
        'Fotos',
        'Serviços',
        'Banners',
        'Contato e endereço',
        'Redes sociais',
      ].includes(item.section);
    }
    return true;
  });

  const pendingCount = sectionStatuses.filter((s) => s.changed).length;

  return (
    <div className="space-y-8">
      {/* Publicação & Demonstração Local */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-xl border border-border-subtle bg-white p-6 shadow-[0_1px_2px_rgba(17,42,54,0.03)] space-y-5">
          <div className="border-b border-border-subtle pb-4 space-y-1">
            <h2 className="text-base font-semibold text-ink">Publicação e prévia</h2>
            <p className="text-xs text-muted">
              Confira o que foi alterado nesta sessão antes de atualizar a versão publicada.
            </p>
          </div>

          <div className="space-y-2">
            {sectionStatuses.map((item) => (
              <div
                key={item.section}
                className="flex items-center justify-between rounded-lg border border-border-subtle bg-canvas/55 px-4 py-2.5 text-xs"
              >
                <span className="font-medium text-ink">{item.section}</span>
                <span className={item.changed ? 'text-turquoise font-semibold' : 'text-muted'}>
                  {item.changed ? 'Com alterações' : 'Atualizado'}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border-subtle">
            <button
              type="button"
              onClick={onPublish}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-turquoise px-5 py-2 text-xs font-semibold text-white hover:bg-turquoise-vivid cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Publicar alterações ({pendingCount})</span>
            </button>

            <button
              type="button"
              onClick={onOpenFullSite}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border-subtle bg-white px-4 py-2 text-xs font-medium text-ink hover:bg-canvas cursor-pointer"
            >
              <ExternalLink className="h-3.5 w-3.5 text-turquoise" />
              <span>Abrir prévia em tela cheia</span>
            </button>
          </div>
        </section>

        <aside className="lg:col-span-5 rounded-xl border border-border-subtle bg-white p-6 shadow-[0_1px_2px_rgba(17,42,54,0.03)] flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <h2 className="text-base font-semibold text-ink">Sobre esta demonstração</h2>
            <p className="text-xs leading-relaxed text-muted">
              Esta aplicação funciona diretamente no navegador para apresentar os dois níveis do
              painel administrativo da Fisio Life. Não há conexão com servidor nem gravação em
              banco de dados real.
            </p>
            <p className="text-xs text-ink">
              Última publicação nesta sessão:{' '}
              <strong className="font-mono tabular-nums">
                {state.lastPublishedAt ?? 'Ainda não publicada'}
              </strong>
            </p>
          </div>

          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-subtle bg-canvas px-4 py-2.5 text-xs font-medium text-ink hover:bg-surface cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-muted" />
            <span>Restaurar demonstração original</span>
          </button>
        </aside>
      </div>

      {/* Comparativo Claro dos Planos */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-ink">
            Escolha a versão do painel para demonstrar
          </h2>
          <p className="text-xs text-muted">
            Alternar o plano muda os menus laterais, as permissões exibidas e os recursos da prévia.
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
                  'rounded-xl border bg-white p-6 shadow-[0_1px_2px_rgba(17,42,54,0.03)] flex flex-col justify-between gap-5',
                  tier === 'premium' ? 'border-rose/35' : 'border-border-subtle',
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-3">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        {meta.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted">{meta.summary}</p>
                    </div>
                    <span className="font-mono text-lg font-semibold text-ink tabular-nums shrink-0">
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
                      ? 'border border-border-strong bg-canvas text-ink'
                      : tier === 'premium'
                        ? 'bg-rose text-white hover:opacity-95'
                        : 'bg-turquoise text-white hover:bg-turquoise-vivid',
                  )}
                >
                  {active ? 'Plano ativo agora' : `Demonstrar ${meta.shortName}`}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
