import {
  ArrowRight,
  Crown,
  ExternalLink,
  Image,
  MessageSquare,
  PenLine,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { PLAN_META } from '@/src/cms/initialData';
import type { CmsAppState, ModuleId, PlanTier } from '@/src/cms/types';
import { cn } from '@/src/lib/cn';

interface DashboardModuleProps {
  state: CmsAppState;
  pendingCount: number;
  onNavigate: (moduleId: ModuleId) => void;
  onSwitchPlan: (plan: PlanTier) => void;
  onOpenFullSite: () => void;
}

export function DashboardModule({
  state,
  pendingCount,
  onNavigate,
  onSwitchPlan,
  onOpenFullSite,
}: DashboardModuleProps) {
  const { plan, working, leads } = state;

  const activeServices = working.services.filter((s) => s.active).length;
  const visiblePhotos = working.photos.filter((p) => p.visible).length;
  const activeBanners = working.banners.filter((b) => b.active).length;
  const openLeads = leads.filter(
    (l) => l.status === 'Novo' || l.status === 'Em atendimento',
  ).length;
  const activeProducts = working.products.filter((p) => p.active).length;

  const summaryMetrics =
    plan === 'premium'
      ? [
          {
            label: 'Serviços ativos no site',
            value: activeServices,
            target: 'services' as ModuleId,
          },
          {
            label: 'Fotos visíveis',
            value: visiblePhotos,
            target: 'photos' as ModuleId,
          },
          {
            label: 'Mensagens em aberto',
            value: openLeads,
            target: 'leads' as ModuleId,
          },
          {
            label: 'Produtos no catálogo',
            value: activeProducts,
            target: 'products' as ModuleId,
          },
        ]
      : [
          {
            label: 'Serviços ativos no site',
            value: activeServices,
            target: 'services' as ModuleId,
          },
          {
            label: 'Fotos visíveis',
            value: visiblePhotos,
            target: 'photos' as ModuleId,
          },
          {
            label: 'Avisos e banners ativos',
            value: activeBanners,
            target: 'editor' as ModuleId,
          },
        ];

  const quickTasks: {
    id: ModuleId;
    title: string;
    subtitle: string;
    icon: typeof PenLine;
  }[] = [
    {
      id: 'editor',
      title: 'Editar textos e avisos',
      subtitle: 'Altere títulos e veja o resultado ao vivo ao lado.',
      icon: PenLine,
    },
    {
      id: 'photos',
      title: 'Atualizar fotos da clínica',
      subtitle: 'Troque ou adicione novas imagens do computador.',
      icon: Image,
    },
    {
      id: 'services',
      title: 'Gerenciar serviços',
      subtitle: 'Edite Pilates Clínico, Fisioterapia, RPG e outros.',
      icon: Stethoscope,
    },
    plan === 'premium'
      ? {
          id: 'leads',
          title: 'Ver mensagens recebidas',
          subtitle: 'Acompanhe pedidos de contato e responda no WhatsApp.',
          icon: MessageSquare,
        }
      : {
          id: 'contact',
          title: 'Atualizar WhatsApp e endereço',
          subtitle: 'Confira telefone, bairro Rosário e Instagram.',
          icon: Phone,
        },
  ];

  return (
    <div className="space-y-8">
      {/* Saudação simples e resumo do site */}
      <section className="rounded-xl border border-border-subtle bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(17,42,54,0.03)] flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2 max-w-[58ch]">
          <p className="text-xs font-medium text-turquoise">
            {PLAN_META[plan].name} · Demonstração local
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">
            Olá! Bem-vinda ao painel da Fisio Life.
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Por aqui você atualiza os textos, as fotos, os atendimentos e o contato do
            seu site em Formiga–MG sem complicação. Tudo o que você editar aparece na
            hora na prévia.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenFullSite}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border-subtle bg-canvas px-4 py-2 text-xs font-medium text-ink hover:bg-surface transition-colors cursor-pointer whitespace-nowrap"
          >
            <ExternalLink className="h-3.5 w-3.5 text-turquoise" aria-hidden="true" />
            <span>Abrir prévia do site</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('editor')}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-turquoise px-4 py-2 text-xs font-semibold text-white hover:bg-turquoise-vivid transition-colors cursor-pointer whitespace-nowrap"
          >
            <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Editar site</span>
          </button>
        </div>
      </section>

      {/* Aviso discreto apenas se houver edições esperando publicação */}
      {pendingCount > 0 && (
        <div className="rounded-xl border border-turquoise/35 bg-turquoise-soft/35 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-ink">
            Existem <strong className="font-mono tabular-nums">{pendingCount}</strong>{' '}
            {pendingCount === 1 ? 'área editada' : 'áreas editadas'} aguardando
            publicação na prévia.
          </span>
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className="font-semibold text-turquoise hover:underline cursor-pointer"
          >
            Revisar e publicar
          </button>
        </div>
      )}

      {/* Indicadores úteis em cards brancos limpos */}
      <section aria-label="Resumo atual do site" className="space-y-3">
        <h3 className="text-sm font-semibold text-ink">Resumo do site</h3>
        <div
          className={cn(
            'grid grid-cols-1 gap-4 sm:grid-cols-3',
            plan === 'premium' && 'lg:grid-cols-4',
          )}
        >
          {summaryMetrics.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.target)}
              className="text-left rounded-xl border border-border-subtle bg-white p-5 shadow-[0_1px_2px_rgba(17,42,54,0.03)] hover:border-turquoise/50 transition-colors cursor-pointer group"
            >
              <p className="text-xs text-muted">{item.label}</p>
              <div className="mt-2.5 flex items-baseline justify-between">
                <span className="font-display text-4xl font-semibold text-ink tabular-nums">
                  {item.value}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-muted group-hover:text-turquoise transition-colors"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Tarefas principais + Bloco discreto do outro plano */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-8 space-y-3">
          <h3 className="text-sm font-semibold text-ink">O que você deseja fazer agora?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickTasks.map((task) => {
              const Icon = task.icon;
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => onNavigate(task.id)}
                  className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-white p-5 text-left shadow-[0_1px_2px_rgba(17,42,54,0.03)] hover:border-turquoise/55 transition-colors cursor-pointer"
                >
                  <div className="rounded-lg bg-canvas p-2.5 text-turquoise shrink-0 border border-border-subtle">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-ink">{task.title}</p>
                    <p className="text-xs leading-relaxed text-muted">{task.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <aside className="lg:col-span-4 rounded-xl border border-border-subtle bg-white p-6 shadow-[0_1px_2px_rgba(17,42,54,0.03)] flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-rose">
                {plan === 'profissional' ? 'Conheça o Plano Premium' : 'Comparar versões'}
              </span>
              <Crown className="h-4 w-4 text-rose" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-ink leading-snug">
              {plan === 'profissional'
                ? 'Quer incluir catálogo, vídeos e mensagens?'
                : 'Você está vendo a experiência completa.'}
            </h3>
            <p className="text-xs leading-relaxed text-muted">
              {plan === 'profissional'
                ? 'No Plano Premium (R$ 1.497), a clínica ganha catálogo de produtos, biblioteca de vídeos, páginas extras, mensagens e histórico.'
                : 'Se quiser apresentar a versão essencial para site institucional, alterne abaixo para o Plano Profissional (R$ 997).'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSwitchPlan(plan === 'profissional' ? 'premium' : 'profissional')}
            className={cn(
              'w-full rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer',
              plan === 'profissional'
                ? 'bg-rose text-white hover:opacity-95'
                : 'border border-border-strong bg-canvas text-ink hover:bg-surface',
            )}
          >
            {plan === 'profissional'
              ? 'Ver Plano Premium (R$ 1.497)'
              : 'Voltar para Profissional (R$ 997)'}
          </button>
        </aside>
      </div>
    </div>
  );
}
