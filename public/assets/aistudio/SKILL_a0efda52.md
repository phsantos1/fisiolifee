---
name: ux-conversion
description: >
  Skill internacional de UX Research, Psicologia do Consumidor, Arquitetura de
  Conversão, Copywriting Persuasivo Ético, CRO, Geração de Leads, Conversão
  para E-Commerce, Analytics e Implementação em React/TypeScript. Integra-se
  diretamente ao AGENTS.md e à skills/web-design/SKILL.md.
---

# UX Research & Conversion Strategy Skill

> **Escopo e Integração Obrigatória:** Esta Skill atua em conjunto com o `AGENTS.md` (raiz do projeto) e com `skills/web-design/SKILL.md`. Nenhuma estratégia de conversão pode violar os padrões de estética, acessibilidade, performance, responsividade ou o compromisso anti-genericidade definidos nessas referências. Não utilize *dark patterns*, escassez fabricada ou promessas sem lastro.

---

## 0. Tese Operacional de Conversão

Conversão não é "colocar mais botões laranja" nem pressionar o usuário com urgência artificial. Conversão é o resultado matemático da redução de incerteza e esforço frente ao valor percebido:

$$\text{Probabilidade de Ação} \propto \frac{\text{Clareza da Proposta} \times \text{Valor Percebido} \times \text{Confiança}}{\text{Fricção Cognitiva} + \text{Esforço Operacional} + \text{Risco Percebido}}$$

Antes de propor layout ou copy, diagnostique qual variável da equação está travando o usuário naquele negócio específico.

---

## 1. UX Research (Pesquisa Baseada em Evidências)

### 1.1 Protocolo de Descoberta do Negócio e Público
Nunca crie personas baseadas em suposições demográficas genéricas (*"João, 32 anos, gosta de inovação"*). Colete ou estruture quatro blocos de evidência antes de desenhar a página:

1. **Modelo de Receita e Ticket:** Produto recorrente (SaaS), serviço consultivo de ticket alto (B2B/estúdio/clínica), venda transacional rápida (e-commerce) ou serviço local imediato? Cada ticket exige um nível diferente de prova antes do CTA.
2. **Nível de Consciência do Visitante (Eugene Schwartz):**
   - *Inconsciente do problema* → precisa de diagnóstico/contexto antes da oferta.
   - *Consciente do problema* → precisa validar que a dor é compreendida e tem solução viável.
   - *Consciente da solução* → precisa comparar abordagens e entender seu mecanismo diferencial.
   - *Consciente do produto/serviço* → precisa de prova, garantias, preço/escopo e eliminação de objeções.
   - *Pronto para agir* → precisa de acesso imediato ao próximo passo sem distrações.
3. **Canal de Origem (Intent Mapping):** Tráfego vindo de anúncio de busca tem intenção alta e tolera menos introdução institucional; tráfego social/orgânico exige contextualização rápida na primeira dobra.

### 1.2 Jobs To Be Done (JTBD) e Matriz de Decisão
Substitua personas fictícias por uma **Matriz de Trabalho, Dor, Objeção e Gatilho**:

| Dimensão | Pergunta Investigativa | Como Traduzir na Interface |
| :--- | :--- | :--- |
| **Job Funcional** | Que tarefa prática o cliente precisa resolver hoje? | Headline e subtítulo descrevem o resultado operacional exato. |
| **Job Emocional/Social** | Que risco pessoal ou reputacional ele teme ao escolher mal? | Sinais de credibilidade verificáveis (processo claro, clientes reais, certificações). |
| **Fricção Atual** | O que o impede de resolver isso no método atual? | Bloco de comparação direta ("Como operamos vs. abordagem tradicional"). |
| **Objeção Crítica** | Qual a principal razão para fechar a aba sem converter? | Bloco dedicado adjacente ao CTA respondendo exatamente à objeção. |
| **Gatilho de Troca** | Que evento disparou a busca agora? | Chamada contextual conectada à urgência real do cliente (sem alarme falso). |

### 1.3 Análise Competitiva em 5 Eixos
Ao analisar concorrentes diretos e indiretos, documente em tabela:
1. **Posicionamento na dobra:** Promessa clara ou clichê vago?
2. **Estrutura de prova:** Cases com números, avaliações verificadas ou afirmações vazias?
3. **Modelo de conversão:** Formulário longo, agendamento direto, WhatsApp ou compra instantânea?
4. **Lacunas de clareza:** O que os concorrentes deixam obscuro (prazos, pré-requisitos, faixa de investimento, metodologia) que podemos tornar transparente como vantagem competitiva?
5. **Padrão visual dominante:** Para se destacar sem parecer amador, diferencie a direção de arte mantendo os modelos mentais de navegação familiares.

---

## 2. Consumer Psychology (Psicologia do Comportamento Ética)

### 2.1 Modelo Comportamental de Fogg ($B = M \cdot A \cdot P$)
Uma ação (*Behavior*) só ocorre quando **Motivação**, **Capacidade (Facilidade)** e **Gatilho (Prompt)** convergem no mesmo instante:
- Se a motivação é moderada (usuário pesquisando), **aumente drasticamente a facilidade** (ex.: pedir apenas nome + contato em vez de 12 campos obrigatórios) e forneça um gatilho de baixo compromisso (*"Solicitar estimativa de escopo"* antes de *"Assinar contrato"*).
- Nunca dispare o gatilho (CTA) antes de construir o mínimo de motivação e confiança necessárias para o ticket da oferta.

### 2.2 Redução de Incerteza e Economia Cognitiva
- **Carga Cognitiva (Sistema 1 vs. Sistema 2):** O visitante escaneia com o Sistema 1 (rápido, visual) antes de ler com o Sistema 2 (analítico). Se a hierarquia visual estiver poluída, o cérebro interpreta risco ou amadorismo e abandona a página.
- **Lei de Hick:** Limite escolhas simultâneas em pontos de decisão. Em tabelas de planos ou serviços, destaque no máximo **3 opções** com recomendação clara de perfil (*"Ideal para..."*), nunca um menu com 9 variantes indistintas.
- **Aversão à Perda vs. Clareza de Ganho:** Explicar o custo real da inação (tempo perdido, retrabalho, perda de margem) ajuda na decisão, desde que baseado em lógica factual — nunca em ameaças exageradas.

### 2.3 Princípios de Persuasão Ética vs. Dark Patterns

| Princípio | Aplicação Ética (Recomendada) | Dark Pattern Proibido |
| :--- | :--- | :--- |
| **Prova Social** | Depoimento completo com nome, cargo/empresa e contexto real antes/depois. | Carrossel de avatares anônimos, "João S." genérico ou contadores inventados de visitantes ao vivo. |
| **Escassez / Urgência** | Limite real de capacidade (ex.: *"Agenda aberta para 3 novos projetos em março"* quando verdadeiro). | Cronômetro regressivo que reinicia ao atualizar a página (`F5`). |
| **Ancoragem de Valor** | Comparar o investimento frente ao escopo completo entregue e critérios objetivos de retorno. | Preço "de R$ 9.990 por R$ 497" permanente sem histórico real. |
| **Autoridade** | Metodologia explicada passo a passo, portfólio documentado, dados técnicos precisos. | Selos inventados ("Premiado 2026", "99.9% de satisfação") sem fonte verificável. |
| **Compromisso Progressivo** | Micro-compromissos naturais (ex.: escolher tipo de projeto antes de preencher contato). | *Confirmshaming* ("Não, prefiro continuar perdendo dinheiro") ou caixas pré-marcadas de newsletter/cobrança. |

---

## 3. Conversion Architecture (Arquitetura por Tipo de Página)

Adapte a ordem e o peso dos blocos conforme o modelo de negócio e o nível de consciência:

### 3.1 Landing Page de Oferta / Campanha
Objetivo: uma única meta de conversão, sem fugas de navegação desnecessárias.
1. **Dobra Principal (Hero):** Proposta de valor específica + público-alvo implícito/explícito + prova visual ou demonstração real + 1 CTA primário (e no máximo 1 âncora secundária de baixo atrito para ver detalhes).
2. **Diagnóstico do Problema / Tensão:** Espelhar a dor operacional real em linguagem do cliente.
3. **Mecanismo e Entrega:** Como funciona na prática em 3–4 etapas concretas (o que muda da entrada à entrega).
4. **Prova Adjacente:** Estudos de caso, números com unidade e prazo, ou demonstração interativa.
5. **Tratamento de Objeções (FAQ Estratégico):** 4 a 6 perguntas reais de compra (prazo, integração, investimento, suporte, garantias).
6. **Conversão Final:** Resumo da entrega + formulário enxuto ou agendamento direto + alternativa de contato rápido.

### 3.2 Site Institucional (Empresas, Estúdios, Consultorias)
Objetivo: construir autoridade de marca, qualificar demanda e direcionar para páginas de serviço ou contato.
1. **Posicionamento:** Quem é a empresa, o que resolve e para que tipo de organização.
2. **Capacidades Principais:** Lista editorial estruturada ou Bento assimétrico conectando cada capacidade a um resultado de negócio.
3. **Portfólio / Trabalhos Selecionados:** 2 a 4 projetos em profundidade (Contexto → Decisão → Resultado), nunca uma grade rasa com 15 miniaturas sem explicação.
4. **Processo e Cultura Técnica:** Transparência sobre como o time trabalha reduz percepção de risco em contratos B2B.
5. **Ponto de Conversão Contextual:** Formulário de briefing qualificado com expectativa clara de prazo de resposta.

### 3.3 Página de Serviços Especializados
Objetivo: converter visitantes que já buscam a solução específica.
1. **Promessa de Escopo:** Nome claro do serviço + resultado entregável + para quem se aplica (e para quem *não* se aplica, qualificando o lead).
2. **Entregáveis Tangíveis:** Lista objetiva do que o cliente recebe ao final.
3. **Metodologia / Cronograma:** Linha do tempo realista (Semana 1, Semana 2...).
4. **Prova Específica daquele Serviço:** Caso de sucesso do mesmo vertical/serviço.
5. **Critérios de Investimento & CTA:** Faixa ou modelo de contratação transparente + botão para diagnóstico.

### 3.4 Loja Virtual (E-Commerce)
Objetivo: descoberta rápida, confiança imediata e checkout sem atrito.
- **Home:** Coleção/lançamento âncora (1 hero), categorias de acesso rápido, curadoria principal (1 bloco), prova de compra/políticas claras (envio, troca, garantia).
- **Listagem (PLP):** Filtros funcionais imediatos (preço, variação, disponibilidade), ordenação útil, fotos consistentes e indicação clara de estoque/variações sem obrigar clique cego.
- **Produto (PDP) & Checkout:** Detalhados na Seção 7.

---

## 4. Conversion Copywriting (Texto que Converte Sem Clichês)

### 4.1 Fórmula Operacional de Headlines
Toda headline principal deve passar pelo **Teste da Especificidade**:

$$\text{Headline} = \text{[Resultado Concreto]} + \text{[Para Quem / Contexto]} + \text{[Diferencial ou Restrição Eliminada]}$$

- **Ruim (Genérico):** *"Transforme sua presença digital com soluções web inovadoras."*
- **Bom (Específico B2B):** *"Sites e sistemas web sob medida para indústrias que precisam gerar orçamentos técnicos qualificados."*
- **Bom (Produto/SaaS):** *"Controle o estoque de múltiplas filiais em tempo real sem planilhas paralelas."*

### 4.2 Proposta de Valor em 3 Camadas (Acima da Dobra)
1. **Pré-título (Kicker) de Contexto (opcional, texto limpo sem pill):** Segmento ou categoria exata (*"Engenharia Web & 3D para Lançamentos"*).
2. **Headline (H1):** A promessa central em 6–12 palavras.
3. **Subheadline (1–2 linhas):** Como funciona na prática + eliminação da maior objeção inicial (ex.: *"Implementação em 4 semanas com integração direta ao seu CRM e código-fonte documentado."*).

### 4.3 CTAs Baseados em Valor e Próximo Passo
- **Regra do Verbo + Objeto Real:** O usuário deve saber o que acontece imediatamente após o clique.
  - Evite: `"Enviar"`, `"Saiba Mais"`, `"Clique Aqui"`, `"Começar Agora"` (sem contexto).
  - Prefira: `"Solicitar Diagnóstico de Projeto"`, `"Receber Proposta em 24h"`, `"Calcular Frete e Prazo"`, `"Agendar Demonstração Técnica"`.
- **Microcopy Redutor de Fricção abaixo do CTA:** Uma linha curta de `12px` aliviando o medo do clique (*"Resposta em até 1 dia útil · Sem compromisso de contratação"*).

### 4.4 Prova Social Verificável e Quebra de Objeções
- **Estrutura de Depoimento de Alta Credibilidade:**
  `[Situação/Problema anterior] + [O que mudou após implementar] + [Resultado mensurável]` — atribuído a `Nome Completo, Cargo, Empresa`.
- **Métricas com Contexto:** Nunca escreva *"Aumentamos conversões"*; escreva *"Redução de 38% no abandono do formulário de orçamento nos primeiros 60 dias"*.
- **Matriz de Objeções Universais:**
  - *Preço:* Ancore em custo do problema, escopo entregue e modelo de pagamento.
  - *Tempo/Esforço:* Mostre o passo a passo enxuto e o que o cliente precisa fornecer.
  - *Confiança:* Mostre processo, contrato, garantia ou política de devolução explícita.
  - *Adequação:* Deixe claro para qual perfil a solução funciona melhor.

---

## 5. CRO — Conversion Rate Optimization

### 5.1 Diagnóstico de Funil Antes de Testar
Nunca proponha testes aleatórios ("vamos testar botão verde vs. azul"). Localize o maior gargalo na sequência:
- **Gargalo de Topo (Bounce Alto / Baixo Scroll < 25%):** Falha de alinhamento anúncio→hero, lentidão de carregamento, headline vaga ou visual confuso.
- **Gargalo de Meio (Scroll Bom, Baixo Clique em CTA):** Proposta interessante, mas falta prova, mecanismo obscuro ou objeção não respondida.
- **Gargalo de Fundo (Início de Formulário/Checkout sem Conclusão):** Fricção excessiva, campos invasivos, erro de validação ruim, custo surpresa ou falha mobile.

### 5.2 Framework Científico de Hipótese
Documente toda melhoria proposta nesta estrutura exata:

> **Porque observamos** `[dado quantitativo ou qualitativo, ex.: 64% dos usuários móveis abandonam na etapa 2 do formulário onde pedimos CNPJ obrigatório]`,  
> **acreditamos que** `[mudança específica, ex.: tornar o CNPJ opcional no primeiro contato e validar apenas nome + WhatsApp/e-mail]`  
> **para** `[segmento, ex.: visitantes mobile vindos de campanha de busca]`  
> **resultará em** `[impacto mensurável esperado, ex.: aumento na taxa de conclusão de lead_submit sem queda de qualificação comercial]`,  
> **medido por** `[métrica primária + métrica guardrail]`.

### 5.3 Priorização (ICE / PXL Adaptado)
Priorize hipóteses pelo equilíbrio entre **Impacto no Gargalo Principal**, **Confiança (baseada em evidência real)** e **Facilidade de Implementação**, dando peso dobrado para mudanças visíveis acima da dobra e remoção direta de atrito em fluxos de captura/checkout.

### 5.4 Desenho de Testes A/B e Rigor Estatístico
- **Métrica Primária + Guardrail:** Todo experimento precisa de métrica de sucesso (ex.: `taxa de leads qualificados`) e métrica de proteção (ex.: `taxa de comparecimento à reunião` ou `taxa de devolução` no e-commerce), impedindo que um aumento artificial de cliques piore a receita real.
- **Regras de Validade:**
  - Não encerre o teste antes de completar ciclos semanais inteiros (mínimo 1–2 semanas para cobrir variação dia útil vs. fim de semana).
  - Não faça *peeking* (parar o teste no primeiro pico de significância antes de atingir o tamanho de amostra calculado para o *Minimum Detectable Effect* — MDE).
  - Para sites com tráfego baixo (`< 1.000 conversões/mês`), priorize **pesquisa qualitativa, gravação de sessões, testes de usabilidade com 5 usuários e melhorias estruturais claras** em vez de micro-testes A/B inconclusivos.

---

## 6. Lead Generation (Captação, WhatsApp e Qualificação)

### 6.1 Formulário Estruturado vs. WhatsApp Direto
Escolha o canal conforme a complexidade do atendimento e o momento do visitante:

| Critério | Formulário Estruturado | WhatsApp Direto / Híbrido |
| :--- | :--- | :--- |
| **Melhor para** | Projetos B2B sob medida, orçamentos técnicos, agendamentos com triagem | Atendimento consultivo imediato, serviços locais, dúvidas rápidas de produto |
| **Risco principal** | Abandono por excesso de campos | Leads desqualificados sem contexto chegando ao time comercial |
| **Solução de arquitetura** | Máximo 3–4 campos essenciais visíveis de início (ou 2 micro-etapas leves) | **Pré-qualificação silenciosa ou em 1 clique** gerando mensagem inicial estruturada + registro de evento antes do redirecionamento |

### 6.2 Redução de Fricção em Formulários
1. **Regra do Mínimo Viável:** Só torne obrigatório um campo se o time comercial *realmente* não conseguir dar o próximo passo sem ele. (Telefone ou e-mail — raramente obrigue ambos se um basta para o primeiro contato).
2. **Ordem Psicológica:** Comece pelo mais fácil (tipo de necessidade ou nome) antes de pedir contato/orçamento.
3. **Validação Humana:** Valide apenas ao sair do campo (`onBlur`) ou após tentativa de envio, nunca disparando erro vermelho enquanto o usuário ainda está digitando a primeira letra do e-mail.
4. **Teclado Mobile Correto:** Use `type="email"`, `inputMode="tel"`, `autoComplete="name" | "email" | "tel"` para acelerar preenchimento em smartphones.

### 6.3 Qualificação Sem Interrogatório
Em vez de um formulário com 10 caixas de texto, use **seletores segmentados de 1 toque** para capturar intenção:
- *Objetivo principal* (ex.: `Novo Site` / `E-commerce` / `Sistema Web`)
- *Prazo desejado* (ex.: `Imediato` / `30–60 dias` / `Pesquisando`)
- *Faixa de investimento* (opcional ou em etapa 2 para filtrar curiosos sem assustar leads reais).

---

## 7. E-Commerce Conversion (PDP, Confiança e Checkout)

### 7.1 Anatomia de Página de Produto (PDP) de Alta Conversão
- **Galeria Limpa:** Múltiplos ângulos, detalhe de textura/escala em uso real e navegação por toque fluida no mobile.
- **Bloco de Compra Acima da Dobra:**
  1. Nome claro do produto + variação/modelo.
  2. Avaliação verificada (se houver) com contagem clicável até as reviews reais.
  3. Preço transparente + condições de parcelamento ou economia à vista.
  4. **Benefício central em 1–2 frases** (o que muda na vida/uso do comprador) seguido de especificações técnicas objetivas.
  5. Seletores de variação (tamanho, cor, voltagem) com **indicação visual imediata de disponibilidade** (sem frustrar o usuário após clicar em Comprar).
  6. Botão primário inequívoco (`Adicionar ao Carrinho` / `Comprar Agora`) com feedback instantâneo de estado adicionado.
  7. **Bloco de Confiança Adjacente ao Botão:** Simulador simples de frete/prazo, política objetiva de troca/devolução (ex.: *"Troca gratuita em até 30 dias"*) e garantia.

### 7.2 Carrinho e Checkout Sem Surpresas
- **Causa #1 de Abandono:** Custos extras inesperados (frete, taxas) revelados apenas na última etapa do checkout. Informe estimativa de frete e regras de frete grátis já na PDP e no mini-cart.
- **Checkout Focado:** Remova menus de rodapé e distrações promocionais dentro do checkout; mantenha apenas resumo do pedido editável, indicador claro de etapas (Máx. 3: *Identificação → Entrega → Pagamento*), autopreenchimento de endereço via CEP (`autoComplete="postal-code"`) e opção clara de **compra como convidado** (sem forçar criação de senha antes de pagar).
- **Erros de Pagamento Preservando Dados:** Se um cartão falhar, preserve todos os campos já preenchidos e informe a causa provável de forma acionável.

---

## 8. Analytics (KPIs, Taxonomia de Eventos e Leitura)

### 8.1 Hierarquia de Métricas
Defina antes do lançamento:
- **KPI Primário (North Star de Conversão):** Ex.: `Leads Qualificados / Sessões` ou `Receita por Visitante (RPV)`.
- **Micro-conversões (Diagnóstico):** `Scroll >= 50%`, `Interação em Preços/Especificações`, `Início de Formulário`, `Adição ao Carrinho`.
- **Métricas Guardrail (Qualidade):** `Taxa de Rejeição em Campanhas Pagas`, `Taxa de Erro no Envio`, `Tempo de Carregamento (LCP / INP / CLS)`, `Qualidade do Lead no CRM`.

### 8.2 Taxonomia Padronizada de Eventos
Use nomes consistentes em `snake_case`, sempre carregando contexto útil sem expor PII (nunca envie e-mail, telefone ou CPF em texto claro para ferramentas de analytics):

| Evento | Quando Disparar | Parâmetros Essenciais |
| :--- | :--- | :--- |
| `cta_click` | Clique em qualquer CTA primário ou secundário | `cta_id`, `cta_label`, `section`, `destination` |
| `scroll_milestone` | Usuário atinge 25%, 50%, 75%, 90% da página (1x por sessão) | `percent`, `page_path` |
| `form_start` | Primeiro foco/interação em um campo do formulário | `form_id`, `section` |
| `form_field_error` | Falha de validação ao sair do campo ou enviar | `form_id`, `field_name`, `error_type` |
| `lead_submit` | Envio validado e confirmado pelo servidor/endpoint | `form_id`, `intent_category`, `has_budget_tier` |
| `whatsapp_handoff` | Clique para abrir WhatsApp com contexto | `source_section`, `selected_topic` |
| `view_item` / `add_to_cart` | Visualização de PDP / inclusão no carrinho | `item_id`, `variant`, `price`, `currency` |
| `begin_checkout` / `purchase` | Início do checkout / confirmação de pedido | `value`, `items_count`, `shipping_tier` |

### 8.3 Regras de Interpretação
- **Nunca confunda correlação de canal com falha de UI:** Tráfego frio de display converte menos que busca de marca mesmo na melhor landing page. Segmente sempre por `utm_source / utm_medium` e `device_category (mobile vs desktop)`.
- **Taxa de Abandono por Campo (`form_field_error` / `last_field_interacted`):** Indica exatamente qual pergunta está expulsando o usuário.

---

## 9. Implementação Concreta em React & TypeScript

Transforme estratégia em componentes limpos, acessíveis e compatíveis com `AGENTS.md` e `skills/web-design/SKILL.md`.

### 9.1 Utilitário Seguro de Telemetria de Conversão
Centralize eventos em `src/lib/analytics.ts` para desacoplar os componentes React do provedor (GA4, PostHog, endpoint próprio):

```typescript
export type ConversionEventName =
  | 'cta_click'
  | 'scroll_milestone'
  | 'form_start'
  | 'form_field_error'
  | 'lead_submit'
  | 'whatsapp_handoff';

export interface ConversionPayload {
  cta_id?: string;
  section?: string;
  form_id?: string;
  field_name?: string;
  error_type?: string;
  intent_category?: string;
  percent?: number;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackConversionEvent(
  event: ConversionEventName,
  payload: ConversionPayload = {},
): void {
  if (typeof window === 'undefined') return;

  try {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({
      event,
      timestamp: Date.now(),
      ...payload,
    });
  } catch {
    // Falha de analytics nunca deve quebrar o fluxo de conversão do usuário
  }
}
```

### 9.2 Padrão de Formulário de Alta Conversão com Qualificação Enxuta
Critérios aplicados no padrão abaixo:
- Qualificação por intenção com botões reais (`aria-pressed`) de 1 toque.
- Apenas `nome` e `contato` obrigatórios; validação no `onBlur`/`onSubmit` (sem agressividade prematura).
- Estados completos (`idle`, `submitting`, `success`, `error`), foco acessível e opção contextual de continuar no WhatsApp sem perder os dados preenchidos.

```tsx
import { useId, useRef, useState, type FormEvent } from 'react';
import { trackConversionEvent } from '@/src/lib/analytics';

type IntentOption = 'site_institucional' | 'landing_conversao' | 'ecommerce' | 'sistema_web';

interface LeadFormState {
  intent: IntentOption;
  name: string;
  contact: string;
  notes: string;
}

interface FieldErrors {
  name?: string;
  contact?: string;
}

const INTENT_LABELS: Record<IntentOption, string> = {
  site_institucional: 'Site Institucional',
  landing_conversao: 'Landing Page',
  ecommerce: 'Loja Virtual',
  sistema_web: 'Aplicação Web',
};

export function QualifiedLeadForm({
  onSubmitLead,
  whatsappNumber,
}: {
  onSubmitLead: (data: LeadFormState) => Promise<void>;
  whatsappNumber?: string;
}) {
  const formId = useId();
  const startedRef = useRef(false);
  const [form, setForm] = useState<LeadFormState>({
    intent: 'landing_conversao',
    name: '',
    contact: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const markStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackConversionEvent('form_start', { form_id: 'qualified_lead', section: 'contact' });
    }
  };

  const validateField = (field: keyof FieldErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name' && trimmed.length < 2) {
      return 'Informe seu nome para podermos responder.';
    }
    if (field === 'contact') {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
      const digits = trimmed.replace(/\D/g, '');
      const isPhone = digits.length >= 10;
      if (!isEmail && !isPhone) {
        return 'Informe um e-mail válido ou telefone/WhatsApp com DDD.';
      }
    }
    return undefined;
  };

  const handleBlur = (field: keyof FieldErrors) => {
    const message = validateField(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: message }));
    if (message) {
      trackConversionEvent('form_field_error', {
        form_id: 'qualified_lead',
        field_name: field,
        error_type: 'validation',
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {
      name: validateField('name', form.name),
      contact: validateField('contact', form.contact),
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.contact) {
      trackConversionEvent('form_field_error', {
        form_id: 'qualified_lead',
        field_name: nextErrors.name ? 'name' : 'contact',
        error_type: 'submit_blocked',
      });
      return;
    }

    setStatus('submitting');
    try {
      await onSubmitLead(form);
      setStatus('success');
      trackConversionEvent('lead_submit', {
        form_id: 'qualified_lead',
        intent_category: form.intent,
      });
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-xl border border-neutral-300 bg-neutral-50 p-6 space-y-3"
      >
        <h3 className="text-lg font-semibold text-neutral-900">
          Solicitação recebida para {INTENT_LABELS[form.intent]}
        </h3>
        <p className="text-sm text-neutral-600">
          Retornaremos pelo contato informado em até 1 dia útil com as próximas etapas.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-sm font-medium underline underline-offset-4 text-neutral-900"
        >
          Enviar outra solicitação
        </button>
      </div>
    );
  }

  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Olá, sou ${form.name || 'um visitante'} e tenho interesse em ${INTENT_LABELS[form.intent]}. ${form.notes}`.trim(),
      )}`
    : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-neutral-900">
          Qual o foco do projeto?
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(Object.keys(INTENT_LABELS) as IntentOption[]).map((key) => {
            const active = form.intent === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  markStarted();
                  setForm((prev) => ({ ...prev, intent: key }));
                }}
                className={`min-h-11 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-500'
                }`}
              >
                {INTENT_LABELS[key]}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor={`${formId}-name`} className="block text-sm font-medium text-neutral-900">
            Nome completo
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            autoComplete="name"
            value={form.name}
            onFocus={markStarted}
            onBlur={() => handleBlur('name')}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-err` : undefined}
            className="min-h-11 w-full rounded-lg border border-neutral-300 bg-white px-3.5 text-sm text-neutral-900 focus-visible:outline-2 focus-visible:outline-neutral-900"
          />
          {errors.name && (
            <p id={`${formId}-name-err`} className="text-xs text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formId}-contact`} className="block text-sm font-medium text-neutral-900">
            E-mail ou WhatsApp
          </label>
          <input
            id={`${formId}-contact`}
            type="text"
            autoComplete="email"
            value={form.contact}
            onFocus={markStarted}
            onBlur={() => handleBlur('contact')}
            onChange={(e) => setForm((prev) => ({ ...prev, contact: e.target.value }))}
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? `${formId}-contact-err` : undefined}
            className="min-h-11 w-full rounded-lg border border-neutral-300 bg-white px-3.5 text-sm text-neutral-900 focus-visible:outline-2 focus-visible:outline-neutral-900"
          />
          {errors.contact && (
            <p id={`${formId}-contact-err`} className="text-xs text-red-700">
              {errors.contact}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${formId}-notes`} className="block text-sm font-medium text-neutral-900">
          Contexto breve (opcional)
        </label>
        <textarea
          id={`${formId}-notes`}
          rows={3}
          value={form.notes}
          onFocus={markStarted}
          onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
          className="w-full rounded-lg border border-neutral-300 bg-white p-3.5 text-sm text-neutral-900 focus-visible:outline-2 focus-visible:outline-neutral-900"
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="text-sm text-red-700">
          Não foi possível enviar agora. Tente novamente ou utilize o atendimento direto.
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="min-h-11 rounded-lg bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
        >
          {status === 'submitting' ? 'Enviando solicitação...' : 'Solicitar Diagnóstico de Projeto'}
        </button>

        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent('whatsapp_handoff', {
                section: 'contact',
                intent_category: form.intent,
              })
            }
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
          >
            Continuar pelo WhatsApp
          </a>
        )}
      </div>

      <p className="text-xs text-neutral-500">
        Resposta em até 1 dia útil · Seus dados não são compartilhados com terceiros.
      </p>
    </form>
  );
}
```

### 9.3 Governança de Popups e Elementos Fixos
- **Proibido Popup de Chegada:** Nunca exiba modal de captura nos primeiros segundos após abrir a página; isso destrói leitura e penaliza experiência móvel.
- **Teto Mobile `<= 15%`:** Botões flutuantes de WhatsApp ou barras fixas inferiores somados ao header não podem ocupar mais que `15%` da altura da tela em smartphones nem cobrir conteúdo clicável ou campos de formulário.

---

## 10. Quality Control (Matriz, Checklist e Autoavaliação)

### 10.1 Matriz Objetiva de Avaliação de Conversão (0–10)
Nenhuma entrega com foco comercial deve ficar abaixo de **8/10** em nenhum eixo:

| Eixo | Padrão 9–10 | Falha Grave (< 7) |
| :--- | :--- | :--- |
| **Clareza na Dobra** | Visitante entende oferta, público e próximo passo em `< 5s`. | Headline abstrata ou sem CTA claro visível. |
| **Adequação ao Segmento** | Tom, nível de prova e canal de captura coerentes com o ticket. | Ticket alto sem prova ou venda rápida enterrada em formulário longo. |
| **Fricção de Captura** | Campos mínimos necessários, validação clara, teclado mobile certo. | Campos supérfluos obrigatórios ou erros sem explicação. |
| **Prova & Confiança** | Evidência específica adjacente às promessas; políticas transparentes. | Afirmações sem lastro, depoimentos anônimos ou dark patterns. |
| **Mensuração** | Eventos chave instrumentados sem bloquear fluxo nem vazar PII. | Botões e formulários sem rastreamento de funil. |
| **Ética & Acessibilidade** | Zero coerção visual, foco por teclado, contraste AA, sem popups intrusivos. | Escassez falsa, opt-out confuso ou barreira mobile. |

### 10.2 Checklist Operacional Pré-Entrega
1. A headline responde *o que é*, *para quem é* e *qual o resultado* sem clichês?
2. Existe um **único CTA primário dominante** por bloco de decisão com rótulo específico?
3. Toda afirmação de impacto tem prova verificável ou explicação de mecanismo adjacente (`<= 1` seção de distância)?
4. As principais objeções do comprador (preço/escopo, prazo, confiança, adequação) são respondidas antes ou junto ao formulário/checkout?
5. Em telas `390px` (smartphone), os botões têm altura `>= 44px`, os inputs usam `inputMode`/`autoComplete` corretos e nenhum elemento fixo bloqueia o texto?
6. Formulários e e-commerce possuem estados tratados para `idle`, `error` inline, `loading` e `success` acionável?
7. O projeto está 100% livre de contadores falsos, urgência manipulada ou confirmações coercitivas?
8. Os eventos essenciais de conversão e funil estão previstos ou instrumentados sem comprometer a privacidade?

### 10.3 Protocolo de Autoavaliação Obrigatória
Antes de concluir o trabalho, simule **dois perfis de visita** no resultado implementado:
- **Visitante Apressado no Celular:** Consegue entender a oferta em 5 segundos, rolar sem travamentos e acionar o CTA com o polegar sem erros de toque?
- **Comprador Cético no Desktop:** Encontra evidências concretas, respostas para suas objeções e clareza sobre o que acontece após enviar os dados?

Se a resposta para qualquer um dos dois for **"não"**, **refatore o copy, a hierarquia ou o fluxo antes de entregar** — nunca terceirize falhas estruturais de UX como "ajuste futuro".
