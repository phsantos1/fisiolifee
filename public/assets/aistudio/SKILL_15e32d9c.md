---
name: motion-interaction
description: >
  Skill internacional de Motion Art Direction, GSAP Masterclass, Scroll
  Storytelling, Microinterações, Page Transitions, Three.js / WebGL, Creative
  Coding, Performance Engineering e Acessibilidade de Movimento em React e
  TypeScript. Opera em alinhamento estrito com AGENTS.md,
  skills/web-design/SKILL.md e skills/ux-conversion/SKILL.md.
---

# Creative Motion & Interaction Design Skill

> **Integração Obrigatória:** Esta Skill complementa `AGENTS.md`, `skills/web-design/SKILL.md` e `skills/ux-conversion/SKILL.md` utilizando exclusivamente a stack instalada no projeto (`React`, `TypeScript`, `Tailwind CSS`, `GSAP`, `@gsap/react`, `ScrollTrigger`, `Motion`, `Lenis`, `Three.js`, `@react-three/fiber`, `@react-three/drei`). Movimento nunca pode degradar leitura, conversão, acessibilidade ou FPS real em dispositivos móveis.

---

## 0. Regra Matriz: Movimento com Função

Toda animação deve justificar sua existência em pelo menos **uma** das quatro funções abaixo. Se não cumprir nenhuma, **remova**:

1. **Orientação Espacial:** Mostra de onde um elemento veio e para onde foi (transições de aba, drawer, rota).
2. **Hierarquia Temporal:** Guia o olhar na ordem de leitura correta (entrada escalonada: título → contexto → ação).
3. **Feedback Tátil:** Confirma imediatamente que o sistema recebeu o gesto do usuário (hover, clique, drag, erro).
4. **Narrativa de Progresso:** Traduz avanço contínuo do usuário (scroll storytelling, acoplamento 3D ao deslocamento).

---

## 1. Motion Art Direction

### 1.1 Linguagem de Movimento por Personalidade do Projeto
Não aplique as mesmas curvas e durações em todo site. Defina um **Perfil Cinético** no início do projeto:

| Arquétipo Visual | Caráter do Movimento | Easing Principal (GSAP / CSS) | Mola Motion | Duração Base |
| :--- | :--- | :--- | :--- | :--- |
| **Arquitetônico / Preciso** | Firme, geométrico, parada limpa sem quique | `power3.out` / `cubic-bezier(0.16, 1, 0.3, 1)` | `stiffness: 460, damping: 34` | `0.55s–0.75s` |
| **Editorial / Luxo** | Longo, fluido, desaceleração silenciosa | `power4.out` / `expo.out` | `stiffness: 260, damping: 30` | `0.75s–1.05s` |
| **Técnico / Produto** | Instantâneo, tátil, alta responsividade | `power2.out` / `circ.out` | `stiffness: 520, damping: 32` | `0.20s–0.45s` |
| **Expressivo / Cultural** | Contrastes de ritmo, revelações em camadas | `power4.inOut` (cortinas) + `power3.out` | `stiffness: 340, damping: 24` | `0.60s–0.90s` |

### 1.2 Princípios de Timing, Ritmo e Continuidade
- **Assimetria Entrada vs. Saída:** Entradas podem ser mais expressivas (`450–800ms`); saídas e dispensas devem ser **30% a 40% mais rápidas** (`180–300ms`) para nunca atrasar a próxima ação do usuário.
- **Sobreposição (Overlap), Nunca Fila Morta:** Elementos relacionados devem entrar com sobreposição (`<0.12` ou `-=0.35` na timeline) em vez de esperar o elemento anterior terminar 100%.
- **Continuidade Direcional:** Se o usuário rola para baixo ou avança um passo, o novo conteúdo entra no vetor natural da ação; ao voltar, reverte o vetor.

### 1.3 Sistema Centralizado de Tokens de Movimento
Centralize curvas e durações em `src/lib/gsap.ts` ou `src/lib/motionTokens.ts` para manter coerência entre GSAP e Motion:

```typescript
export const MOTION_TOKENS = {
  ease: {
    architectural: 'power3.out',
    editorial: 'expo.out',
    curtain: 'power4.inOut',
    cssOut: [0.16, 1, 0.3, 1] as const,
  },
  duration: {
    micro: 0.18,
    ui: 0.35,
    entrance: 0.75,
    reveal: 0.9,
  },
  spring: {
    tactile: { type: 'spring' as const, stiffness: 460, damping: 30, mass: 0.7 },
    layout: { type: 'spring' as const, stiffness: 360, damping: 32, mass: 0.85 },
  },
} as const;
```

---

## 2. GSAP Masterclass

### 2.1 Timelines Avançadas e Coreografia
- Use `defaults` na timeline para evitar repetir `ease` e `duration`.
- Use **labels** (`tl.addLabel('mediaReady', 0.2)`) para ancorar múltiplos elementos ao mesmo marco temporal sem contas frágeis de segundos absolutos.
- Use `clearProps: 'transform,opacity'` ao final de animações únicas de entrada para devolver controle limpo ao layout CSS.

### 2.2 `ScrollTrigger`: Pinning, Scrub e Calibração
- **Quando usar `scrub: true` vs `scrub: 0.4–0.8`:**
  - `scrub: true` (ligação 1:1 sem inércia) funciona melhor quando combinado com **Lenis** ativo, pois o Lenis já suaviza o scroll; somar dois suavizadores pesados deixa o movimento "borrachudo".
  - `scrub: 0.5` sem Lenis (ou com scrub curto `0.25`) cria inércia agradável sem atraso perceptível.
- **Regras Críticas de `pin: true`:**
  1. **Nunca aplique `pin` em um elemento dentro de um ancestral com `transform` ou `overflow: hidden`:** `position: fixed` quebra. Use `overflow-x: clip` no `html`/`body`.
  2. **Pense duas vezes antes de usar `pin` no mobile:** Em telas de `390px` com altura reduzida, seções pinadas longas cansam o polegar e podem falhar com a barra retrátil do navegador. Prefira `gsap.matchMedia()` para pin apenas em `(min-width: 1024px)`.
  3. **Configure `ScrollTrigger.config({ ignoreMobileResize: true })`:** Evita recálculos e saltos visuais quando a barra de endereço do Safari/Chrome mobile aparece e desaparece.
  4. Use `fastScrollEnd: true` e `preventOverlaps: true` em triggers sequenciais que alteram estados compartilhados para evitar colisões quando o usuário arrasta a barra de rolagem rapidamente.

### 2.3 Stagger Avançado e `gsap.matchMedia()`
- **Stagger:** Use `stagger: { amount: 0.35, from: 'start' }` em listas longas para que o tempo total da cascata permaneça constante independentemente de haver 4 ou 10 itens.
- **Responsividade & Acessibilidade no mesmo bloco:** `gsap.matchMedia()` reverte automaticamente todas as timelines e ScrollTriggers criados dentro da condição quando a largura da janela ou a preferência de movimento muda:

```typescript
const mm = gsap.matchMedia();

mm.add(
  {
    isDesktop: '(min-width: 1024px)',
    isMobile: '(max-width: 1023px)',
    reduceMotion: '(prefers-reduced-motion: reduce)',
  },
  (context) => {
    const { isDesktop, reduceMotion } = context.conditions!;
    if (reduceMotion) return; // Estado padrão CSS permanece 100% visível

    // Animações exclusivas por breakpoint
    if (isDesktop) {
      // Pinning ou parallax lateral seguro
    } else {
      // Revelação vertical curta e econômica
    }
  },
);
```

### 2.4 Ciclo de Vida React com `useGSAP` e Prevenção de Conflitos
- **Sempre use `useGSAP({ scope: containerRef, dependencies: [...] })`** de `@gsap/react`. Ele encapsula um `gsap.context()` ligado ao `scope` e executa `ctx.revert()` automaticamente no unmount (inclusive no `StrictMode` do React 19).
- **Eventos criados pós-montagem:** Para animações disparadas dentro de `onClick` ou `onMouseEnter`, envolva o callback com `contextSafe`:

```tsx
const { contextSafe } = useGSAP({ scope: containerRef });

const handlePulse = contextSafe(() => {
  gsap.fromTo('.target', { scale: 0.96 }, { scale: 1, duration: 0.35, overwrite: 'auto' });
});
```

- **Regra Anti-Conflito GSAP × Motion:** **Nunca anime o mesmo nó DOM com GSAP e Motion simultaneamente** (ambos sobrescrevem a propriedade inline `transform`). Solução obrigatória: wrapper externo controlado pelo `ScrollTrigger` (GSAP) e elemento filho interno controlado por hover/tap (`Motion`).

---

## 3. Scroll Experience (Storytelling & Sincronização)

### 3.1 Arquitetura Lenis + GSAP Ticker
- Sincronize o `Lenis` ao `gsap.ticker` e notifique `ScrollTrigger.update` no evento `scroll` do Lenis, desativando `lagSmoothing(0)`.
- **Desative o Lenis automaticamente quando:**
  - `prefers-reduced-motion: reduce` estiver ativo;
  - Houver modal/drawer aberto travando o scroll (`lenis.stop()` / `lenis.start()`);
  - Houver container interno com rolagem própria (marque com atributo `data-lenis-prevent`).

### 3.2 Zero React Re-Renders Durante o Scroll
**Erro grave comum:** chamar `setState` dentro de `ScrollTrigger.onUpdate` 60 vezes por segundo, forçando reconciliação React contínua e derrubando FPS.
- **Padrão Profissional:** Atualize propriedades CSS customizadas (`element.style.setProperty('--scroll-p', String(self.progress))`) ou tweens GSAP diretamente no DOM, disparando `setState` **apenas** quando cruzar um limiar discreto (ex.: troca de capítulo `0 → 1 → 2`).

### 3.3 Parallax Multicamada e Adaptação Mobile
- Limite o deslocamento de parallax entre `±18px` e `±48px` em desktop; em mobile, reduza para `±10px` ou converta em revelação única (`once: true`) para preservar bateria e fluidez de toque.
- Mantenha conteúdo textual sempre legível no DOM (`opacity: 1` por padrão no CSS caso JS falhe ou antes do trigger); use `.from()` apenas quando o `ScrollTrigger` tiver `start: 'top 90%'` seguro ou revele através de cortina sobreposta.

---

## 4. Microinteractions (Refinamento Tátil)

### 4.1 Quando Usar e Quando Evitar
| Técnica | Quando Usar | Quando Evitar |
| :--- | :--- | :--- |
| **Hover direcional / underline** | Links de navegação, cards clicáveis, listas editoriais | Elementos estáticos não interativos |
| **Magnetic Button (`quickTo`)** | CTAs principais isolados em desktop (`pointer: fine`) | Em grids densos, formulários extensos ou telas touch (`pointer: coarse`) |
| **Cursor Personalizado** | Palcos de mídia/galeria ou áreas 3D onde comunica ação (`Arrastar`, `Explorar`) | Páginas institucionais comuns, formulários ou quando atrasa o ponteiro nativo |
| **Menus Animados / `layoutId`** | Abas segmentadas, navegação principal, drawers acessíveis | Trocas frequentes de lista longa com dezenas de itens |

### 4.2 Botão Magnético com `gsap.quickTo` (Sem Gargalo de GC)
Use `gsap.quickTo` (pré-compila o interpolador) apenas quando `(hover: hover) and (pointer: fine)` e `!reducedMotion`. Limite o deslocamento máximo a `6px–10px` para o botão nunca "fugir" do clique do usuário (respeitando a Lei de Fitts).

### 4.3 Cursor Personalizado Responsável
Se implementar cursor contextual:
- Nunca esconda o cursor do sistema globalmente (`cursor: none` no `body` inteiro); restrinja à zona específica de palco ou use um seguidor complementar (`pointer-events: none`, `z-50`).
- Desative em dispositivos touch (`window.matchMedia('(pointer: coarse)').matches`) e quando `prefers-reduced-motion` estiver ativo.

---

## 5. Page Transitions (Rotas e Estados)

### 5.1 Padrões de Transição
1. **Continuidade de Estado (`AnimatePresence` + `Motion`):** Para alternância de visões ou abas de aplicativo, use deslocamento sutil (`y: 10 → 0`, `opacity: 0 → 1`) em `220ms–320ms`.
2. **Cortina Editorial entre Rotas:** Uma única camada dedicada (`fixed inset-0 pointer-events-none`) sobe, troca o conteúdo no ápice (`~220ms`), reseta o scroll (`lenis.scrollTo(0, { immediate: true })`), chama `ScrollTrigger.refresh()` no próximo frame e revela a nova página (`~380ms`).

### 5.2 Prevenção de Flashes e Conflitos
- Garanta que todos os `useGSAP` da rota anterior executem `revert()` **antes** de calcular posições da nova rota.
- Aguarde fontes ou imagens críticas com altura reservada (`aspect-[...]`) antes de `ScrollTrigger.refresh()`, evitando que o carregamento tardio de imagem desloque os gatilhos de scroll.

---

## 6. Three.js e WebGL (R3F + Drei)

### 6.1 Arquitetura Segura em React Three Fiber
- **Carregamento Sob Demanda:** Envolva cenas 3D pesadas em `React.lazy` + `<Suspense>` com placeholder dimensional estável (zero CLS).
- **Pausa Fora da Tela (`IntersectionObserver`):** Quando o `<Canvas>` sair da viewport, interrompa o loop contínuo (`frameloop={inView && !reducedMotion ? 'always' : 'demand'}`) para economizar GPU/bateria no mobile.
- **Iluminação e Reflexo Zero-404:** Gere ambiente PBR em memória com `PMREMGenerator` + `RoomEnvironment` e faça `.dispose()` da textura e do gerador ao desmontar.

### 6.2 Materiais, Câmera e Shaders
- **Zero Alocações em `useFrame`:** Nunca instancie `new THREE.Vector3()`, `new THREE.Color()` ou `new THREE.Matrix4()` dentro de `useFrame`. Pré-alogue fora do componente ou em `useMemo`.
- **Damping Independente de FPS:** Use sempre `THREE.MathUtils.damp(current, target, lambda, Math.min(delta, 0.05))` em vez de `lerp(..., 0.1)`, que varia de velocidade entre telas de 60Hz e 120Hz.
- **Shaders Customizados com PBR:** Prefira estender `MeshStandardMaterial` via `onBeforeCompile` quando precisar de ondas/deslocamento mantendo luzes e sombras reais; reserve `ShaderMaterial` para superfícies atmosféricas, planos de fundo ou efeitos gráficos puros.
- **Mobile & Proteção:**
  - `OrbitControls` com `enableZoom={false}` em páginas com scroll vertical.
  - Probe de Software WebGL (`SwiftShader|llvmpipe`) ajustando `dpr` para `1` e desabilitando sombras/pós-processamento caros.
  - Listeners `webglcontextlost` (com `e.preventDefault()`) e `webglcontextrestored` + ErrorBoundary com fallback 2D.

---

## 7. Advanced Creative Coding

### 7.1 Seleção de Tecnologia por Complexidade
- **CSS `clip-path` + GSAP:** Máscaras, cortinas e revelações geométricas (custo quase zero na GPU).
- **SVG + GSAP:** Traçados de linha (`stroke-dashoffset`), logotipos cinéticos, diagramas técnicos responsivos e vetores nítidos em qualquer DPI.
- **Canvas 2D (`requestAnimationFrame`):** Campos de partículas 2D (`200–1500` pontos), ondas de áudio, grades reativas ao ponteiro sem overhead de WebGL.
- **Three.js / WebGL (`InstancedMesh` / Shaders):** Geometria espacial 3D, distorções de textura por shader, milhares de partículas (`BufferGeometry` + `Points`).

### 7.2 Boas Práticas de Canvas 2D e Noise Orgânico
- Cap o pixel ratio do Canvas 2D em `Math.min(window.devicePixelRatio, 2)`.
- Reaja a redimensionamentos via `ResizeObserver` com debounce leve, nunca lendo `innerWidth` a cada frame.
- Para movimento orgânico (flutuação sutil ou campos fluidos), use funções trigonométricas compostas ou noise determinístico em arrays tipados (`Float32Array`) em vez de criar objetos `{ x, y }` por partícula a cada frame.
- Pause o loop `requestAnimationFrame` automaticamente quando `document.hidden === true` ou quando o elemento estiver fora da viewport (`IntersectionObserver`).

---

## 8. Performance Engineering

### 8.1 Orçamento de Quadro (Frame Budget)
- **Desktop / Mobile 60Hz:** `< 16.6ms` por frame (ideal `< 8ms` de script para dar folga à composição do navegador).
- **Proibição Absoluta de Layout Thrashing:** Nunca anime `width`, `height`, `top`, `left`, `margin`, `padding` ou `border-width`. Anime exclusivamente:
  - `transform` (`translate3d`, `scale`, `rotate`)
  - `opacity`
  - `clip-path` (formas simples com mesmo número de vértices)

### 8.2 Uso Criterioso de `will-change`
- **Erro comum:** colocar `will-change-transform` em 50 cards na página estourando memória de textura em iPhones/Androids intermediários.
- **Regra:** Aplique `will-change` apenas nos poucos elementos atualmente em movimento ativo (ou deixe o GSAP gerenciar durante o tween com `clearProps: 'willChange'` ao finalizar).

### 8.3 Limpeza Obrigatória de Recursos
Todo módulo animado deve garantir zero vazamento ao desmontar:
- **GSAP / ScrollTrigger:** `useGSAP` reverte timelines, tweens e `ScrollTrigger` automaticamente.
- **Lenis:** `gsap.ticker.remove(fn)` + `lenis.off(...)` + `lenis.destroy()`.
- **Canvas 2D / Listeners:** `cancelAnimationFrame(rafId)` + `resizeObserver.disconnect()` + `intersectionObserver.disconnect()`.
- **Three.js:** `geometry.dispose()`, `material.dispose()`, `texture.dispose()`, `pmremGenerator.dispose()` e remoção de `webglcontextlost`.

---

## 9. Accessibility (Movimento Inclusivo)

### 9.1 Respeito Integral a `prefers-reduced-motion`
1. **Motion:** `<MotionConfig reducedMotion="user">` na raiz da aplicação.
2. **GSAP:** Condição `(prefers-reduced-motion: reduce)` no `gsap.matchMedia()` e checagem reativa via hook `usePrefersReducedMotion`.
3. **Lenis:** Desativado automaticamente quando movimento reduzido estiver ativo (scroll nativo instantâneo).
4. **Three.js:** Desliga rotações contínuas automáticas e mantém controles manuais sob demanda do usuário.

### 9.2 Segurança Vestibular e Disponibilidade
- Nunca crie movimentos de parallax extremo com zoom de tela inteira, rotações rápidas ou piscar de alto contraste (`> 3Hz`).
- Substitua deslocamentos amplos por transições simples de opacidade ou estado imediato quando `reducedMotion` for verdadeiro.
- **Regra DOM:** Todo texto e botão essencial deve permanecer alcançável por `Tab` e leitor de tela independentemente do estado da animação.

---

## 10. Implementation Lab (Padrões Prontos em React & TypeScript)

### 10.1 Hook `useMagneticElement` (`gsap.quickTo` + `pointer: fine` + `reducedMotion`)

```tsx
import { useEffect, useRef } from 'react';
import { gsap } from '@/src/lib/gsap';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';

export function useMagneticElement<T extends HTMLElement>(strength = 0.28, maxOffset = 8) {
  const ref = useRef<T | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion || typeof window === 'undefined') return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      xTo(gsap.utils.clamp(-maxOffset, maxOffset, dx));
      yTo(gsap.utils.clamp(-maxOffset, maxOffset, dy));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: 'x,y' });
    };
  }, [reducedMotion, strength, maxOffset]);

  return ref;
}
```

### 10.2 Seção Pinada Responsiva sem Re-Renders no Scroll (`matchMedia` + CSS `--progress`)

```tsx
import { useRef } from 'react';
import { gsap, useGSAP } from '@/src/lib/gsap';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';

export function PinnedStoryChapter({ title, body }: { title: string; body: string }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root || reducedMotion) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const bar = root.querySelector<HTMLElement>('[data-chapter-bar]');
        const panel = root.querySelector<HTMLElement>('[data-chapter-panel]');
        if (!bar || !panel) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: '+=120%',
            pin: true,
            scrub: true,
            fastScrollEnd: true,
            onUpdate: (self) => {
              // Atualiza variável CSS direto sem setState por frame
              root.style.setProperty('--chapter-progress', self.progress.toFixed(3));
            },
          },
        });

        tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0).fromTo(
          panel,
          { y: 24, opacity: 0.65 },
          { y: -16, opacity: 1, ease: 'none' },
          0,
        );
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section ref={sectionRef} className="py-16 lg:min-h-[85vh] lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="h-0.5 w-full bg-neutral-200 overflow-hidden mb-10">
          <div
            data-chapter-bar
            className="h-full w-full origin-left bg-neutral-900"
            style={reducedMotion ? undefined : { transform: 'scaleX(1)' }}
          />
        </div>
        <div data-chapter-panel className="max-w-2xl space-y-4">
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-900">{title}</h2>
          <p className="text-base leading-relaxed text-neutral-600">{body}</p>
        </div>
      </div>
    </section>
  );
}
```

### 10.3 Cena R3F com `IntersectionObserver`, Zero-GC `useFrame` e `THREE.MathUtils.damp`

```tsx
import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';

// Pré-alocação fora do loop para zero Garbage Collection
const _pointerTarget = new THREE.Vector2();

function ReactivePrism({ paused }: { paused: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, rawDelta) => {
    const mesh = meshRef.current;
    if (!mesh || paused) return;

    const delta = Math.min(rawDelta, 0.05);
    _pointerTarget.set(state.pointer.x * 0.35, state.pointer.y * 0.25);

    mesh.rotation.y = THREE.MathUtils.damp(mesh.rotation.y, _pointerTarget.x + state.clock.elapsedTime * 0.25, 4, delta);
    mesh.rotation.x = THREE.MathUtils.damp(mesh.rotation.x, -_pointerTarget.y, 4, delta);
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#C2410C" metalness={0.78} roughness={0.22} />
    </mesh>
  );
}

export function ViewportScoped3D() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="h-[360px] w-full rounded-xl overflow-hidden bg-[#EAE7DF]">
      <Canvas
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 3.6], fov: 40 }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 5, 4]} intensity={1.4} />
        <ReactivePrism paused={reducedMotion || !inView} />
      </Canvas>
    </div>
  );
}
```

---

## 11. Motion Quality Control

### 11.1 Matriz de Avaliação de Movimento (0–10)
Nenhuma entrega com animações pode pontuar abaixo de **8/10**:

| Critério | Padrão 9–10 | Falha Crítica (< 7) |
| :--- | :--- | :--- |
| **Propósito** | Cada animação comunica hierarquia, estado ou progresso real. | Elementos saltando, pulsando ou girando só para "chamar atenção". |
| **Física & Curvas** | Curvas consistentes entre si; entradas firmes, saídas rápidas. | Mistura de `linear`, `bounce` exagerado e tempos desconexos. |
| **Fluidez (60fps)** | Somente `transform`/`opacity`/`clip-path`; zero re-render no scroll. | Animação de `height`/`margin`, travamentos ao rolar no celular. |
| **Ciclo de Vida React** | `useGSAP` com `scope`, cleanup completo de Lenis, RAF e WebGL. | Timelines órfãs, erros no unmount ou duplicação em `StrictMode`. |
| **Ergonomia Mobile** | Sem `pin` sufocante, sem hover preso, WebGL sem sequestrar o scroll. | Zoom 3D bloqueando rolagem ou botões magnéticos deslocando toque. |
| **Acessibilidade** | `prefers-reduced-motion` imediato e conteúdo legível sem movimento. | Texto travado em `opacity: 0` ou movimento vestibular agressivo. |

### 11.2 Checklist Técnico e Visual Pré-Entrega
1. Todos os tweens e `ScrollTrigger` estão dentro de `useGSAP({ scope })` (ou `contextSafe` em eventos)?
2. `ScrollTrigger.config({ ignoreMobileResize: true })` está ativo e `gsap.matchMedia()` separa o comportamento desktop vs mobile?
3. O `Lenis` sincroniza com `gsap.ticker`, desliga em `prefers-reduced-motion` e chama `lenis.destroy()` no unmount?
4. Nenhum nó DOM recebe animação simultânea de GSAP e Motion na mesma propriedade `transform`?
5. O `will-change` está restrito aos elementos em movimento ativo (sem poluição em listas grandes)?
6. Cenas Three.js possuem `enableZoom={false}` quando em página rolável, pausa fora de tela (`IntersectionObserver`), zero alocações no `useFrame`, tratamento de `webglcontextlost` e `dispose()` de ambiente/texturas?
7. Com `prefers-reduced-motion: reduce` simulado no navegador, **100% da interface** abre legível, operável e sem movimento contínuo?

### 11.3 Protocolo de Autoavaliação Obrigatória
Antes de encerrar qualquer tarefa com movimento ou 3D:
1. **Teste de Desconexão Mental:** Desligue mentalmente todos os efeitos por 10 segundos — a página continua clara, persuasiva e fácil de usar? Se não, o motion está tentando mascarar fraqueza de layout ou copy.
2. **Teste de Stress de Navegação:** Role rápido do topo ao rodapé e volte; clique repetidamente em gatilhos interativos; redimensione de desktop para `390px`. Se houver flash, elemento travado fora de posição ou vazamento de rolagem, **corrija antes de entregar**.
3. **Verificação Final de Engenharia:** Execute `tsc --noEmit` e `vite build` após qualquer alteração de código.
