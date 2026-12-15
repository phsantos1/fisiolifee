import type { CSSProperties } from 'react';
import { cn } from '@/src/lib/cn';

export type ButterflyDepth = 'near' | 'mid' | 'far';
export type ButterflyDirection = 'right' | 'left' | 'up';
export type ButterflyVariant = 'brand' | 'light' | 'deep';

export interface ButterflyProps {
  /** Largura base em pixels */
  size?: number;
  /** Duração de cada ciclo de batimento em segundos */
  flapSpeed?: number;
  /** Orientação natural do corpo */
  direction?: ButterflyDirection;
  /** Atraso inicial do batimento em segundos */
  delay?: number;
  /** Opacidade global */
  opacity?: number;
  /** Camada de profundidade visual */
  depth?: ButterflyDepth;
  /** Intensidade do deslocamento vertical do corpo */
  intensity?: 'gentle' | 'expressive';
  /** Paleta contextual (fundo claro vs fundo escuro) */
  variant?: ButterflyVariant;
  /** Pausa animação (ex.: prefers-reduced-motion) */
  paused?: boolean;
  className?: string;
}

const DEPTH_SCALE: Record<ButterflyDepth, number> = {
  near: 1,
  mid: 0.86,
  far: 0.72,
};

const DIRECTION_ROTATION: Record<ButterflyDirection, number> = {
  up: 0,
  right: 18,
  left: -18,
};

export function Butterfly({
  size = 56,
  flapSpeed = 0.56,
  direction = 'right',
  delay = 0,
  opacity = 1,
  depth = 'mid',
  intensity = 'gentle',
  variant = 'brand',
  paused = false,
  className,
}: ButterflyProps) {
  const effectiveSpeed = intensity === 'expressive' ? flapSpeed * 0.86 : flapSpeed;
  const computedSize = Math.round(size * DEPTH_SCALE[depth]);

  const colors =
    variant === 'light'
      ? {
          tealDark: '#5ED0E4',
          tealSoft: '#BFEAF2',
          roseDark: '#F29EB5',
          roseSoft: '#FCE3EA',
          body: '#F7F5F2',
        }
      : variant === 'deep'
        ? {
            tealDark: '#0C657C',
            tealSoft: '#A5D5E0',
            roseDark: '#C96883',
            roseSoft: '#EDC2CE',
            body: '#112A36',
          }
        : {
            tealDark: '#0D778E',
            tealSoft: '#CFE6EE',
            roseDark: '#D97B95',
            roseSoft: '#F6CED9',
            body: '#154759',
          };

  const stageStyle = {
    width: `${computedSize}px`,
    height: `${computedSize}px`,
    opacity,
    transform: `rotate(${DIRECTION_ROTATION[direction]}deg)`,
    '--flap-duration': `${effectiveSpeed}s`,
    '--flap-delay': `${delay}s`,
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'butterfly-stage pointer-events-none select-none inline-flex items-center justify-center',
        paused && 'butterfly-paused',
        className,
      )}
      style={stageStyle}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full overflow-visible"
      >
        {/* Asa Esquerda — pivô articulado na borda direita do grupo (eixo central x=58) */}
        <g className="butterfly-wing-left">
          {/* Pétala superior esquerda (turquesa orgânico + névoa azul-clara) */}
          <path
            d="M56 54C42 50 22 38 18 22C34 21 51 31 56 54Z"
            fill={colors.tealSoft}
          />
          <path
            d="M56 54C49 34 33 23 18 22C25 26 42 36 56 54Z"
            fill={colors.tealDark}
          />
          {/* Pétala inferior esquerda (rosa suave) */}
          <path
            d="M56 62C42 63 26 74 22 90C37 89 51 77 56 62Z"
            fill={colors.roseSoft}
          />
          <path
            d="M56 62C50 76 38 87 22 90C31 86 44 76 56 62Z"
            fill={colors.roseDark}
          />
        </g>

        {/* Asa Direita — pivô articulado na borda esquerda do grupo (eixo central x=62) */}
        <g className="butterfly-wing-right">
          {/* Pétala superior direita (rosa suave dominante como no símbolo Fisio Life) */}
          <path
            d="M62 54C66 28 84 14 104 16C98 38 82 52 62 54Z"
            fill={colors.roseSoft}
          />
          <path
            d="M62 54C66 28 84 14 104 16C89 19 72 34 62 54Z"
            fill={colors.roseDark}
          />
          {/* Pétala inferior direita (azul-claro + detalhe turquesa) */}
          <path
            d="M62 62C75 63 87 72 89 87C75 87 64 76 62 62Z"
            fill={colors.tealSoft}
          />
          <path
            d="M62 62C65 75 74 85 89 87C81 84 69 75 62 62Z"
            fill={colors.tealDark}
          />
        </g>

        {/* Corpo Central Estável — não gira junto com as asas */}
        <g className="butterfly-body-bob">
          <circle cx="53.5" cy="21" r="5.2" fill={colors.roseSoft} />
          <path
            d="M53.5 15.8C56.4 15.8 58.7 18.1 58.7 21C58.7 23.9 56.4 26.2 53.5 26.2"
            fill={colors.roseDark}
            opacity="0.55"
          />
          <rect x="57.6" y="42" width="2.8" height="32" rx="1.4" fill={colors.body} opacity="0.65" />
        </g>
      </svg>
    </div>
  );
}
