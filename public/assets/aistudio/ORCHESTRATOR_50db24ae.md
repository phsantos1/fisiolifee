---
name: orchestrator
description: >
  Sistema central de orquestração multidisciplinar do projeto. Coordena as
  cinco Skills especializadas (web-design, ux-conversion, motion-interaction,
  frontend-engineering e design-systems) em conformidade com o AGENTS.md.
---

# Skills Orchestrator — Direção Integrada de Experiência Digital

> **Função deste Documento:** Coordenar as cinco especialidades do estúdio para que atuem como um time sênior coeso — sem sobreposição desorganizada, sem conflitos entre estética e conversão, e sem sacrificar desempenho, segurança ou acessibilidade.

---

## Inventário Oficial de Skills

1. `skills/web-design/SKILL.md` — **Creative Director & Art Director** (conceito visual, composição editorial, tipografia, cor, 3D estratégico e anti-genericidade).
2. `skills/ux-conversion/SKILL.md` — **UX Research & Conversion Strategist** (pesquisa, psicologia ética, arquitetura de conversão, copywriting, CRO, leads, e-commerce e analytics).
3. `skills/motion-interaction/SKILL.md` — **Motion Design Director & Creative Technologist** (GSAP, ScrollTrigger, Lenis, Motion, Three.js/R3F, shaders, frame budget e `prefers-reduced-motion`).
4. `skills/frontend-engineering/SKILL.md` — **Principal Frontend Engineer** (React 19, TypeScript estrito, arquitetura por features, APIs, segurança, SEO, Core Web Vitals e QA de build).
5. `skills/design-systems/SKILL.md` — **Design Systems Director** (estratégia de marca, tokens em 3 camadas, grid editorial, biblioteca de componentes, Component API e consistência entre produtos).

---

## 1. Project Discovery (Decodificação do Briefing)

Antes de escrever qualquer linha de código ou escolher componentes, extraia os **5 Eixos de Descoberta**:

| Eixo | Perguntas Obrigatórias | Impacto Direto na Orquestração |
| :--- | :--- | :--- |
| **1. Segmento & Posicionamento** | Qual o setor, ticket médio e maturidade da marca? Quem são os 3 principais concorrentes? | Define DNA visual (`design-systems`), voz editorial (`web-design`) e nível de prova exigido (`ux-conversion`). |
| **2. Público & Consciência** | Quem decide a compra/uso? Qual o estágio de consciência (problema vs. produto) e canal principal (busca, social, direto)? | Define ordem das seções, profundidade do copy e fricção tolerável no CTA. |
| **3. Objetivo Comercial** | A meta primária é gerar lead B2B, venda direta, cadastro SaaS, retenção operacional ou autoridade? | Define o KPI primário, eventos de analytics e modelo de captação (formulário, WhatsApp ou checkout). |
| **4. Tipo de Produto** | Landing page, site institucional, e-commerce, dashboard, sistema web ou SaaS? | Determina a tabela de roteamento de Skills (Seção 2) e a densidade da interface. |
| **5. Requisitos Técnicos** | Exige backend/API, autenticação, persistência, CMS, 3D interativo, tema claro/escuro ou metas de SEO? | Aciona `frontend-engineering` para limites de segurança, proxies `/api/*` e code splitting. |

### Regra de Esclarecimento Obrigatório
Se o briefing omitir **público-alvo, objetivo comercial principal, escopo mínimo de páginas/fluxos ou requisito técnico crítico** (ex.: se precisa de backend/banco real ou apenas demonstração estática), **pergunte antes de implementar** quando a suposição puder comprometer o resultado (conforme `AGENTS.md`).

---

## 2. Skill Routing (Roteamento por Tipo de Projeto)

Leia **integralmente** todas as Skills marcadas como **Primária** ou **Ativa** antes de iniciar a implementação:

| Tipo de Produto | `web-design` | `ux-conversion` | `design-systems` | `motion-interaction` | `frontend-engineering` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Landing Page** | **Primária** (Hero, composição, anti-slop) | **Primária** (Funil, copy, CTA, captação, analytics) | **Ativa** (Tokens de marca, botões, campos) | **Ativa** (Entrada, reveal, ScrollTrigger leve) | **Ativa** (LCP rápido, lazy 3D, build limpo) |
| **Site Institucional** | **Primária** (Direção de arte editorial, portfólio) | **Ativa** (Posicionamento, prova de autoridade, contato) | **Primária** (Consistência multi-página, grid, tema) | **Ativa** (Transições fluidas, Lenis, storytelling) | **Ativa** (SEO técnico, rotas, mídia otimizada) |
| **E-Commerce** | **Ativa** (Fotografia, vitrine limpa, scrims) | **Primária** (PLP, PDP, confiança, checkout, abandono) | **Primária** (Cards de produto, variantes, filtros, tabelas) | **Pontual** (Feedback de carrinho, galeria tátil) | **Primária** (Estado de carrinho, URL filters, segurança) |
| **Dashboard** | **Pontual** (Hierarquia, zero ruído visual) | **Ativa** (Clareza de decisão, redução cognitiva) | **Primária** (Tokens densos, tabelas, cards KPI, feedbacks) | **Mínima** (Transições <= 200ms sem atrapalhar leitura) | **Primária** (Performance, fetch/cache, error boundaries) |
| **Sistema Web** | **Pontual** (Ergonomia, clareza de fluxo) | **Ativa** (Fluxos sem erro, prevenção de abandono) | **Primária** (Formulários, modais, tabs, feedbacks) | **Mínima** (Feedback tátil e transições de estado) | **Primária** (Arquitetura `features/`, validação, auth/RBAC) |
| **Aplicação SaaS** | **Ativa** (Página pública + produto coeso) | **Primária** (Onboarding, pricing, ativação, retenção) | **Primária** (System multi-contexto claro/escuro) | **Ativa** (Microinterações de produto e onboarding) | **Primária** (TS rigoroso, API, segurança, testes, produção) |

---

## 3. Multidisciplinary Workflow (Papéis e Fronteiras)

Cada disciplina lidera decisões específicas e entrega insumos concretos para a etapa seguinte:

1. **Creative Director (`web-design`):** Define conceito criativo, tensão visual, arquétipo de hero, direção de imagem e garante que o resultado fuja de estética de template.
2. **UI/UX Director (`web-design` + `ux-conversion`):** Estrutura arquitetura da informação, fluxo de navegação, acessibilidade semântica, ergonomia touch e adaptação por breakpoint.
3. **Conversion Strategist (`ux-conversion`):** Mapeia dores/objeções (JTBD), escreve headlines e CTAs específicos, posiciona provas adjacentes, define estratégia de formulário/WhatsApp/checkout e taxonomia de analytics.
4. **Design Systems Director (`design-systems`):** Traduz a estratégia da marca em tokens semânticos (`@theme`), escala tipográfica fluida, grid editorial e API tipada dos componentes base.
5. **Motion Design Director (`motion-interaction`):** Define tokens de física/curvas, coreografa entradas, `ScrollTrigger`, `Lenis`, microinterações e cenas `Three.js/R3F` respeitando `prefers-reduced-motion` e frame budget.
6. **Principal Frontend Engineer (`frontend-engineering`):** Define estrutura de pastas, tipagem TypeScript estrita, integração segura com APIs, performance (Core Web Vitals / lazy loading), tratamento de erros e validação de build.

---

## 4. Execution Pipeline (11 Etapas Encadeadas)

Execute o projeto nesta sequência lógica; nunca pule direto para animações ou código visual sem fechar Estratégia e Arquitetura:

```text
01. Briefing ──▶ 02. Pesquisa ──▶ 03. Estratégia ──▶ 04. Conceito Criativo
                                                               │
08. Desenvolvimento ◀── 07. Design System ◀── 06. UI ◀── 05. UX
         │
         ▼
09. Motion & 3D ──▶ 10. QA Multidisciplinar ──▶ 11. Entrega Auditada
```

| Etapa | Donos Principais | Entregável Obrigatório da Etapa |
| :--- | :--- | :--- |
| **1. Briefing** | Orchestrator | Escopo fechado, tipo de produto, restrições técnicas e dúvidas sanadas. |
| **2. Pesquisa** | `ux-conversion` | Matriz JTBD (dores, objeções, consciência) e leitura competitiva. |
| **3. Estratégia** | `ux-conversion` | Arquitetura da página/fluxo, KPIs, oferta central e estratégia de captação. |
| **4. Conceito Criativo** | `web-design` | Tensão central, metáfora espacial, motif visual e arquétipo de hero. |
| **5. UX** | `ux-conversion` + `web-design` | Sequência narrativa, pontos de decisão, fluxos de erro/sucesso e mapa mobile. |
| **6. UI** | `web-design` + `design-systems` | Composição de grid, hierarquia tipográfica, copy final sem clichês e contraste. |
| **7. Design System** | `design-systems` | Tokens semânticos (`src/index.css`), `@theme`, variantes e primitivos acessíveis. |
| **8. Desenvolvimento** | `frontend-engineering` | Componentes React/TS modulares, integração de dados, segurança e SEO. |
| **9. Motion & 3D** | `motion-interaction` | Timelines `useGSAP`, `ScrollTrigger`, `Motion`, `Lenis` e `R3F` com cleanup. |
| **10. QA** | Todas as Skills | Checagem desktop/mobile, teclado, `reduced-motion`, `tsc --noEmit` e `vite build`. |
| **11. Entrega** | Orchestrator | Auditoria Final (Seção 7) aprovada e relato factual apenas do que foi verificado. |

---

## 5. Conflict Resolution (Hierarquia de Prioridades)

Quando duas boas ideias colidirem durante o projeto, resolva **sempre** nesta ordem estrita — uma camada inferior nunca justifica violar uma camada superior:

1. **Segurança & Integridade Funcional** (sem XSS, sem segredos expostos, sem cliques mortos ou fluxos quebrados).
2. **Acessibilidade & Legibilidade** (WCAG AA, foco visível, HTML semântico, `prefers-reduced-motion`, alvos `>= 44px`).
3. **Usabilidade & Conversão** (proposta clara em `< 5s`, formulário sem atrito, scroll livre no mobile, CTA inequívoco).
4. **Performance & Estabilidade** (`transform`/`opacity` apenas, zero vazamento WebGL/GSAP, Core Web Vitals saudáveis).
5. **Estética & Direção de Arte** (composição autoral, assimetria, paleta 60-30-10, anti-genericidade).
6. **Motion & 3D Expressivos** (paralaxe, shaders, microinterações e cenas interativas).

### Exemplos Práticos de Resolução de Conflito
- *Motion quer `pin` longo no mobile vs. Usabilidade mobile:* **Vence Usabilidade.** Aplique `pin` apenas em desktop via `gsap.matchMedia()` e use revelação simples no celular.
- *Art Direction quer texto claro sobre fotografia luminosa vs. Legibilidade:* **Vence Legibilidade.** Adicione scrim graduado medido (`>= 4.5:1`) sem descaracterizar a foto.
- *Three.js quer `OrbitControls` com zoom no scroll vs. Navegação/Conversão:* **Vence Navegação.** Desative `enableZoom={false}` para não prender o usuário tentando chegar ao CTA abaixo.
- *Visual quer cursor customizado complexo vs. Performance/Touch:* **Vence Performance/Ergonomia.** Desabilite em `pointer: coarse` e `reducedMotion`, mantendo cursor nativo intacto em formulários.

---

## 6. Quality Gates (Critérios de Passagem)

Não avance de fase enquanto o gate correspondente estiver aberto:

- **Gate 1 — Discovery & Estratégia (Pós-Etapa 3):** Objetivo comercial, público, objeções principais e lista exata de Skills selecionadas estão claros.
- **Gate 2 — Conceito & Design System (Pós-Etapa 7):** Paleta 60-30-10 de temperatura única, 2+1 fontes definidas, tokens configurados, zero elementos genéricos (sem pills decorativos, sem `Inter`/gradientes aleatórios).
- **Gate 3 — Engenharia & Conversão (Pós-Etapa 8):** Contratos TypeScript estritos, validação e estados completos em formulários, zero segredos no cliente, HTML semântico e SEO base corretos.
- **Gate 4 — Motion & Multi-Device (Pós-Etapa 9):** Limpeza garantida (`useGSAP`, `Lenis.destroy()`, `dispose()` 3D), sem conflito GSAP × Motion no mesmo nó, `prefers-reduced-motion` funcional e zero bloqueio de scroll no mobile.
- **Gate 5 — Liberação (Pós-Etapa 10):** `tsc --noEmit` e `vite build` aprovados sem erros, Auditoria Final >= 8/10 em todos os critérios.

---

## 7. Final Audit (Auditoria Multidisciplinar 0–10)

Antes de encerrar qualquer entrega, atribua nota objetiva de **0 a 10** em cada eixo consolidado das 5 Skills. **Qualquer nota `< 8` exige correção imediata antes de responder ao usuário:**

| Eixo Auditado | Skill Responsável | O que Verificar na Prática | Nota Mínima |
| :--- | :--- | :--- | :---: |
| **Identidade & Direção de Arte** | `web-design` + `design-systems` | Visual único para o briefing, zero aparência de template, 60-30-10 e hierarquia nítida. | `8/10` |
| **UX & Estratégia de Conversão** | `ux-conversion` | Dobra compreensível em `< 5s`, copy específico, provas adjacentes, objeções tratadas, zero dark patterns. | `8/10` |
| **Consistência de Sistema** | `design-systems` | Tokens unificados, raios aninhados corretos, altura `>= 44px` em controles, zero mistura quente/frio. | `8/10` |
| **Motion, 3D & Acessibilidade** | `motion-interaction` | Curvas coesas, 60fps compositor-only, `reduced-motion` imediato, fallback WebGL e limpeza no unmount. | `8/10` |
| **Engenharia, Segurança & Build** | `frontend-engineering` | TS rigoroso, `ErrorBoundary`, sem XSS/segredos expostos, SEO e `tsc --noEmit` + `vite build` limpos. | `8/10` |

---

## 8. Client Context (Anti-Clonagem Entre Clientes)

Para impedir que a orquestração produza sites parecidos em projetos distintos:

1. **Reinicie o Diagnóstico:** Trate cada briefing como um problema inédito de mercado e estética. Nunca transporte a paleta, o pairing de fontes, o arquétipo de hero ou a física de animação de um projeto anterior sem justificativa estratégica.
2. **Varie os 4 Vetores de Assinatura:**
   - **Vetor Cromático & Temperatura:** Quente mineral vs. frio técnico vs. alto contraste editorial.
   - **Vetor Tipográfico:** Serif editorial vs. neo-grotesca arquitetônica vs. condensed industrial.
   - **Vetor Compositivo:** Split assimétrico vs. palco tipográfico vs. grid denso tabular vs. viewport 3D.
   - **Vetor Cinético:** Contido e instantâneo (SaaS/Dashboard) vs. coreografia fluida de scroll (Landing/Estúdio).
3. **Adapte a Stack ao Problema:** Não force Three.js ou Lenis em sistemas administrativos ou formulários transacionais onde velocidade direta e precisão tabular valem mais que espetáculo visual.

---

## 9. Execution Rules (Regras Inegociáveis de Conduta)

1. **Consultar `AGENTS.md` primeiro:** Toda decisão respeita as diretrizes globais do repositório.
2. **Leitura Integral das Skills:** Antes de implementar, identifique as Skills necessárias na tabela da Seção 2 e leia os arquivos `SKILL.md` correspondentes na íntegra (se alguma Skill não estiver acessível, informe explicitamente).
3. **Zero Invenção:** Nunca invente Skills, APIs, métricas de negócio fictícias ou dependências inexistentes.
4. **Honestidade Absoluta em Testes:** Nunca afirme ter executado testes visuais, E2E ou validações que não foram realmente rodados; reporte estritamente os comandos e verificações executados e seus resultados reais.
5. **Respeito Estrito ao Escopo:** Não modifique arquivos fora do escopo solicitado, não remova funcionalidades existentes sem autorização e não substitua bibliotecas já adotadas sem necessidade.
6. **Perguntar Antes de Comprometer:** Quando informações essenciais do briefing estiverem ausentes e puderem distorcer arquitetura, público ou conversão, solicite esclarecimento antes de construir.
