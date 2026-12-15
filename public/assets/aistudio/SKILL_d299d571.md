---
name: frontend-engineering
description: >
  Skill internacional de Arquitetura Frontend & Engenharia de Software para
  aplicações React 19, TypeScript, Tailwind CSS v4, Vite e integrações
  full-stack Express. Cobre arquitetura escalável, TypeScript avançado, Design
  Systems, integrações de API, segurança, SEO, Core Web Vitals, testes,
  produção e auditoria técnica em alinhamento com AGENTS.md e as Skills de
  web-design, ux-conversion e motion-interaction.
---

# Frontend Architecture & Engineering Skill

> **Escopo e Compatibilidade:** Esta Skill opera em estrito alinhamento com `AGENTS.md`, `skills/web-design/SKILL.md`, `skills/ux-conversion/SKILL.md` e `skills/motion-interaction/SKILL.md`. Respeita a stack instalada no projeto (`React 19`, `TypeScript`, `Tailwind CSS v4`, `Vite`, `Express`, `Lucide React`, `GSAP`, `Motion`, `Lenis`, `Three.js`, `@react-three/fiber`, `@react-three/drei`). Não invente APIs inexistentes nem adicione complexidade ou dependências sem justificativa técnica concreta.

---

## 0. Princípios de Principal Engineer

1. **Simplicidade Evolutiva:** Arquitetura boa reduz o custo de mudança amanhã, não multiplica pastas e abstrações especulativas hoje. Extraia abstrações após observar repetição ou acoplamento real.
2. **Fronteiras Claras (Boundaries):** Dados externos não são confiáveis; componentes de UI não devem conhecer detalhes de transporte HTTP; código de servidor (`server.ts`) nunca vaza segredos para o bundle do navegador.
3. **Falha Previsível:** Toda operação assíncrona tem estados explícitos de carregamento, vazio, erro recuperável e cancelamento no unmount.
4. **Custo Visível:** Cada dependência, re-render, efeito WebGL e requisição de rede tem orçamento mensurável de CPU, memória e latência.

---

## 1. React Architecture

### 1.1 Organização Escalável de Pastas
Para projetos de pequeno a grande porte, evolua de uma separação simples por camada para **domínios/features** quando o app passar de 3–4 fluxos independentes:

```text
src/
├── app/                 # Entrypoint, Providers globais (MotionConfig, Router, ErrorBoundary)
├── lib/                 # Clientes puros (httpClient, analytics, gsap, formatters, validators)
├── hooks/               # Hooks transversais (useLenis, usePrefersReducedMotion, useAsyncResource)
├── components/
│   ├── ui/              # Primitivos do Design System (Button, Field, Modal, Tabs)
│   ├── layout/          # PageShell, Header, Footer, Grid containers
│   ├── motion/          # Wrappers GSAP / Motion reutilizáveis
│   └── three/           # Cenas e canvas React Three Fiber isolados
├── features/            # Módulos de negócio isolados (ex.: checkout/, catalog/, lead-capture/)
│   └── <feature>/
│       ├── components/
│       ├── hooks/
│       ├── api.ts
│       └── types.ts
└── pages/               # Composição de seções/features por rota
```

**Regra de Dependência:** `features/` pode importar de `components/`, `hooks/` e `lib/`. Componentes em `components/ui/` **nunca** importam de `features/`.

### 1.2 Composition Patterns e Prevenção de Re-Renders
- **Colocation de Estado:** Mantenha o estado o mais próximo possível de quem o consome. Só eleve estado quando dois irmãos realmente precisarem sincronizar.
- **Isolamento via `children`:** Quando um componente pai possui estado frequente (ex.: controle de scroll, filtro ou timer), passe a árvore pesada como `children` para que ela não re-renderize quando o pai atualizar:

```tsx
function InteractiveFrame({ children }: { children: ReactNode }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {/* children mantém a mesma referência do pai e não re-renderiza */}
      {children}
    </div>
  );
}
```

- **Compound Components:** Para tabs, accordions e menus complexos, prefira composição explícita (`<Tabs><Tabs.List /><Tabs.Panel /></Tabs>`) em vez de um componente monolítico com 18 props booleanas.
- **`useMemo` e `useCallback` com Critério:** Não envolva cálculos triviais em `useMemo`. Use apenas para: (a) preservar identidade referencial passada a hooks de efeito/observadores ou filhos pesados, e (b) transformações reais em conjuntos grandes de dados.
- **Hooks Personalizados:** Todo hook assíncrono deve encapsular `AbortController`, retorno tipado em união discriminada e limpeza no `return` do `useEffect`. Use `useSyncExternalStore` para assinar fontes externas do navegador (ex.: `matchMedia`, `online/offline`, `localStorage`).

### 1.3 Hierarquia de Gerenciamento de Estado
Escolha a camada certa antes de criar Contextos globais:
1. **Estado Local (`useState` / `useReducer`):** Aberturas de modal, valores de formulário, transições locais.
2. **Estado na URL (`URLSearchParams`):** Filtros, paginação, ordenação, busca, aba ativa compartilhável por link.
3. **Contexto Focado por Domínio:** Autenticação, tema, carrinho de compras (separe `StateContext` de `ActionsContext` se muitos consumidores só dispararem ações).
4. **Estado de Servidor / Cache:** Dados remotos cacheados com controle de deduplicação, invalidação e revalidação.

---

## 2. TypeScript Mastery

### 2.1 Rigor e Contratos Seguros
Habilite e mantenha opções estritas (`"strict": true`, `"noUncheckedIndexedAccess": true` quando possível no projeto) e evite `any` e *type assertions* cegas (`as Foo`) em dados externos.

### 2.2 Discriminated Unions (Tornando Estados Impossíveis Inexistentes)
**Anti-padrão:** `{ isLoading: boolean; isError: boolean; data?: User; error?: string }` (permite `isLoading: true` e `isError: true` simultaneamente).
**Padrão obrigatório:**

```typescript
export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string; retryable: boolean };

export function assertNever(value: never): never {
  throw new Error(`Estado não tratado: ${JSON.stringify(value)}`);
}
```

### 2.3 Generics, Utility Types e React 19
- **React 19 `ref` como prop:** No React 19, componentes funcionais aceitam `ref` diretamente em `props` sem exigir `React.forwardRef`:

```tsx
import type { ComponentPropsWithRef } from 'react';

interface InputProps extends ComponentPropsWithRef<'input'> {
  label: string;
  error?: string;
}
```

- **Generics para Coleções e Seletores:**

```tsx
interface SelectOption<TValue extends string | number> {
  value: TValue;
  label: string;
}

interface SegmentedControlProps<TValue extends string | number> {
  options: readonly SelectOption<TValue>[];
  value: TValue;
  onChange: (next: TValue) => void;
}
```

- **Validação de Borda (`unknown` → Tipo Confiável):** Sempre valide payloads de API (`response.json()`) usando *type guards* antes de propagá-los para a UI.

---

## 3. Design System Engineering

### 3.1 Arquitetura de Tokens em Camadas
Separe tokens em **Primitivos** (escala bruta de cor/espaço) e **Semânticos** (papel na interface) no `@theme` do `src/index.css`:
- `--color-canvas` (60%), `--color-surface` (30%), `--color-ink`, `--color-muted`, `--color-accent` (10%), `--color-border`.
- `--font-display`, `--font-sans`, `--font-mono`.
- **Customização por Cliente:** Mudar a marca de um projeto deve exigir ajuste apenas nos tokens semânticos e na tipografia, sem reescrever lógica de componentes primitivos.

### 3.2 Componentes Primitivos e Variantes
- Primitivos (`Button`, `Input`, `Textarea`, `Select`, `Surface`) encapsulam acessibilidade (`focus-visible`, `min-h-11` para toque móvel, estados `disabled` e `aria-invalid`), evitando que cada página reinvente classes de foco ou contraste.
- Mapeie variantes via dicionários tipados (`const VARIANT_CLASSES: Record<ButtonVariant, string>`) com largura de toque e espaçamento consistentes (`padding horizontal ≈ 2 × padding vertical`).

---

## 4. Tailwind CSS Advanced (v4)

### 4.1 Padrões para Tailwind CSS v4 (`@import "tailwindcss";`)
- **Theme-first:** Declare fontes, cores e breakpoints customizados no bloco `@theme` em `src/index.css`; evite espalhar cores hexadecimais arbitrárias (`bg-[#123456]`) por dezenas de arquivos — defina tokens semânticos reutilizáveis.
- **Modo Claro/Escuro (quando houver toggle `.dark`):** Declare `@custom-variant dark (&:where(.dark, .dark *));` logo abaixo de `@import "tailwindcss";` e sempre faça par completo de superfície + texto + borda (`bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100`).
- **Organização de Classes:** Siga ordem consistente (`Layout/Display → Posição → Dimensão/Espaço → Tipografia → Superfície/Borda → Estados/Transição`).
- **Composição Limpa:** Crie um utilitário `cn(...inputs: Array<string | false | null | undefined>) => inputs.filter(Boolean).join(' ')` em `src/lib/cn.ts` para compor variantes sem duplicar strings longas.
- **Zero CSS Paralelo Desnecessário:** Não crie arquivos `.css` por componente; concentre estilos utilitários no JSX e apenas regras globais de base (`@layer base`) no `src/index.css`.

---

## 5. Application Architecture (Padrões por Tipo de Aplicação)

| Tipo de Aplicação | Foco Arquitetural | Decisões Obrigatórias |
| :--- | :--- | :--- |
| **Landing Page** | Velocidade de primeira dobra e conversão | Bundle enxuto, `React.lazy` para 3D/mídias pesadas abaixo da dobra, zero dependências de estado global |
| **Site Institucional** | SEO, conteúdo estruturado e escalabilidade editorial | Dados de cases/serviços tipados em módulos isolados, metadados por página, fallback de mídia |
| **E-Commerce** | Consistência de catálogo, variantes, carrinho e checkout | Estado de carrinho persistido com validação de esquema, URL state para filtros, proteção contra duplo clique no checkout |
| **Dashboard** | Densidade de leitura, filtros e dados em tempo real | `tabular-nums`, estados independentes por painel (um erro não derruba o dashboard todo), memorização em agregações |
| **Sistema Web / SaaS** | Fluxos multi-etapas, permissões e confiabilidade | Separação por `features/`, guards de autorização no servidor, rascunho seguro em formulários longos, logs de erro |

---

## 6. API & Backend Integration

### 6.1 Consumo Resiliente com `fetch`
Todo cliente HTTP deve:
1. Receber `AbortSignal` para cancelar requisições antigas quando o usuário digita em busca ou muda de rota.
2. Aplicar timeout explícito (`AbortSignal.timeout` ou timer com `AbortController`).
3. Checar `response.ok` e converter falhas em classe/estrutura `ApiError` com `status`, `code` e `message` amigável ao usuário.
4. Validar o JSON retornado antes de entregá-lo ao estado React.

### 6.2 Cache, Deduplicação e Mutações
- Em leituras repetidas (catálogo, perfil, configurações), evite disparar múltiplas chamadas idênticas em paralelo armazenando promessas em voo (`inFlightRequests` `Map`) ou cache com TTL curto.
- Após mutações (`POST`/`PATCH`/`DELETE`), invalide explicitamente o cache afetado ou atualize o estado de forma previsível; só use *optimistic UI* quando houver reversão limpa em caso de erro.

### 6.3 Autenticação, Autorização e Proxies
- **Proxy Backend (`/api/*`):** Em arquiteturas full-stack (`server.ts` com Express + Vite middlewares), toda chamada a serviços que exijam chaves privadas (ex.: `@google/genai` com `GEMINI_API_KEY`, gateways de pagamento, bancos de dados) deve passar por rotas `/api/*` no servidor.
- **Autorização Real:** Esconder um botão na UI do React é apenas conveniência visual; **toda verificação de papel/permissão (RBAC) e posse de recurso deve ser aplicada no backend**.

---

## 7. Security Engineering

1. **Segredos e Variáveis de Ambiente:**
   - Variáveis privadas ficam **apenas** no servidor (`process.env.*`) e documentadas com valores fictícios em `.env.example`.
   - Apenas valores realmente públicos podem usar prefixo `VITE_` (`import.meta.env.VITE_*`). Nunca coloque chaves de API privadas em `VITE_*` nem no código do cliente.
2. **Prevenção de XSS:**
   - Confie no escaping automático do JSX (`{userText}`).
   - Proíba `dangerouslySetInnerHTML`; caso conteúdo HTML rico seja inevitável, sanitize rigorosamente antes de renderizar.
   - Em `<a href={url}>` vindo de dados externos, valide protocolo (`url.startsWith('https://') || url.startsWith('http://') || url.startsWith('/')`) bloqueando `javascript:` e `data:`.
3. **Validação e Integridade:**
   - Valide e limite tamanho/formato de todos os inputs no cliente (UX) e no servidor (segurança).
   - No backend, use sempre queries parametrizadas/ORM; nunca concatene strings do usuário em consultas ou comandos shell.
4. **Sessão e CSRF:**
   - Prefira cookies `HttpOnly`, `Secure` e `SameSite=Lax` (ou `Strict`/`None` conforme fluxo OAuth documentado) em vez de expor tokens sensíveis no `localStorage` vulneráveis a XSS.
   - Valide parâmetro `state` em fluxos OAuth e `Origin` em rotas mutáveis quando aplicável.

---

## 8. SEO & Web Performance

### 8.1 SEO Técnico e Semântica
- Um único `<h1>` por página refletindo o assunto principal; hierarquia sequencial `h1 → h2 → h3` sem pular níveis por estilo visual.
- `<title>` único e descritivo, `<meta name="description">`, `og:title`, `og:description`, `og:type`, `twitter:card` sincronizados e `<html lang="pt-BR">` correto.
- Links reais `<a href="...">` para navegação entre páginas/seções (nunca `<div onClick>`).

### 8.2 Core Web Vitals & Estratégia de Carregamento
- **LCP (`<= 2.5s`):** Imagem hero sem `loading="lazy"`, com `fetchPriority="high"` e dimensões ou `aspect-ratio` explícitos. Fontes Google com `display=swap` e `preconnect`.
- **CLS (`<= 0.1`):** Reserve espaço em mídia (`aspect-[16/9]`), skeletons de altura equivalente e containers de `<Canvas>` 3D antes de carregar.
- **INP (`<= 200ms`):** Divida trabalho pesado com `React.lazy`, evite trabalho síncrono longo em handlers de clique/scroll e isole animações na GPU (`transform`/`opacity`).
- **Code Splitting:** Carregue sob demanda rotas secundárias, visualizadores 3D (`SpatialShowcase`), modais complexos e editores:

```tsx
const SpatialShowcase = lazy(() =>
  import('@/src/components/three/SpatialShowcase').then((m) => ({ default: m.SpatialShowcase })),
);
```

---

## 9. Testing & Quality

### 9.1 Estratégia Pragmática de Testes
- **Unitários:** Funções puras de cálculo, formatadores de moeda/data, type guards, reducers de carrinho/formulário e validações de negócio.
- **Integração (Componentes):** Fluxos reais como um usuário faria — preencher formulário, disparar erro de validação, corrigir, submeter e verificar feedback (`role="status"` / `role="alert"`).
- **End-to-End (E2E):** Jornadas críticas (ex.: conversão principal, filtro + compra, login) testadas em desktop (`1440×900`) e mobile (`390×844`).
- **Verificação Obrigatória em Toda Entrega:** Executar `tsc --noEmit` (lint de tipos) e `npm run build` (`vite build`) e reportar exclusivamente resultados realmente executados — **nunca inventar resultados de testes**.

### 9.2 Resiliência e Debugging
- Envolva áreas críticas (especialmente WebGL/3D, widgets de dashboard e rotas) com `ErrorBoundary` para evitar que uma falha isolada derrube a tela inteira com tela branca.
- Em debugging de performance, inspecione: re-renders no React DevTools Profiler, *Layout Shifts* e *Long Tasks* (`> 50ms`) na aba Performance.

---

## 10. Production Engineering

- **Separação de Ambientes:** Configuração controlada via variáveis de ambiente (`development` vs `production`), sem condicionais frágeis espalhadas pelos componentes.
- **Servidor Full-Stack (`server.ts`):** Em projetos com backend Express, monte `vite.middlewares` apenas em desenvolvimento e sirva `dist/` estático em produção com `start: "node server.ts"` (ou compilado), respeitando a porta `3000`.
- **Monitoramento e Logs:** Registre erros não capturados (`ErrorBoundary.componentDidCatch` e `unhandledrejection`) com contexto técnico (rota, ação, versão) e **zero PII** (nunca logar senhas, tokens, e-mails completos ou CPFs).
- **Manutenibilidade:** Mantenha `.env.example` atualizado e documente decisões arquiteturais relevantes sem inflar o código com comentários óbvios.

---

## 11. Implementation Lab

### 11.1 Cliente HTTP Tipado com `AbortController`, Timeout e Validação (`src/lib/httpClient.ts`)

```typescript
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(message: string, status: number, code = 'API_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

interface RequestOptions<T> {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
  signal?: AbortSignal;
  timeoutMs?: number;
  validate: (raw: unknown) => raw is T;
}

export async function requestJson<T>(url: string, options: RequestOptions<T>): Promise<T> {
  const { method = 'GET', body, headers, signal, timeoutMs = 10_000, validate } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const forwardAbort = () => controller.abort();
  signal?.addEventListener('abort', forwardAbort, { once: true });

  try {
    const response = await fetch(url, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const raw: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const serverMsg =
        typeof raw === 'object' && raw !== null && 'message' in raw && typeof raw.message === 'string'
          ? raw.message
          : `Erro na requisição (${response.status})`;
      throw new ApiError(serverMsg, response.status);
    }

    if (!validate(raw)) {
      throw new ApiError('Formato de resposta inválido recebido do servidor.', 502, 'INVALID_PAYLOAD');
    }

    return raw;
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort', forwardAbort);
  }
}
```

### 11.2 Hook `useAsyncResource` com `AsyncState<T>` e Cancelamento Seguro

```typescript
import { useCallback, useEffect, useRef, useState } from 'react';
import type { AsyncState } from './types';

export function useAsyncResource<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  deps: readonly unknown[],
) {
  const [state, setState] = useState<AsyncState<T>>({ status: 'loading' });
  const abortRef = useRef<AbortController | null>(null);

  const load = useCallback(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setState({ status: 'loading' });

    fetcher(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setState({ status: 'success', data });
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : 'Falha inesperada ao carregar dados.';
        setState({ status: 'error', message, retryable: true });
      });
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    load();
    return () => {
      abortRef.current?.abort();
    };
  }, [load]);

  return { state, reload: load };
}
```

### 11.3 `ErrorBoundary` Reutilizável (`src/components/ui/ErrorBoundary.tsx`)

```tsx
import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI boundary error:', error.message, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="rounded-xl border border-neutral-300 bg-neutral-50 p-6 space-y-3">
          <p className="text-base font-semibold text-neutral-900">
            {this.props.fallbackTitle ?? 'Não foi possível exibir este módulo'}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="min-h-11 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Tentar novamente
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
```

---

## 12. Engineering Quality Control

### 12.1 Matriz de Avaliação Técnica (0–10)
Qualquer código de produção deve atingir **>= 8/10** em todas as dimensões:

| Dimensão | Padrão 9–10 | Falha Bloqueante (< 7) |
| :--- | :--- | :--- |
| **Arquitetura** | Fronteiras limpas, módulos coesos, zero acoplamento circular. | Lógica de API/negócio misturada em JSX gigante ou Context único global. |
| **TypeScript** | Tipagem estrita, uniões discriminadas, zero `any` em bordas. | Uso de `any`, casts inseguros ou estados booleanos contraditórios. |
| **Design System & CSS** | Tokens semânticos Tailwind v4, variantes tipadas, mobile-first limpo. | Cores hardcoded repetidas, estilos inline ou conflito de tema. |
| **Segurança** | Segredos só no servidor, validação na borda, sem XSS/href inseguro. | Chaves em `VITE_*`, HTML cru injetado, auth só no frontend. |
| **Performance & SEO** | Lazy loading estratégico, zero CLS, LCP rápido, HTML semântico. | Imagens gigantes sem proporção, bundle único monolítico, falta de `alt`. |
| **Confiabilidade** | `AbortController`, `ErrorBoundary`, cleanup de listeners/efeitos. | Promessas sem cancelamento, memória vazando, tela branca em erro. |

### 12.2 Checklist de Produção e Auditoria de Código
1. `tsc --noEmit` passa com zero erros e zero warnings suprimidos indevidamente?
2. `npm run build` (`vite build`) conclui sem erros e sem importar módulos server-side ou binários incorretos no bundle errado?
3. Nenhuma chave privada ou segredo aparece em `src/` ou em variáveis `VITE_*`?
4. Todos os links dinâmicos e entradas de formulário têm validação e tratamento seguro contra XSS/injeção?
5. Toda requisição assíncrona trata `loading`, `error` (com recuperação) e `abort` ao desmontar?
6. Módulos pesados (3D/WebGL, gráficos, rotas secundárias) usam carregamento sob demanda (`React.lazy` + `Suspense`) ou lazy loading de mídia sem gerar CLS?
7. Metadados (`<title>`, `description`, `og:*`), `lang` e estrutura semântica de headings estão coerentes?
8. Todos os listeners, timers, `Lenis`, `ScrollTrigger` e recursos WebGL são limpos ao desmontar componentes?
9. A interface foi validada contra código morto, `console.log` de debug e funcionalidades não solicitadas?

### 12.3 Protocolo de Auditoria Pré-Conclusão
Antes de entregar qualquer alteração de engenharia:
1. **Revisão de Diff:** Inspecione se há arquivos tocados fora do escopo, duplicação de lógica ou dependências não utilizadas.
2. **Simulação de Falha:** Verifique o que ocorre na interface se a rede cair (`500`/timeout), se uma imagem falhar ou se o dispositivo não tiver GPU acelerada.
3. **Validação Real:** Execute as checagens de tipagem (`tsc --noEmit`) e build (`vite build`) e reporte estritamente o que foi verificado.
