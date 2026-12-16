import { useId, useState } from 'react';
import { cn } from '@/src/lib/cn';

export interface VisitDataPoint {
  label: string;
  fullDate: string;
  visits: number;
  whatsappClicks: number;
}

interface VisitsLineChartProps {
  data: VisitDataPoint[];
  accentColor?: string;
}

export function VisitsLineChart({
  data,
  accentColor = 'var(--fl-turquoise)',
}: VisitsLineChartProps) {
  const gradientId = useId();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (data.length === 0) return null;

  const width = 680;
  const height = 240;
  const padLeft = 38;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 28;

  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const maxVal = Math.max(...data.map((d) => d.visits), 10);
  const niceMax = Math.ceil((maxVal * 1.15) / 10) * 10;
  const yTicks = [0, Math.round(niceMax / 3), Math.round((niceMax * 2) / 3), niceMax];

  const points = data.map((point, i) => {
    const x =
      data.length === 1
        ? padLeft + chartW / 2
        : padLeft + (i / (data.length - 1)) * chartW;
    const y = padTop + chartH - (point.visits / niceMax) * chartH;
    return { x, y, ...point };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    padTop + chartH
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} Z`;

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : points[points.length - 1];

  return (
    <div className="space-y-3">
      {/* Resumo inline do ponto focado / mais recente */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4 text-muted">
          <span className="inline-flex items-center gap-1.5 text-ink font-medium">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accentColor }}
              aria-hidden="true"
            />
            Visitas diárias
          </span>
          <span>
            {hoveredIdx !== null ? activePoint.fullDate : `Último registro (${activePoint.fullDate})`}
            :{' '}
            <strong className="font-mono tabular-nums text-ink">
              {activePoint.visits}
            </strong>{' '}
            visitas ·{' '}
            <strong className="font-mono tabular-nums text-turquoise">
              {activePoint.whatsappClicks}
            </strong>{' '}
            cliques WhatsApp
          </span>
        </div>
        <span className="text-[11px] text-muted">Dados ilustrativos</span>
      </div>

      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Gráfico de visitas ao site no período selecionado"
          className="w-full h-auto select-none"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.14" />
              <stop offset="100%" stopColor={accentColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Linhas de grade horizontais discretas */}
          {yTicks.map((tick) => {
            const y = padTop + chartH - (tick / niceMax) * chartH;
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="var(--fl-chart-grid, rgba(17, 42, 54, 0.08))"
                  strokeDasharray={tick === 0 ? undefined : '3 3'}
                />
                <text
                  x={padLeft - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-muted text-[10px] font-mono tabular-nums"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Preenchimento suave sob a linha */}
          <path d={areaPath} fill={`url(#${gradientId})`} />

          {/* Linha principal */}
          <path
            d={linePath}
            fill="none"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Guia vertical quando em hover */}
          {hoveredIdx !== null && (
            <line
              x1={points[hoveredIdx].x}
              y1={padTop}
              x2={points[hoveredIdx].x}
              y2={padTop + chartH}
              stroke="var(--fl-turquoise)"
              strokeOpacity={0.32}
              strokeDasharray="3 3"
            />
          )}

          {/* Rótulos do eixo X */}
          {points.map((p, idx) => {
            const step = points.length > 10 ? 2 : 1;
            if (idx % step !== 0 && idx !== points.length - 1) return null;
            return (
              <text
                key={`${p.label}-${idx}`}
                x={p.x}
                y={height - 6}
                textAnchor="middle"
                className="fill-muted text-[10px] font-mono tabular-nums"
              >
                {p.label}
              </text>
            );
          })}

          {/* Pontos interativos */}
          {points.map((p, idx) => {
            const isActive = hoveredIdx === idx;
            return (
              <g key={`pt-${idx}`}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isActive ? 4.5 : 2.5}
                  fill={isActive ? accentColor : 'var(--fl-surface-elevated)'}
                  stroke={accentColor}
                  strokeWidth={isActive ? 2 : 1.75}
                />
                <rect
                  x={p.x - chartW / Math.max(points.length * 2, 2)}
                  y={padTop}
                  width={chartW / Math.max(points.length, 1)}
                  height={chartH}
                  fill="transparent"
                  className="cursor-pointer"
                  tabIndex={0}
                  aria-label={`${p.fullDate}: ${p.visits} visitas`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                />
              </g>
            );
          })}
        </svg>

        {/* Tooltip discreto */}
        {hoveredIdx !== null && (
          <div
            style={{
              left: `${Math.min(
                Math.max((points[hoveredIdx].x / width) * 100, 14),
                86,
              )}%`,
            }}
            className={cn(
              'pointer-events-none absolute top-2 -translate-x-1/2 rounded-lg border border-border-subtle bg-white px-2.5 py-1.5 shadow-sm text-[11px] whitespace-nowrap',
            )}
          >
            <p className="font-semibold text-ink">{points[hoveredIdx].fullDate}</p>
            <p className="text-muted font-mono tabular-nums">
              {points[hoveredIdx].visits} visitas · {points[hoveredIdx].whatsappClicks} WhatsApp
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
