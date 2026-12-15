import { useEffect, useId, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/src/lib/cn';

const UNMUTE_EVENT = 'fisiolife:video-unmute';

interface SmartClinicVideoProps {
  src: string;
  label: string;
  badgeText?: string;
  className?: string;
  autoPlayImmediately?: boolean;
}

export function SmartClinicVideo({
  src,
  label,
  badgeText,
  className,
  autoPlayImmediately = false,
}: SmartClinicVideoProps) {
  const videoId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const visibleRef = useRef(autoPlayImmediately);
  const [isMuted, setIsMuted] = useState(true);
  const [isVisible, setIsVisible] = useState(autoPlayImmediately);

  const ensurePlaying = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {
        // Navegador pode restringir autoplay fora de foco; usuário pode ativar via clique
      });
    }
  };

  // Garante reprodução automática ao entrar na área visível do visitante
  useEffect(() => {
    const el = containerRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    video.defaultMuted = true;
    video.muted = true;

    if (autoPlayImmediately) {
      visibleRef.current = true;
      ensurePlaying();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRef.current = true;
            setIsVisible(true);
            ensurePlaying();
          } else {
            visibleRef.current = false;
            setIsVisible(false);
            if (!video.paused) {
              video.pause();
            }
            // Ao sair da tela, silencia automaticamente para não vazar áudio fora de visão
            if (!video.muted) {
              video.muted = true;
              setIsMuted(true);
            }
          }
        }
      },
      { threshold: [0.08, 0.25] },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [autoPlayImmediately]);

  // Se outro vídeo da página receber som, este silencia automaticamente
  useEffect(() => {
    const onAnotherUnmuted = (e: Event) => {
      const custom = e as CustomEvent<{ id: string }>;
      if (custom.detail?.id !== videoId) {
        const video = videoRef.current;
        if (video && !video.muted) {
          video.muted = true;
          setIsMuted(true);
        }
      }
    };

    window.addEventListener(UNMUTE_EVENT, onAnotherUnmuted);
    return () => window.removeEventListener(UNMUTE_EVENT, onAnotherUnmuted);
  }, [videoId]);

  const handleToggleAudio = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    // Mantém o vídeo sempre rodando ao clicar (nunca pausa no clique)
    if (video.paused) {
      ensurePlaying();
    }

    if (!nextMuted) {
      window.dispatchEvent(new CustomEvent(UNMUTE_EVENT, { detail: { id: videoId } }));
    }
  };

  return (
    <div
      ref={containerRef}
      data-visible={isVisible}
      className={cn(
        'group relative overflow-hidden rounded-fl-lg bg-deep select-none',
        className,
      )}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay={autoPlayImmediately}
        muted
        loop
        playsInline
        preload={autoPlayImmediately ? 'auto' : 'metadata'}
        onCanPlay={() => {
          if (visibleRef.current) {
            ensurePlaying();
          }
        }}
        aria-label={label}
        className="h-full w-full object-cover object-center"
      />

      {/* Camada sutil apenas no topo para legibilidade do controle de áudio sem cobrir legendas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#072634]/50 via-transparent to-transparent"
      />

      {/* Botão cobrindo todo o vídeo: clicar alterna APENAS som (nunca pausa o vídeo) */}
      <button
        type="button"
        onClick={handleToggleAudio}
        aria-pressed={!isMuted}
        aria-label={
          isMuted
            ? `Ativar som do vídeo: ${label}`
            : `Silenciar som do vídeo: ${label}`
        }
        className="absolute inset-0 z-10 flex flex-col justify-between p-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      >
        <div className="flex items-start justify-between gap-2">
          {badgeText ? (
            <span className="rounded-md bg-[#072634]/80 px-2.5 py-1 text-[11px] font-medium text-white border border-white/15">
              {badgeText}
            </span>
          ) : (
            <span />
          )}

          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors duration-150 border',
              isMuted
                ? 'bg-[#072634]/85 text-white border-white/25 group-hover:bg-turquoise group-hover:border-turquoise'
                : 'bg-turquoise text-white border-turquoise',
            )}
          >
            {isMuted ? (
              <>
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clique para ouvir</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Som ativo · clique para mutar</span>
              </>
            )}
          </span>
        </div>
      </button>
    </div>
  );
}
