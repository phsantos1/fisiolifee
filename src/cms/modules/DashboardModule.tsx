import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { VisitsLineChart, type VisitDataPoint } from '@/src/cms/components/VisitsLineChart';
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

type PeriodKey = '7d' | '30d' | '90d';

const ANALYTICS_BY_PERIOD: Record<
  PeriodKey,
  {
    visits: number;
    visitsDelta: string;
    whatsappClicks: number;
    whatsappDelta: string;
    pageViews: number;
    pageViewsDelta: string;
    series: VisitDataPoint[];
    channels: { label: string; count: number; color: string }[];
  }
> = {
  '7d': {
    visits: 284,
    visitsDelta: '+12,4% vs. semana anterior',
    whatsappClicks: 31,
    whatsappDelta: '+9,1% vs. semana anterior',
    pageViews: 718,
    pageViewsDelta: '+10,2% vs. semana anterior',
    series: [
      { label: '09/12', fullDate: '09 de dez', visits: 34, whatsappClicks: 4 },
      { label: '10/12', fullDate: '10 de dez', visits: 41, whatsappClicks: 5 },
      { label: '11/12', fullDate: '11 de dez', visits: 38, whatsappClicks: 3 },
      { label: '12/12', fullDate: '12 de dez', visits: 46, whatsappClicks: 6 },
      { label: '13/12', fullDate: '13 de dez', visits: 32, whatsappClicks: 4 },
      { label: '14/12', fullDate: '14 de dez', visits: 44, whatsappClicks: 4 },
      { label: '15/12', fullDate: '15 de dez', visits: 49, whatsappClicks: 5 },
    ],
    channels: [
      { label: 'WhatsApp', count: 31, color: 'var(--fl-turquoise)' },
      { label: 'Formulário do site', count: 14, color: 'var(--fl-turquoise-vivid)' },
      { label: 'Instagram', count: 11, color: 'var(--fl-rose)' },
      { label: 'Telefone', count: 6, color: 'var(--fl-channel-deep)' },
    ],
  },
  '30d': {
    visits: 1140,
    visitsDelta: '+18,2% vs. 30 dias anteriores',
    whatsappClicks: 126,
    whatsappDelta: '+14,5% vs. 30 dias anteriores',
    pageViews: 2890,
    pageViewsDelta: '+16,0% vs. 30 dias anteriores',
    series: [
      { label: '18/11', fullDate: '18 de nov', visits: 28, whatsappClicks: 3 },
      { label: '21/11', fullDate: '21 de nov', visits: 33, whatsappClicks: 4 },
      { label: '24/11', fullDate: '24 de nov', visits: 31, whatsappClicks: 3 },
      { label: '27/11', fullDate: '27 de nov', visits: 39, whatsappClicks: 5 },
      { label: '30/11', fullDate: '30 de nov', visits: 36, whatsappClicks: 4 },
      { label: '03/12', fullDate: '03 de dez', visits: 44, whatsappClicks: 5 },
      { label: '06/12', fullDate: '06 de dez', visits: 40, whatsappClicks: 4 },
      { label: '09/12', fullDate: '09 de dez', visits: 47, whatsappClicks: 6 },
      { label: '12/12', fullDate: '12 de dez', visits: 52, whatsappClicks: 6 },
      { label: '15/12', fullDate: '15 de dez', visits: 56, whatsappClicks: 7 },
    ],
    channels: [
      { label: 'WhatsApp', count: 126, color: 'var(--fl-turquoise)' },
      { label: 'Formulário do site', count: 54, color: 'var(--fl-turquoise-vivid)' },
      { label: 'Instagram', count: 38, color: 'var(--fl-rose)' },
      { label: 'Telefone', count: 22, color: 'var(--fl-channel-deep)' },
    ],
  },
  '90d': {
    visits: 3290,
    visitsDelta: '+22,8% vs. trimestre anterior',
    whatsappClicks: 368,
    whatsappDelta: '+19,4% vs. trimestre anterior',
    pageViews: 8420,
    pageViewsDelta: '+21,1% vs. trimestre anterior',
    series: [
      { label: 'Set S3', fullDate: 'Semana 3 · Set', visits: 210, whatsappClicks: 22 },
      { label: 'Set S4', fullDate: 'Semana 4 · Set', visits: 235, whatsappClicks: 25 },
      { label: 'Out S1', fullDate: 'Semana 1 · Out', visits: 248, whatsappClicks: 28 },
      { label: 'Out S2', fullDate: 'Semana 2 · Out', visits: 262, whatsappClicks: 29 },
      { label: 'Out S3', fullDate: 'Semana 3 · Out', visits: 254, whatsappClicks: 27 },
      { label: 'Out S4', fullDate: 'Semana 4 · Out', visits: 278, whatsappClicks: 31 },
      { label: 'Nov S1', fullDate: 'Semana 1 · Nov', visits: 290, whatsappClicks: 32 },
      { label: 'Nov S2', fullDate: 'Semana 2 · Nov', visits: 304, whatsappClicks: 34 },
      { label: 'Nov S3', fullDate: 'Semana 3 · Nov', visits: 296, whatsappClicks: 33 },
      { label: 'Nov S4', fullDate: 'Semana 4 · Nov', visits: 318, whatsappClicks: 36 },
      { label: 'Dez S1', fullDate: 'Semana 1 · Dez', visits: 332, whatsappClicks: 37 },
      { label: 'Dez S2', fullDate: 'Semana 2 · Dez', visits: 345, whatsappClicks: 39 },
    ],
    channels: [
      { label: 'WhatsApp', count: 368, color: 'var(--fl-turquoise)' },
      { label: 'Formulário do site', count: 148, color: 'var(--fl-turquoise-vivid)' },
      { label: 'Instagram', count: 109, color: 'var(--fl-rose)' },
      { label: 'Telefone', count: 64, color: 'var(--fl-channel-deep)' },
    ],
  },
};

export function DashboardModule({
  state,
  pendingCount,
  onNavigate,
  onSwitchPlan,
  onOpenFullSite,
}: DashboardModuleProps) {
  const [period, setPeriod] = useState<PeriodKey>('30d');
  const { plan, working, history, leads } = state;

  const activeServicesCount = working.services.filter((s) => s.active).length;
  const totalServicesCount = working.services.length;
  const extraSiteLeads = leads.filter((l) => !l.isDemoExample).length;

  const current = ANALYTICS_BY_PERIOD[period];

  const channels = current.channels.map((ch) =>
    ch.label === 'Formulário do site' ? { ...ch, count: ch.count + extraSiteLeads } : ch,
  );
  const maxChannel = Math.max(...channels.map((c) => c.count), 1);
  const totalChannels = channels.reduce((acc, c) => acc + c.count, 0);

  const kpis = [
    {
      label: 'Visitas ao site',
      value: current.visits.toLocaleString('pt-BR'),
      sub: `${current.visitsDelta} · ilustrativo`,
      tone: 'text-turquoise',
      onClick: undefined,
    },
    {
      label: 'Cliques no WhatsApp',
      value: current.whatsappClicks.toLocaleString('pt-BR'),
      sub: `${current.whatsappDelta} · ilustrativo`,
      tone: 'text-turquoise',
      onClick: () => onNavigate('contact'),
    },
    {
      label: 'Páginas visualizadas',
      value: current.pageViews.toLocaleString('pt-BR'),
      sub: `${current.pageViewsDelta} · ilustrativo`,
      tone: 'text-turquoise',
      onClick: undefined,
    },
    {
      label: 'Serviços cadastrados',
      value: String(totalServicesCount),
      sub: `${activeServicesCount} ativos no site agora`,
      tone: 'text-muted',
      onClick: () => onNavigate('services'),
    },
  ];

  return (
    <div className="space-y-7">
      {/* Cabeçalho da página + Seletor de Período */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
            Visão geral
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            Acompanhe o desempenho e gerencie sua presença digital.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Selecionar período dos indicadores"
            className="inline-flex rounded-lg border border-border-subtle bg-white p-0.5"
          >
            {(
              [
                { id: '7d', label: 'Últimos 7 dias' },
                { id: '30d', label: 'Últimos 30 dias' },
                { id: '90d', label: 'Últimos 90 dias' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPeriod(opt.id)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                  period === opt.id
                    ? 'bg-turquoise text-white'
                    : 'text-muted hover:text-ink',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Faixa discreta apenas se houver alterações pendentes */}
      {pendingCount > 0 && (
        <div className="rounded-xl border border-turquoise/30 bg-white px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-ink">
            Você tem <strong className="font-mono tabular-nums">{pendingCount}</strong>{' '}
            {pendingCount === 1 ? 'seção modificada' : 'seções modificadas'} aguardando
            publicação.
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

      {/* 4 Cards de Métricas Compactos */}
      <section aria-label="Indicadores principais">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((item) => {
            const Tag = item.onClick ? 'button' : 'div';
            return (
              <Tag
                key={item.label}
                type={item.onClick ? 'button' : undefined}
                onClick={item.onClick}
                className={cn(
                  'rounded-xl border border-border-subtle bg-white p-5 text-left transition-colors',
                  item.onClick && 'hover:border-turquoise/45 cursor-pointer group',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-muted">{item.label}</p>
                  {item.onClick && (
                    <ArrowRight
                      className="h-3.5 w-3.5 text-muted/60 group-hover:text-turquoise transition-colors"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="mt-2.5 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-ink tabular-nums">
                  {item.value}
                </p>
                <p className={cn('mt-1.5 text-[11px]', item.tone)}>{item.sub}</p>
              </Tag>
            );
          })}
        </div>
      </section>

      {/* Gráfico Principal + Origem dos Contatos */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="lg:col-span-8 rounded-xl border border-border-subtle bg-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-ink">Visitas ao site</h3>
              <p className="text-xs text-muted">
                Evolução de acessos no período selecionado
              </p>
            </div>
          </div>

          <VisitsLineChart
            data={current.series}
            accentColor={
              working.appearance.accentPreference === 'rose'
                ? 'var(--fl-rose)'
                : 'var(--fl-turquoise)'
            }
          />
        </section>

        <section className="lg:col-span-4 rounded-xl border border-border-subtle bg-white p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-ink">Origem dos contatos</h3>
              <p className="text-xs text-muted">
                Distribuição ilustrativa por canal
              </p>
            </div>

            <div className="space-y-3.5">
              {channels.map((ch) => {
                const pct = Math.round((ch.count / totalChannels) * 100);
                const widthPct = Math.round((ch.count / maxChannel) * 100);
                return (
                  <div key={ch.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-ink">{ch.label}</span>
                      <span className="font-mono text-muted tabular-nums">
                        {ch.count}{' '}
                        <span className="text-[11px] opacity-75">({pct}%)</span>
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#f1f4f6] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${widthPct}%`,
                          backgroundColor: ch.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-border-subtle pt-4 flex items-center justify-between gap-2 text-xs">
            <span className="text-muted">
              {PLAN_META[plan].name} · {PLAN_META[plan].priceLabel}
            </span>
            <button
              type="button"
              onClick={() =>
                onSwitchPlan(plan === 'profissional' ? 'premium' : 'profissional')
              }
              className="font-medium text-turquoise hover:underline cursor-pointer whitespace-nowrap"
            >
              {plan === 'profissional' ? 'Ver Premium' : 'Ver Profissional'}
            </button>
          </div>
        </section>
      </div>

      {/* Atividade Recente + Acesso Rápido */}
      <section className="rounded-xl border border-border-subtle bg-white overflow-hidden">
        <div className="px-5 py-4 sm:px-6 border-b border-border-subtle flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-ink">Atividade recente</h3>
            <p className="text-xs text-muted">
              Últimas alterações registradas nesta sessão
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => onNavigate('editor')}
              className="font-medium text-turquoise hover:underline cursor-pointer"
            >
              Editar site
            </button>
            <span className="text-border-strong">·</span>
            <button
              type="button"
              onClick={onOpenFullSite}
              className="font-medium text-muted hover:text-ink cursor-pointer"
            >
              Abrir site
            </button>
            {plan === 'premium' && (
              <>
                <span className="text-border-strong">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('history')}
                  className="font-medium text-rose hover:underline cursor-pointer"
                >
                  Histórico completo
                </button>
              </>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-border-subtle text-muted bg-[#fafbfc]">
                <th className="py-2.5 px-5 sm:px-6 font-medium">Ação</th>
                <th className="py-2.5 px-4 font-medium">Área</th>
                <th className="py-2.5 px-4 font-medium">Origem</th>
                <th className="py-2.5 px-5 sm:px-6 font-medium text-right">Data e hora</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {history.slice(0, 5).map((entry) => (
                <tr key={entry.id} className="hover:bg-[#fafbfc]">
                  <td className="py-3 px-5 sm:px-6 font-medium text-ink">
                    {entry.action}
                  </td>
                  <td className="py-3 px-4 text-muted whitespace-nowrap">
                    {entry.moduleLabel}
                  </td>
                  <td className="py-3 px-4 text-muted whitespace-nowrap">
                    {entry.author}
                  </td>
                  <td className="py-3 px-5 sm:px-6 text-right font-mono text-muted tabular-nums whitespace-nowrap">
                    {entry.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
