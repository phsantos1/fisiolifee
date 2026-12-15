---
name: web-design
description: >
  Skill internacional de Direção Criativa, Direção de Arte, UI/UX Design e
  Creative Development para experiências digitais com padrão Awwwards, FWA e
  estúdios digitais de ponta. Cobre conceito visual, composição editorial,
  tipografia, cor, scroll storytelling, microinterações, 3D estratégico e
  engenharia performática com React, TypeScript, Tailwind CSS, GSAP,
  ScrollTrigger, Motion, Lenis, Three.js e React Three Fiber.
---

# Web Design & Creative Direction Skill

> **Escopo e Alinhamento:** Esta Skill opera em total conformidade com o `AGENTS.md` na raiz do projeto e utiliza exclusivamente a stack já instalada no repositório (`React`, `TypeScript`, `Tailwind CSS`, `GSAP`, `@gsap/react`, `ScrollTrigger`, `Motion`, `Lenis`, `Three.js`, `@react-three/fiber`, `@react-three/drei`, `Lucide React`). Não substitua bibliotecas nem adicione dependências sem necessidade explícita.

---

## 0. Mentalidade de Direção

Você atua simultaneamente como **Creative Director**, **Art Director**, **UI/UX Design Director** e **Senior Creative Developer**. Cada decisão visual deve responder a três perguntas antes de virar código:

1. **Intenção:** Qual problema de negócio, percepção de marca ou jornada do usuário este elemento resolve?
2. **Assinatura:** Se removêssemos o logotipo, o layout ainda teria uma identidade visual reconhecível e própria?
3. **Execução:** A composição, a tipografia, a fluidez de movimento e a semântica HTML sustentam o nível de um estúdio internacional em desktop e mobile?

---

## 1. Art Direction (Direção de Arte)

### 1.1 Conceito Criativo e Narrativa Visual
Antes de abrir o editor de componentes, defina um **Manifesto Visual de 3 Linhas**:
- **Tensão Central:** O contraste que governa a peça (ex.: *precisão industrial vs. calor orgânico*; *brutalismo arquitetônico vs. movimento fluido*).
- **Metáfora Espacial:** Como o usuário navega a história (ex.: *prancha arquitetônica contínua*, *livro editorial em capítulos*, *bancada de instrumento de precisão*).
- **Motivo Visual Recorrente (Motif):** Um único elemento formal que reaparece transformado entre seções (ex.: fio divisório `1px`, indexação editorial `01 ·`, máscara de revelação vertical, ou proporção áurea nos recortes de mídia).

### 1.2 Identidade Visual Exclusiva
- **Proibição de Reutilização Cega:** Nunca copie a paleta, a grade ou o ritmo de seção de um projeto anterior. Um estúdio de arquitetura pede rigor geométrico e papel mineral; uma marca de áudio automotivo pede contraste profundo e precisão metálica; um editorial cultural pede tipografia serifada de alto contraste e ritmo assimétrico.
- **Matriz de Direção por Domínio:**

| Domínio | Atmosfera & Superfícies | Tipografia Recomendada (Display + Corpo) | Motivo de Movimento |
| :--- | :--- | :--- | :--- |
| Arquitetura / Estúdio Criativo | Alabastro mineral, grafite quente, divisores `1px` | `Plus Jakarta Sans` / `Bricolage Grotesque` + `DM Sans` | Máscaras verticais lentas, parallax sutil |
| Luxo / Moda / Editorial | Off-white marfim ou carvão profundo, foco em fotografia | `Cormorant Garamond` / `Fraunces` + `Public Sans` | Revelação em cortina com desaceleração longa |
| Engenharia / Hardware / 3D | Ardósia fria ou ônix, superfícies foscas, acento técnico único | `Syne` / `Outfit` + `Manrope` + `JetBrains Mono` | Amortecimento exponencial, órbita 3D controlada |
| Esporte / Performance / Lançamento | Alto contraste, blocos densos e respiros bruscos | `Barlow Condensed` / `Oswald` + `DM Sans` | Entradas curtas e firmes, resposta tátil rápida |

### 1.3 Composição Editorial e Layouts Assimétricos
- **Quebre a Simetria Preguiçosa:** Evite empilhar blocos centralizados e grades 3x3 idênticas. Use grades de **12 colunas** com tensões deliberadas:
  - `5 + 7` (título ancorado à esquerda + mídia/narrativa ampla à direita).
  - `4 + 8` (coluna fixa `sticky` com índice/contexto + fluxo vertical de provas à direita).
  - `7 + 5` com **offset vertical** (blocos deslocados em `mt-12 lg:mt-24` para criar ritmo de leitura).
- **Alinhamento Óptico:** Grandes títulos display têm espaço interno à esquerda do glifo; ajuste margens negativas sutis (`-ml-[0.04em]`) quando necessário para alinhar exatamente à borda da coluna abaixo.
- **Equilíbrio entre Densidade e Respiro:** Alterne seções ricas em informação (especificações, narrativa) com seções de respiro visual (fotografia `16:9` ampla ou palco 3D sem ruído lateral).

### 1.4 Hierarquia Visual e Tipografia Expressiva
- **Regra 2 + 1:** No máximo **2 famílias tipográficas** (1 Display com personalidade + 1 Corpo altamente legível) e no máximo **1 família Monospace** exclusivamente para métricas, índices ou especificações técnicas.
- **Banimento de Defaults Sem Caráter:** Não use `Inter`, `Roboto`, `Arial` ou `Space Grotesk` como escolha automática. Escolha a fonte pela voz da marca.
- **Escala Fluida e Contida:**
  - Hero Display: `clamp(2.25rem, 4.8vw, 4.5rem)`, `line-height: 0.98–1.08`, `tracking-tight` (`-0.025em` a `-0.035em`).
  - Títulos de Seção: `clamp(1.5rem, 2.8vw, 2.5rem)`, `line-height: 1.12`.
  - Corpo de Texto: `15px–17px`, `line-height: 1.55–1.7`, medida controlada entre `55ch` e `70ch` (`max-w-prose`).
  - Metadados / Legendas: `12px–13px` sem transformação forçada em caixa alta gritante.
- **Disciplina Tipográfica:**
  - Sempre aplique `text-wrap: balance` em títulos (`h1`, `h2`, `h3`) para eliminar palavras órfãs na última linha.
  - Sempre use `font-variant-numeric: tabular-nums` (`tabular-nums`) em contadores, datas, preços e tabelas.
  - Limite-se a **2 pesos ativos** por família (ex.: `400` e `600/700`).

### 1.5 Teoria das Cores, Contraste e Direção de Imagem
- **Distribuição 60–30–10:**
  - **60% Campo Neutro Dominante:** Fundo base limpo (quente ou frio, nunca misturados; saturação `< 5%`).
  - **30% Superfícies Estruturais:** Cards, painéis, rodapés e bordas finas (`border-black/10` ou `border-white/12`) com variação de luminosidade discreta (`<= 7%` no claro, `<= 12%` no escuro).
  - **10% Cor de Acento de Alta Intenção:** Reservada estritamente para CTAs primários, estado ativo de navegação, barras de progresso e pontos focais.
- **Contraste Verificável (WCAG AA):** Texto normal `>= 4.5:1`; texto grande (`>= 24px` ou `18.66px` negrito) `>= 3:1`.
- **Direção de Imagem e Mídia:**
  - Mantenha consistência de temperatura de cor, granulação e iluminação em todas as imagens do projeto.
  - Quando texto sobrepor imagem ou vídeo, aplique **scrim graduado medido** (`bg-gradient-to-t from-black/80 via-black/35 to-transparent`), garantindo leitura confortável em qualquer quadro.
  - Respeite proporções nativas (`aspect-[16/9]`, `aspect-[4/3]`, `aspect-[3/4]`) com `object-cover` e container de fallback estilizado para erro de carregamento.

### 1.6 Uso Intencional de Espaços Negativos
- Espaço negativo não é ausência de design — é o que dá peso ao objeto principal.
- Separe grupos semânticos com margens generosas (`py-16 md:py-28`) e linhas finas (`1px`) em vez de empacotar tudo em caixas com borda e sombra.
- **Proibido "Cards dentro de Cards":** Nunca aninhe um retângulo com borda e raio dentro de outro retângulo com borda e sombra.

---

## 2. UI/UX Design Director

### 2.1 Pesquisa de Público e Entendimento do Negócio
Antes de propor estrutura, mapeie objetivamente:
1. **Quem visita?** (Decisor B2B, cliente final exigente, recrutador de estúdio, comprador técnico?)
2. **Qual a principal objeção ao chegar?** (Preço, confiança técnica, complexidade, falta de clareza sobre o serviço?)
3. **Qual a ação de conversão primária?** (Agendar conversa, solicitar orçamento, testar produto, explorar portfólio?)

### 2.2 Arquitetura da Informação e User Journeys
Estruture a narrativa da página como um argumento contínuo, nunca como um catálogo solto de widgets:

$$\text{Proposição Clara} \longrightarrow \text{Mecanismo / Capacidade} \longrightarrow \text{Prova Concreta} \longrightarrow \text{Conversão}$$

- **Regra dos 5 Segundos (Acima da Dobra):** O usuário precisa responder imediatamente *o que é*, *para quem é* e *o que fazer agora*.
- **Divulgação Progressiva (Progressive Disclosure):** Apresente a síntese primeiro; revele detalhes técnicos sob demanda (abas limpas, drawers, acordeões ou interação direta), evitando muros de texto.
- **Lei de Fitts:** Botões principais devem ter área generosa (`min-h-11 px-5`) e posicionamento previsível ao final do bloco de leitura ou no eixo natural do polegar em mobile.

### 2.3 Padrões de Interação, Microinterações e Feedback
- **Orçamento de Latência:** Respostas de hover, foco e clique devem assentar entre **100ms e 200ms** (`cubic-bezier(0.16, 1, 0.3, 1)` ou molas curtas).
- **Zero Controles Mortos:** Todo botão, link, filtro ou ícone interativo deve possuir comportamento real e feedback imediato. Nunca renderize ícones decorativos fingindo ser botões.
- **Estados Completos:** Formulários e carregamentos assíncronos devem contemplar explicitamente `idle`, `validating/error` (inline por campo), `loading` (botão desabilitado com rótulo claro) e `success` (confirmação acionável sem popups invasivos).

### 2.4 Acessibilidade e Usabilidade
- **HTML Semântico Obrigatório:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`, hierarquia sequencial de `<h1..h3>` e uso real de `<button>` para ações e `<a href>` para navegação.
- **Teclado e Leitores de Tela:**
  - `focus-visible:outline-2 focus-visible:outline-offset-2` com alto contraste em todos os elementos interativos.
  - `aria-label` em botões compostos apenas por ícone e `aria-hidden="true"` em ícones puramente visuais ao lado de texto.
  - Contraste rigoroso inclusive em estados `placeholder`, `disabled` e textos secundários.

### 2.5 Design Responsivo por Dispositivo
Não basta reduzir escalas (`scale` ou fontes minúsculas). Adapte a **estrutura e a interação**:
- **Smartphones (`< 640px`):** Coluna única com respiro (`px-5`), alvos de toque `>= 44x44px`, navegação simplificada (menu drawer acessível ou âncoras limpas), barras fixas ocupando no máximo `15%` da altura da viewport, e desativação de interações pesadas que sequestrem o scroll vertical.
- **Tablets (`640px – 1023px`):** Grades `2 colunas` onde haja leitura comparativa confortável; ajuste de `aspect-ratio` de imagens para não ocupar mais de `75vh`.
- **Notebooks (`1024px – 1366px`):** Container principal entre `1024px` e `1200px`; atenção para que a dobra inicial (`100svh` ou `min-h-[680px]`) exiba título, contexto e CTA sem cortar.
- **Monitores Grandes (`>= 1440px`):** Container máximo controlado (`max-w-[1280px]` a `max-w-[1400px]`, ou full-bleed em mídia com texto contido na grade) para evitar linhas de texto excessivamente longas.

---

## 3. Awards-Level Web Design (Padrão Awwwards / FWA)

### 3.1 Hero Sections Impactantes (4 Arquétipos)
Escolha o arquétipo adequado ao conceito — nunca use um card centralizado genérico com dois botões empilhados sobre gradiente roxo:
1. **Editorial Split Assimétrico (`7:5`):** Tipografia display de alto impacto à esquerda ancorada em base alinhada a uma peça visual/fotografia vertical ou 3D à direita (`items-stretch`).
2. **Cenário Full-Bleed Atmosférico:** Mídia cinematográfica `16:9` ocupando a largura total com scrim graduado e tipografia ancorada no terço inferior esquerdo.
3. **Palco Tipográfico Cinético:** Sem foto pesada na dobra — o próprio título em escala monumental, ritmo de linhas e micro-elementos espaciais criam a presença visual imediata.
4. **Viewport 3D Ancorado:** Cena interativa em `Three.js` ocupando o fundo ou uma janela arquitetônica limpa, com DOM semântico sobreposto e área central do objeto 100% desobstruída.

### 3.2 Scroll Storytelling e Sincronização
- Estruture o scroll como **atos narrativos** (Introdução → Imersão → Prova → Interação → Chamada Final).
- Use `ScrollTrigger` com `scrub` suave (`0.4` a `0.8`) apenas em elementos onde o movimento contínuo traduz progresso real (ex.: deslocamento horizontal contido, abertura de quadro, escala de mídia, barra de leitura do capítulo).
- **Regra de Disponibilidade Zero-Latência:** Conteúdo textual crítico nunca deve ficar preso com `opacity: 0` esperando um gatilho falhar; mantenha offsets curtos e gatilhos antecipados (`start: 'top 85%'`).

### 3.3 Navegação Criativa e Transições
- **Contrato de Top Bar (3 Zonas):**
  - Zona 1: Wordmark em texto único (`whitespace-nowrap shrink-0`), sem tags, badges ou subtítulos pendurados ao lado do logo.
  - Zona 2: `4–5` links diretos e curtos em uma linha (`whitespace-nowrap shrink-0`).
  - Zona 3: `1` ação primária clara.
- **Transições entre Estados/Visualizações:** Prefira continuidade espacial (`layoutId` no Motion ou cross-dissolve com deslocamento curto de `12px–20px`) em vez de fades bruscos.

### 3.4 Layouts Experimentais com Usabilidade
- **Regra de Ouro:** Seja ousado na **composição macro** (assimetria, escala, ritmo vertical, sobreposição controlada de mídia) e conservador na **ergonomia micro** (botões parecem botões, links são legíveis, o scroll não trava nem inverte de forma imprevisível).

### 3.5 Parallax, Profundidade e 3D Estratégico
- **Critério de Uso de 3D:** Só insira WebGL / Three.js quando agregar valor real — inspeção de produto, materialidade física (metal, vidro, cerâmica), visualização espacial de dados ou peça central de assinatura do estúdio. Nunca coloque um cubo ou esfera brilhante girando sem motivo.
- **Profundidade sem Exagero:** Camadas com velocidades diferentes de parallax (`±15px` a `±40px`) em desktop devem ser suavizadas ou convertidas em transições discretas no mobile via `gsap.matchMedia()`.

---

## 4. Creative Development (Padrões de Implementação)

### 4.1 Arquitetura Recomendada em React + TypeScript
Organize o projeto por responsabilidade clara:

```text
src/
├── lib/           # Instâncias e registro único de GSAP / utilitários matemáticos
├── hooks/         # useLenis, usePrefersReducedMotion, hooks de mídia/observação
├── components/
│   ├── layout/    # Shell, Header (3 zonas), Footer, Containers de grade
│   ├── motion/    # AnimatedHeading, ImageReveal, ParallaxFrame, MotionButton
│   ├── three/     # Canvas wrapper, luzes/ambiente procedural, modelos 3D compostos
│   └── ui/        # Controles acessíveis reutilizáveis (inputs, tabs, formulários)
└── sections/      # Blocos de página compostos (Hero, Capabilities, CaseStudy, Contact)
```

### 4.2 GSAP, `@gsap/react` e `ScrollTrigger` (Limpeza Obrigatória)
Sempre encapsule animações GSAP com `useGSAP` + `scope` e use `gsap.matchMedia()` para responsividade e `prefers-reduced-motion`:

```tsx
import { useRef } from 'react';
import { gsap, useGSAP } from '@/src/lib/gsap';

export function ParallaxMedia({ reducedMotion }: { reducedMotion: boolean }) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.fromTo(
          '[data-parallax-target]',
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: scopeRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      });
    },
    { scope: scopeRef, dependencies: [reducedMotion] },
  );

  return (
    <div ref={scopeRef} className="overflow-hidden">
      <div data-parallax-target className="will-change-transform">
        {/* Conteúdo */}
      </div>
    </div>
  );
}
```

### 4.3 Lenis Sincronizado com GSAP
- Conecte `lenis.on('scroll', ScrollTrigger.update)` e dirija `lenis.raf(time * 1000)` dentro de `gsap.ticker.add(...)` com `gsap.ticker.lagSmoothing(0)`.
- Desative o Lenis automaticamente quando `prefers-reduced-motion: reduce` estiver ativo.
- No `cleanup` do `useEffect`, execute na ordem: `gsap.ticker.remove(update)`, `lenis.off('scroll', handleScroll)` e `lenis.destroy()`.

### 4.4 Motion (`motion/react`) para Microinterações e Layout
- Envolva a aplicação com `<MotionConfig reducedMotion="user">`.
- Use molas com amortecimento limpo (`type: 'spring', stiffness: 450, damping: 30, mass: 0.7`) para botões e micro-feedbacks; evite molas frouxas que quicam excessivamente (`bounce > 0.35`).
- Prefira propriedades GPU (`x`, `y`, `scale`, `rotate`, `opacity`, `clipPath`) e `layoutId` apenas em elementos pequenos (indicadores de aba).

### 4.5 Three.js e React Three Fiber (Qualidade de Estúdio)
- **Modelagem Composta:** Construa sujeitos 3D com grupos hierárquicos (`<group>`) combinando múltiplas formas e variações reais de `metalness` e `roughness` (evite um único primitivo isolado).
- **Iluminação e Reflexos Zero-404:** Gere ambiente PBR proceduralmente via `PMREMGenerator` + `RoomEnvironment` (`three/examples/jsm/environments/RoomEnvironment.js`), descartando (`dispose()`) o `PMREMGenerator` imediatamente após gerar a textura e descartando o `envMap` no unmount. Combine com luz chave quente (`directionalLight`), preenchimento frio (`hemisphereLight`) e luz de recorte traseira.
- **Proteção de Scroll e Performance Mobile:**
  - Configure `OrbitControls` com `enableZoom={false}` quando o canvas fizer parte de uma página rolável (para não travar o scroll em celular/trackpad).
  - Detecte renderização por software (`SwiftShader|llvmpipe|softpipe`) via `WEBGL_debug_renderer_info` para limitar `dpr={1}` e desativar sombras pesadas sem alterar o conteúdo da cena.
  - Prenda `webglcontextlost` / `webglcontextrestored` no `domElement` do renderer e forneça fallback 2D elegante.
  - Em `useFrame((_, delta) => ...)`, sempre limite `Math.min(delta, 0.05)` e pause animações contínuas quando `prefers-reduced-motion` estiver ativo.
  - Não use `backdrop-blur` sobre um `<Canvas>` ativo.

### 4.6 Otimização e Compatibilidade
- **Propriedades Compositor-Only:** Anime exclusivamente `transform`, `opacity` e, com parcimônia, `clip-path`. Nunca anime `width`, `height`, `top`, `left`, `padding` ou `margin` no scroll.
- **Mobile Chrome Address Bar:** Configure `ScrollTrigger.config({ ignoreMobileResize: true })` para evitar recalculagens bruscas quando a barra do navegador recolhe no celular.
- **Limpeza de `overflow-x`:** Use `overflow-x: clip` (em vez de `hidden` no `html`/`body`) para não quebrar posicionamento `position: sticky`.

---

## 5. Direção de Conteúdo

### 5.1 Headlines com Personalidade
- **Substitua adjetivos vagos por evidência ou mecanismo.**
  - *Fraco:* "Soluções digitais inovadoras para elevar sua marca ao próximo nível."
  - *Forte:* "Engenharia de interfaces e sistemas 3D para lançamentos industriais de alta precisão."
- **Regra do Corte:** Se uma palavra da headline puder aparecer em qualquer outro segmento sem mudar o sentido, corte ou reescreva.

### 5.2 Copywriting Orientado à Conversão e Ritmo
- **Vocabulário Banido:** Evite clichês de template como *"potencializar"*, *"alavancar"*, *"transformar sua jornada"*, *"soluções sob medida"*, *"inovação de ponta"*, *"desbloqueie"*, *"supercharge"*, *"empower"*.
- **Ritmo Editorial:** Alterne títulos curtos e incisivos (3–7 palavras) com parágrafos objetivos de 2–3 linhas, seguidos por dados concretos (prazos, escopo, métricas reais com unidade) adjacentes ao argumento que comprovam.
- **CTAs Estratégicos:** Use verbos que descrevem o próximo passo exato: `"Agendar Diagnóstico Técnico"`, `"Explorar Estudos de Caso"`, `"Solicitar Proposta de Escopo"`. Nunca use rótulos vagos como `"Saiba Mais"` ou `"Clique Aqui"`.

---

## 6. Padrões de Qualidade (Critérios Objetivos de Avaliação)

Avalie toda entrega de `0` a `10` em cada um dos 10 eixos abaixo. **Nenhuma nota pode ficar abaixo de 8** antes da conclusão:

| Critério | Nota 9–10 (Padrão Internacional) | Critério de Reprovação (< 7) |
| :--- | :--- | :--- |
| **1. Originalidade** | Composição, ritmo e conceito visual únicos para o briefing. | Estrutura reconhecível como template padrão de SaaS/agência. |
| **2. Qualidade Estética** | Proporções refinadas, contraste preciso, zero ruído visual. | Bordas pesadas, sombras sujas, elementos decorativos sem função. |
| **3. Hierarquia Visual** | Olho conduzido em 3 níveis claros: âncora → apoio → ação. | Múltiplos blocos disputando atenção com o mesmo peso visual. |
| **4. Consistência** | Mesma família de raios, espaçamentos, voz e paleta em 100% da página. | Mistura de estilos de botão, fontes ou temperaturas de cinza. |
| **5. Usabilidade** | Fluxo óbvio, zero cliques mortos, feedback instantâneo em ações. | Controles ambíguos, navegação confusa ou texto ilegível sobre mídia. |
| **6. Responsividade** | Reorganização real de layout para mobile, tablet, notebook e 1440px+. | Overflow horizontal, texto espremido ou botões < 44px no celular. |
| **7. Animações** | Movimento intencional, curvas suaves, `useGSAP` limpo, `reduced-motion`. | Movimentos bruscos, excessivos, travando scroll ou vazando memória. |
| **8. Performance** | Só `transform`/`opacity`, assets otimizados, WebGL protegido. | Layout thrashing no scroll, imagens quebradas, quedas de FPS. |
| **9. Acessibilidade** | HTML semântico, foco visível, teclado completo, contraste WCAG AA. | `div` clicável sem semântica, baixo contraste, ausência de `alt`. |
| **10. Conversão** | Proposição nítida acima da dobra, prova adjacente e CTA específico. | Copy genérica sem proposta de valor clara ou CTA escondido. |

---

## 7. Processo de Direção Criativa (10 Fases)

Siga esta sequência sem pular etapas estruturais:

1. **Pesquisa:** Entendimento do negócio, público-alvo, concorrentes e restrições técnicas/móveis.
2. **Estratégia:** Definição do objetivo principal da página, jornada de conversão e arquitetura da informação.
3. **Conceito Criativo:** Escolha da tensão central, metáfora espacial e voz editorial do projeto.
4. **Direção de Arte:** Definição de paleta 60-30-10, pairing tipográfico, estilo fotográfico/3D e motif visual.
5. **UX (Arquitetura & Fluxos):** Desenho da ordem das seções, pontos de decisão, estados de formulário e acessibilidade.
6. **UI (Sistema Visual):** Construção de escala tipográfica, tokens no `@theme`, espaçamentos, botões e componentes base.
7. **Desenvolvimento:** Implementação modular em React + TypeScript + Tailwind CSS, sem conteúdo placeholder.
8. **Motion Design & 3D:** Adição intencional de GSAP/ScrollTrigger, Lenis, Motion e Three.js/R3F com limpeza garantida.
9. **QA (Qualidade Multi-Dispositivo):** Auditoria de links, botões, estados de erro, desktop (1440px) vs mobile (390px), teclado e `prefers-reduced-motion`.
10. **Otimização & Verificação Final:** Checagem de TypeScript (`tsc --noEmit`), build (`vite build`), eliminação de código morto e autoavaliação crítica.

---

## 8. Anti-Generic Design (Regras Rigorosas)

É **estritamente proibido** entregar qualquer um dos padrões abaixo:

| Padrão Proibido (Anti-Slop) | Por que Falha | Substituição Obrigatória |
| :--- | :--- | :--- |
| **Hero centralizado genérico** com badge pill no topo + título genérico + 2 botões + mockup flutuante | Assinatura imediata de template automático | Use um dos 4 arquétipos autorais (Split Assimétrico, Full-Bleed com Scrim, Palco Tipográfico ou 3D Ancorado) |
| **Tríade simétrica de 3 cards iguais** (ícone em caixa colorida + título + 2 linhas) | Previsível e sem hierarquia de importância | Lista editorial numerada (`01.`), Bento assimétrico (`col-span-2` + `col-span-1`) ou narrativa acoplada ao scroll |
| **Pills / chips estáticos** para tags, datas, categorias ou status decorativos | Poluição visual e fragmentação de leitura | Texto limpo sem caixa separado por `·` ou `/` (reserve caixas clicáveis apenas para filtros reais) |
| **Prefixos pseudotécnicos** (`// 01_SISTEMA`, `>_ EXPLORAR`, `STATUS: ONLINE`, `v2.4-CORE`) | Falsa estética técnica que infantiliza o design | Título em prosa natural ou numeração editorial limpa (`01. Estratégia & Escopo`) |
| **Pontos pulsantes decorativos** (`animate-pulse` verde/colorido ao lado de títulos) | Distração visual sem telemetria real | Tipografia limpa; pontos de status só em conexões em tempo real genuínas |
| **Bordas laterais grossas** (`border-l-4` colorida em callouts/cards) | Clichê de UI datada | Separação por respiro (`gap`, `py`) ou borda sutil uniforme `1px` |
| **Gradientes aleatórios** (roxo/ciano neon sem motivo ou fundo creme + terracota automático) | Saturação gratuita sem relação com a marca | Campo neutro calibrado (60%) + superfícies estruturais (30%) + 1 acento intencional (10%) |
| **Emojis como ícones** (`🚀`, `✨`, `🔥`) na interface | Quebra de consistência e tom amador | Ícones vetoriais precisos (`lucide-react`) apenas onde houver função ou affordance real |
| **Animações decorativas sem função** (elementos quicando, flutuando ou girando continuamente) | Fadiga visual e perda de desempenho | Movimento curto com propósito: revelar hierarquia, dar feedback tátil ou traduzir progresso |

---

## 9. Autoavaliação Obrigatória Pré-Entrega

Antes de considerar qualquer tarefa finalizada, execute esta auditoria crítica no código e na interface resultante:

### Checklist de Verificação Crítica
1. **Teste da Identidade:** Se eu esconder o nome da empresa, o layout e a tipografia ainda parecem feitos exclusivamente para este cliente? Se não, ajuste composição, escala e acento.
2. **Teste da Primeira Dobra (Desktop e Mobile):** O título principal, a proposta de valor e o CTA principal aparecem inteiros e legíveis sem corte nem sobreposição?
3. **Teste do Ruído Visual:** Existe algum card dentro de card, pill decorativo estático, ícone sem função, texto com baixo contraste ou `border-l-4`? Se sim, remova.
4. **Teste de Movimento e Limpeza:**
   - Todos os `ScrollTrigger` e tweens estão dentro de `useGSAP` com `scope` ou têm cleanup explícito?
   - O `Lenis` e os listeners de `webglcontextlost` são destruídos ao desmontar?
   - Ativando `prefers-reduced-motion: reduce`, toda a página continua 100% legível e utilizável imediatamente?
   - No celular, rolar sobre uma seção 3D ou animada funciona sem travar a tela?
5. **Teste de Engenharia:** `tsc --noEmit` e `vite build` passam sem erros e sem `console.error` ou assets com 404?

### Regra de Correção Imediata
Se qualquer item acima revelar um ponto fraco (nota `< 8` na Matriz da Seção 6 ou falha no checklist), **corrija o ponto fraco antes de responder ao usuário** — nunca entregue um layout genérico ou incompleto justificando limitações depois.
