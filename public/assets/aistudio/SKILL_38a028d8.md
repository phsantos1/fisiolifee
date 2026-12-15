---
name: design-systems
description: >
  Skill internacional de Design Systems, Brand Strategy, Identidade Visual
  Digital, Arquitetura de Design Tokens, Grid Editorial, Biblioteca de
  Componentes, Component API Design e Governança Visual em React 19,
  TypeScript e Tailwind CSS v4. Opera integrada ao AGENTS.md e às Skills de
  web-design, ux-conversion, motion-interaction e frontend-engineering.
---

# Design Systems & Visual Identity Skill

> **Escopo e Alinhamento:** Esta Skill integra-se diretamente ao `AGENTS.md` e às Skills `web-design`, `ux-conversion`, `motion-interaction` e `frontend-engineering`, respeitando a stack instalada (`React 19`, `TypeScript`, `Tailwind CSS v4`, `Lucide React`, `GSAP`, `Motion`). Um Design System profissional garante **consistência e escala técnica sem padronizar a alma visual de clientes diferentes**.

---

## 0. Tese do Design System Autoral

Sistemas genéricos parecem todos iguais porque confundem **padronização de engenharia** com **clonagem estética**. A arquitetura de tokens e a API dos componentes devem ser reutilizáveis; **a camada semântica (tipografia, cor, proporção, raio, ritmo e grafismo) pertence exclusivamente à marca de cada projeto**.

---

## 1. Brand Strategy (Da Estratégia à Interface)

### 1.1 Posicionamento e Eixos Polares de Personalidade
Antes de definir qualquer token de cor ou fonte, posicione a marca em **4 Eixos Polares** (escala `-3` a `+3`), evitando o centro neutro sem personalidade:

1. **Forma:** Geométrico / Racional ↔ Orgânico / Tátil
2. **Voz:** Editorial / Contemplativo ↔ Direto / Utilitário
3. **Temperatura:** Mineral Frio (ardósia, aço) ↔ Terroso Quente (alabastro, latão)
4. **Densidade:** Galeria Arejada ↔ Instrumento de Alta Precisão

### 1.2 Tradução Estratégica para Decisões de Interface

| Atributo da Marca | Tradução em Tipografia | Tradução em Raio & Borda | Tradução em Superfície & Ritmo |
| :--- | :--- | :--- | :--- |
| **Precisão / Engenharia** | Display geométrico firme + Mono tabular (`tabular-nums`) | Raios curtos (`4px–8px`), linhas técnicas `1px` | Alta clareza estrutural, divisões nítidas, sem ornamentos |
| **Editorial / Curadoria** | Display serifado de alto contraste + corpo humanista | Cantos secos (`0px–4px`) ou suaves (`12px` só em mídia) | Espaço negativo amplo (`py-24`), assimetria de colunas |
| **Hospitalidade / Bem-estar** | Neo-grotesca aberta + corpo acolhedor | Raios médios (`10px–16px`), bordas suaves `black/8` | Neutros quentes calibrados, transições suaves e lentas |
| **Alta Energia / Produto** | Condensed display de impacto + sans limpo | Contrastes fortes entre blocos retos e CTAs nítidos | Contraste alto, foco imediato no objeto e na ação |

### 1.3 Diferenciação Competitiva
Mapeie o padrão visual dominante dos 3 principais concorrentes do cliente (ex.: "todos usam fundo azul escuro com gradientes neon") e escolha deliberadamente um território cromático, tipográfico e compositivo que destaque a marca mantendo legibilidade e familiaridade de uso.

---

## 2. Visual Identity System

### 2.1 Paletas Cromáticas Avançadas e Teoria das Cores
Aplique a disciplina **60–30–10** com rigor matemático:
- **60% Canvas Dominante:** Fundo principal com saturação `< 5%`. Escolha **subtom exclusivamente quente** (ex.: `#F7F6F2` alabastro / `#141413` carvão quente) **ou exclusivamente frio** (ex.: `#F8FAFC` / `#0B1120` ardósia). Nunca misture cinza azulado com fundo bege.
- **30% Superfícies Estruturais:** Cards, painéis secundários e divisores. Mantenha diferença de luminosidade controlada em relação ao canvas (`<= 7%` no modo claro, `<= 12%` no modo escuro).
- **10% Acento Estratégico:** Uma única cor primária de marca concentrada em CTAs principais, estados ativos, indicadores de progresso e foco.
- **Cores Semânticas de Feedback:** `success`, `warning`, `danger` e `info` calibradas na mesma temperatura da paleta. **Regra de Ouro:** Nunca comunique estado apenas por cor — acompanhe sempre de texto explícito ou ícone semântico.

### 2.2 Contraste, Acessibilidade e Compensação Óptica
- **WCAG AA Obrigatório:** Texto normal (`< 18px` ou `< 14px` bold) `>= 4.5:1`; texto grande e componentes de UI/bordas de foco `>= 3:1`.
- **Compensação em Dark Mode:** Texto claro sobre fundo escuro sofre irradiação óptica e parece mais fino. Aumente sutilmente o `letter-spacing` (`+0.01em`), evite pesos ultra-leves (`300`) e use off-white suave (`#F3F4F6` ou `#ECEAE4`) em vez de branco puro `#FFFFFF` em textos longos.

### 2.3 Sistemas Tipográficos e Escala Fluida (`clamp()`)
- **Regra 2 + 1:** Máximo de **2 famílias** (1 Display + 1 Corpo) + **1 Monospace** apenas para dados, códigos e métricas tabulares.
- **Anti-Default:** Não recorra automaticamente a `Inter`, `Roboto`, `Geist` ou `Space Grotesk`. Selecione fontes que expressem o posicionamento da Seção 1.
- **Escala Fluida de Produção:**

| Papel | Escala CSS (`clamp` / tamanho) | Line-Height | Tracking & Disciplina |
| :--- | :--- | :--- | :--- |
| **Display Hero** | `clamp(2.25rem, 4.5vw, 4.25rem)` | `1.02–1.08` | `-0.03em`, `text-wrap: balance` |
| **Título de Seção (H2)** | `clamp(1.5rem, 2.8vw, 2.5rem)` | `1.12–1.18` | `-0.02em`, `text-wrap: balance` |
| **Subtítulo / Card (H3)** | `clamp(1.125rem, 1.4vw, 1.375rem)` | `1.25–1.35` | `-0.01em` |
| **Corpo (Body)** | `clamp(0.9375rem, 1vw, 1.0625rem)` | `1.55–1.68` | Medida `55ch–70ch` |
| **Metadado / Microcopy** | `0.75rem–0.8125rem` (`12–13px`) | `1.4` | Texto natural limpo, sem `uppercase` gritante nem pills |
| **Dados / Métricas** | Escala contextual | `1.2` | `font-variant-numeric: tabular-nums` |

### 2.4 Direção de Imagem, Iconografia e Linguagem Proprietária
- **Fotografia e Mídia:** Direção coerente de iluminação, contraste e proporção (`16:9`, `4:3`, `3:4`). Em sobreposição de texto sobre mídia, aplique scrim graduado garantindo `>= 4.5:1` de contraste em toda a área do texto.
- **Iconografia (`Lucide React`):** Padronize `strokeWidth` (`1.5` para editorial/luxo; `1.75–2` para utilitário/dashboard). Nunca use emojis como substitutos de ícones nem prefixe cada linha de texto com ícones decorativos; reserve ícones para **affordances e estados reais**.
- **Elementos Proprietários:** Defina 1–2 assinaturas gráficas simples (ex.: linha divisória `1px` estendida até a margem, indexação editorial `01 ·`, cantos chanfrados ou máscara de corte) aplicadas com moderação.

---

## 3. Design Tokens Architecture

### 3.1 Estrutura em 3 Camadas
1. **Primitivos (`--raw-*`):** Valores absolutos de cor/escala (`--raw-stone-50: #F7F6F2`, `--raw-ember-700: #C2410C`). Nunca usados diretamente nos componentes.
2. **Semânticos (`--color-*`, `--space-*`, `--radius-*`):** Papéis de significado (`--color-canvas`, `--color-surface`, `--color-accent`, `--color-border`). É a camada alterada entre temas claro/escuro e entre marcas.
3. **Tokens de Componente (Opcional e Pontual):** Apenas quando um componente exige desacoplamento específico (ex.: `--control-height-md: 2.75rem`).

### 3.2 Matemática de Raios, Elevação e Espaçamento
- **Nested Radius Rule:** Sempre que um elemento arredondado estiver dentro de um container arredondado com padding:

$$r_{\text{interno}} = \max(0,\; r_{\text{externo}} - \text{padding})$$

- **Elevação Única:** Use **no máximo 1 nível de elevação** por tela. Separe superfícies com **borda fina (`1px`) ou contraste sutil de fundo ou sombra suave** — evite combinar sombra pesada + borda grossa + backdrop blur em dezenas de cards.
- **Regra de Padding:** O padding externo do container (`p-6`) deve ser **maior ou igual** ao espaçamento entre filhos internos (`gap-4`).

### 3.3 Temas Claros, Escuros e Governança
- **Tailwind CSS v4 (`src/index.css`):** Sempre declare `@custom-variant dark (&:where(.dark, .dark *));` abaixo de `@import "tailwindcss";` quando suportar alternância de tema via classe `.dark` no `<html>`.
- **Proibição de `!important`:** Nunca inverta um tema claro para escuro sobrescrevendo classes com `!important`. Mapeie `:root` e `.dark` nas variáveis CSS consumidas por `@theme inline`.
- **Governança de Tokens:** Novos tokens exigem justificativa de papel semântico; depreciações devem manter alias temporário até a migração completa dos componentes.

---

## 4. Layout & Grid Systems

### 4.1 Grid Editorial e Composição Assimétrica
- **Grid Base:** 12 colunas em desktop (`gap-6 lg:gap-8`), 6–8 colunas em tablet, 4 colunas ou fluxo único em smartphone.
- **Containers Fluidos:** Largura máxima contida entre `1200px` e `1360px` para leitura/interfaces editoriais (`mx-auto px-5 sm:px-8`), com permissão para faixas *full-bleed* apenas em mídia panorâmica ou palcos 3D.
- **Assimetria Controlada:** Combine blocos `7 + 5`, `4 + 8` (`sticky` na coluna menor) e deslocamentos verticais em grades Bento assimétricas (`col-span-2` ao lado de `col-span-1`), alternando ritmo denso e respiro visual.

### 4.2 Breakpoints e Adaptação Real Entre Dispositivos
- `base (< 640px)`: Fluxo vertical priorizando ação primária, controles `>= 44px`, tabelas convertidas em lista estruturada ou scroll horizontal indicado.
- `sm (640px)` e `md (768px)`: Colunas `2×` comparativas, navegação expandida apenas quando couber em uma linha sem quebra.
- `lg (1024px)` e `xl (1280px+)`: Composição assimétrica completa, sidebars/índices `sticky`, revelações de scroll e interações de ponteiro fino.
- **Container Queries (`@container`):** Use em cards reutilizáveis que aparecem tanto em uma grade estreita (3 colunas) quanto em destaque largo (2/3 da tela).

---

## 5. Component Library (Padrões Profissionais)

| Componente | Regras de Design, Ergonomia e Acessibilidade |
| :--- | :--- |
| **Botões** | `min-h-11` (`44px`), `px ≈ 2 × py`, label em 1 linha (`whitespace-nowrap shrink-0`), `focus-visible` nítido, estado `loading` preservando largura mínima. Máximo 1 botão primário dominante por bloco de decisão. |
| **Inputs** | Altura `>= 44px`, `<label>` visível acima (nunca apenas placeholder), texto de ajuda vinculado por `aria-describedby`, borda de erro acompanhada de mensagem clara abaixo (`role="alert"` ou `aria-invalid`). |
| **Formulários** | Agrupamento lógico (`fieldset`/`legend`), espaçamento `gap-4` entre campos e `gap-6` entre grupos, botão de envio alinhado à leitura natural e feedback completo (`idle / submitting / success / error`). |
| **Navegação** | Top Bar estrita em **3 zonas**: Wordmark em texto único · 4–5 links curtos (`whitespace-nowrap`) · 1 CTA primário. Nunca pendure badges, pills ou subtítulos no logo do header. |
| **Menus** | Trigger `<button>` com `aria-expanded` e `aria-controls`; fechamento com `Escape` e clique fora; gerenciamento de foco ao abrir/fechar drawer mobile. |
| **Cards** | Sem borda lateral grossa (`border-l-4`), sem *sandwich* de badges pill no topo e **sem cards dentro de cards**. Use tipografia de apoio limpa com separador `·`. |
| **Modais / Drawers** | `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, *focus trap*, retorno de foco ao gatilho ao fechar e bloqueio de scroll de fundo (`lenis.stop()`). Nunca disparar na chegada à página. |
| **Tabs** | `role="tablist"`, `role="tab"` com `aria-selected`, `role="tabpanel"` com `aria-labelledby`, navegação por setas `ArrowLeft`/`ArrowRight` e indicador visual limpo (sem pílulas neon). |
| **Accordions** | Cabeçalho `<button>` nativo (`w-full text-left flex justify-between min-h-11`), `aria-expanded`, ícone rotativo discreto (`180deg`) com `prefers-reduced-motion` respeitado. |
| **Tabelas** | `<th scope="col">`, números alinhados à direita com `tabular-nums`, hover sutil de linha sem ícones/pontos coloridos decorativos repetidos em toda célula, fallback responsivo limpo no celular. |
| **Feedbacks** | Banners/Toasts com `role="status"` (info/sucesso) ou `role="alert"` (erro); ícone + texto objetivo (nunca apenas cor); botão de fechar acessível. |
| **Dashboard** | Máximo 1 nível de elevação; números em `tabular-nums`; estados `loading / empty / error` independentes por módulo; sem placares artificiais inventados. |

---

## 6. Component API Design

1. **Variantes Semânticas Tipadas:** Nomeie variantes pelo **papel funcional** (`variant: 'primary' | 'secondary' | 'ghost' | 'danger'`), nunca pela cor (`variant: 'orange'`).
2. **Herança Nativa HTML:** Estenda `ComponentPropsWithRef<'button'>` / `ComponentPropsWithRef<'input'>` para manter compatibilidade total com `aria-*`, `data-*`, `disabled` e `ref` nativo do React 19.
3. **Composition First:** Prefira passar `children` e subcomponentes compostos (`Card.Header`, `Card.Body`) em vez de criar 15 props (`title`, `subtitle`, `badge`, `footerText`, `extraIcon`...).
4. **Contrato de Documentação:** Todo componente de biblioteca deve documentar: Propósito, Variantes permitidas, Regras de acessibilidade (ARIA/teclado) e Exemplo mínimo de uso.

---

## 7. Design Systems para Diferentes Produtos

| Produto | Escala de Densidade | Raios & Elevação | Tipografia & Dados | Foco do Sistema |
| :--- | :--- | :--- | :--- | :--- |
| **Landing Page** | Baixa / Arejada (`py-20+`) | Assinatura autoral da marca; poucos containers fechados | Display forte (`clamp`) + corpo editorial | Impacto na dobra, storytelling e 1 CTA claro |
| **Site Institucional** | Média-Baixa | Consistente entre serviços, cases e páginas de texto | Hierarquia editorial clara + legendas limpas | Autoridade, legibilidade longa e portfólio |
| **E-Commerce** | Média | Limpo, neutro para não competir com fotos de produtos | Preços em `tabular-nums`, clareza de variação | Galeria, seletores sem erro, confiança e checkout |
| **SaaS** | Média-Alta | Sutil (`rounded-lg`, bordas `1px`, foco nítido) | Sans legível + `tabular-nums` em planos/uso | Fluxos recorrentes, estados vazios e feedbacks |
| **Dashboard** | Alta (controlada) | `6px–8px`, 1 elevação máxima | Monospace/tabular obrigatório para séries | Escaneabilidade rápida, filtros e resiliência |
| **Sistema Admin** | Alta | Compacto (`min-h-10` desktop / `44px` touch) | Rótulos explícitos, status textuais | Tabelas, validação rígida e prevenção de erro |

---

## 8. Visual Consistency (Auditoria e Prevenção de Deriva)

### Regras Invioláveis de Consistência
- **Zero Mistura de Temperaturas:** Audite todos os hexadecimais e classes `slate/gray/zinc/stone` do repositório — apenas **uma** família neutra por projeto.
- **Consistência de Raios e Alturas:** Botões e inputs lado a lado devem compartilhar exatamente o mesmo `radius` e a mesma altura mínima (`min-h-11`).
- **Prevenção de Páginas Desconexas:** Subpáginas (Sobre, Produto, Checkout, Configurações) devem reutilizar `PageShell`, escala de headings (`h1`/`h2`) e tokens semânticos de `index.css`.

---

## 9. Implementation Lab (React 19 + TypeScript + Tailwind CSS v4)

### 9.1 Estrutura de Pastas do Design System

```text
src/
├── styles/ (ou src/index.css)   # Tokens primitivos, semânticos (:root/.dark) e @theme
├── lib/
│   └── cn.ts                    # Concatenador de classes seguro
└── components/ui/
    ├── Button.tsx               # Botão primitivo com variantes tipadas e ref React 19
    ├── Field.tsx                # Input acessível com label, helpText e error inline
    └── Tabs.tsx                 # Compound component com navegação por teclado
```

### 9.2 Tokens + Tema Claro/Escuro em Tailwind CSS v4 (`src/index.css`)

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --ds-canvas: #f7f6f2;
  --ds-surface: #efece6;
  --ds-surface-elevated: #fbfbf9;
  --ds-ink: #141413;
  --ds-muted: #52514e;
  --ds-accent: #c2410c;
  --ds-accent-ink: #ffffff;
  --ds-border: rgba(20, 20, 19, 0.12);
  --ds-radius-sm: 0.375rem;
  --ds-radius-md: 0.5rem;
  --ds-radius-lg: 0.75rem;
}

.dark {
  --ds-canvas: #121211;
  --ds-surface: #1b1b19;
  --ds-surface-elevated: #222220;
  --ds-ink: #f1efe9;
  --ds-muted: #a6a39c;
  --ds-accent: #ea580c;
  --ds-accent-ink: #ffffff;
  --ds-border: rgba(241, 239, 233, 0.14);
}

@theme inline {
  --color-canvas: var(--ds-canvas);
  --color-surface: var(--ds-surface);
  --color-surface-elevated: var(--ds-surface-elevated);
  --color-ink: var(--ds-ink);
  --color-muted: var(--ds-muted);
  --color-accent: var(--ds-accent);
  --color-accent-ink: var(--ds-accent-ink);
  --color-border-subtle: var(--ds-border);
  --radius-ds-sm: var(--ds-radius-sm);
  --radius-ds-md: var(--ds-radius-md);
  --radius-ds-lg: var(--ds-radius-lg);
}
```

### 9.3 Primitivo `Button` (`src/components/ui/Button.tsx`)

```tsx
import type { ComponentPropsWithRef, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'md' | 'lg';

interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  iconRight?: ReactNode;
}

const VARIANT_MAP: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-canvas hover:bg-accent hover:text-accent-ink border border-transparent',
  secondary: 'bg-surface text-ink border border-border-subtle hover:border-ink/35',
  ghost: 'bg-transparent text-ink border border-transparent hover:bg-surface',
};

const SIZE_MAP: Record<ButtonSize, string> = {
  md: 'min-h-11 px-5 py-2.5 text-sm',
  lg: 'min-h-12 px-6 py-3 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  iconRight,
  disabled,
  className = '',
  children,
  type = 'button',
  ref,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-ds-md font-medium',
        'whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        'disabled:cursor-not-allowed disabled:opacity-55',
        VARIANT_MAP[variant],
        SIZE_MAP[size],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <span>{isLoading ? 'Processando...' : children}</span>
      {iconRight && !isLoading && (
        <span aria-hidden="true" className="inline-flex items-center">
          {iconRight}
        </span>
      )}
    </button>
  );
}
```

### 9.4 Compound Component `Tabs` Acessível (`src/components/ui/Tabs.tsx`)

```tsx
import { createContext, useContext, useId, useRef, type KeyboardEvent, type ReactNode } from 'react';

interface TabsContextValue {
  baseId: string;
  activeValue: string;
  onChange: (value: string) => void;
  registerTab: (el: HTMLButtonElement | null) => void;
  tabsRef: React.MutableRefObject<HTMLButtonElement[]>;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('Componentes Tabs.* devem estar dentro de <Tabs>.');
  return ctx;
}

export function Tabs({
  value,
  onChange,
  children,
}: {
  value: string;
  onChange: (next: string) => void;
  children: ReactNode;
}) {
  const baseId = useId();
  const tabsRef = useRef<HTMLButtonElement[]>([]);

  const registerTab = (el: HTMLButtonElement | null) => {
    if (el && !tabsRef.current.includes(el)) {
      tabsRef.current.push(el);
    }
  };

  return (
    <TabsContext.Provider value={{ baseId, activeValue: value, onChange, registerTab, tabsRef }}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

Tabs.List = function TabsList({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="inline-flex flex-wrap gap-1 rounded-ds-md bg-surface p-1 border border-border-subtle"
    >
      {children}
    </div>
  );
};

Tabs.Trigger = function TabsTrigger({ value, children }: { value: string; children: ReactNode }) {
  const { baseId, activeValue, onChange, registerTab, tabsRef } = useTabsContext();
  const isSelected = activeValue === value;

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const list = tabsRef.current.filter((el) => document.contains(el));
    const idx = list.indexOf(e.currentTarget);
    if (idx === -1 || list.length === 0) return;

    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % list.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + list.length) % list.length;
    else return;

    e.preventDefault();
    const target = list[nextIdx];
    target.focus();
    const nextValue = target.getAttribute('data-tab-value');
    if (nextValue) onChange(nextValue);
  };

  return (
    <button
      ref={registerTab}
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      data-tab-value={value}
      aria-selected={isSelected}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={isSelected ? 0 : -1}
      onClick={() => onChange(value)}
      onKeyDown={handleKeyDown}
      className={[
        'min-h-10 rounded-ds-sm px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        isSelected ? 'bg-surface-elevated text-ink shadow-xs' : 'text-muted hover:text-ink',
      ].join(' ')}
    >
      {children}
    </button>
  );
};

Tabs.Panel = function TabsPanel({ value, children }: { value: string; children: ReactNode }) {
  const { baseId, activeValue } = useTabsContext();
  if (activeValue !== value) return null;

  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      className="pt-5"
    >
      {children}
    </div>
  );
};
```

---

## 10. Quality Control (Matriz, Checklist e Auditoria)

### 10.1 Matriz de Avaliação de Design System (0–10)
Nenhuma entrega deve ficar abaixo de **8/10**:

| Critério | Padrão 9–10 | Falha Bloqueante (< 7) |
| :--- | :--- | :--- |
| **Identidade & Caráter** | Sistema visual traduz posicionamento exclusivo da marca. | Visual genérico com defaults sem identidade própria. |
| **Disciplina de Tokens** | 100% das cores/raios/fontes ancorados em tokens semânticos. | Hexadecimais soltos, mistura quente/frio e valores mágicos. |
| **Tipografia & Hierarquia** | Escala `clamp()` fluida, 2+1 fontes, `balance` e `tabular-nums`. | Quebra órfã, excesso de pesos ou contraste insuficiente. |
| **Arquitetura de Componentes** | API tipada, composição limpa, zero duplicação e estados completos. | Props booleanas em excesso, controles sem foco ou estados faltantes. |
| **Consistência & Escala** | Mesma altura, raio e ritmo entre todas as telas e breakpoints. | Botões e inputs desalinhados, cards aninhados ou pills decorativos. |
| **Acessibilidade** | WCAG AA, teclado completo (Tabs, Modais, Menus) e tema consistente. | Falha de contraste em dark mode ou foco invisível. |

### 10.2 Checklist de Auditoria do Design System
1. A paleta respeita 60-30-10 e mantém temperatura cromática coerente em claro e escuro?
2. Todos os pares texto/fundo e bordas de foco atingem contraste WCAG AA (`4.5:1` / `3:1`)?
3. Raios internos respeitam $r_{\text{interno}} = r_{\text{externo}} - \text{padding}$ e há no máximo 1 elevação por tela?
4. Todos os botões, inputs e itens tocáveis têm altura `>= 44px` no mobile e labels de botão ficam em 1 linha (`whitespace-nowrap`)?
5. O sistema está livre de cards aninhados, `border-l-4` decorativos, badges pill estáticos e emojis como ícones?
6. O Design System suporta personalização rápida para outro cliente alterando apenas tokens semânticos e tipografia?

---

## 11. Creative Direction (Contra Sistemas Genéricos)

Para impedir que a existência de um Design System produza sites parecidos em série:
1. **Troque o DNA Semântico a Cada Cliente:** Nunca reutilize o mesmo pairing tipográfico, a mesma temperatura de neutro ou a mesma cor de acento entre dois projetos distintos.
2. **Defina uma Assinatura Única por Projeto:** Decida no início qual é o detalhe memorável (ex.: índice numérico editorial no canto superior, moldura contínua de `1px`, contraste entre serif monumental e mono técnico, ou palco 3D integrado à grade).
3. **Respeite o Ritmo do Conteúdo:** Adapte densidade, proporções de mídia e espaçamento ao negócio — um portal editorial precisa de silêncio visual e margens generosas; um painel financeiro precisa de clareza tabular imediata.
4. **Teste de Despersonalização:** Antes de finalizar, imagine o logotipo de outra empresa no header. Se o site ainda parecer adequado a qualquer concorrente genérico, **reforce a direção de arte e a voz visual antes de entregar**.
