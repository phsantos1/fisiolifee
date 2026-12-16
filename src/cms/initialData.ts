import { CLINIC_CONFIG } from '@/src/config/clinic';
import type {
  CmsAppState,
  CmsModuleDefinition,
  CmsPublishableContent,
  PlanTier,
} from '@/src/cms/types';

export const PLAN_META: Record<
  PlanTier,
  {
    name: string;
    shortName: string;
    priceLabel: string;
    summary: string;
    highlights: string[];
  }
> = {
  profissional: {
    name: 'Plano Profissional',
    shortName: 'Profissional',
    priceLabel: 'R$ 997',
    summary: 'Para manter textos, fotos, serviços, avisos e contatos sempre atualizados.',
    highlights: [
      'Visão geral simples do site',
      'Editor visual de textos e banners com prévia ao lado',
      'Galeria para adicionar ou trocar fotos do computador',
      'Cadastro e edição de serviços da clínica',
      'Endereço, WhatsApp e redes sociais',
      'Prévia em computador ou celular e publicação local',
    ],
  },
  premium: {
    name: 'Plano Premium',
    shortName: 'Premium',
    priceLabel: 'R$ 1.497',
    summary: 'Para clínicas que querem também catálogo, vídeos, páginas extras, mensagens e histórico.',
    highlights: [
      'Tudo do Plano Profissional incluído',
      'Catálogo de produtos ilustrativos e categorias',
      'Biblioteca de vídeos reais e novos vídeos por link',
      'Criação de páginas dedicadas e textos para Google',
      'Caixa de mensagens recebidas pelo site',
      'Histórico de alterações, rascunhos salvos e indicadores',
    ],
  },
};

export const CMS_MODULES: readonly CmsModuleDefinition[] = [
  { id: 'overview', label: 'Visão geral', tier: 'profissional', group: 'gerenciamento' },
  { id: 'editor', label: 'Editar site', tier: 'profissional', group: 'gerenciamento' },
  { id: 'photos', label: 'Fotos e imagens', tier: 'profissional', group: 'gerenciamento' },
  { id: 'services', label: 'Serviços', tier: 'profissional', group: 'gerenciamento' },
  { id: 'contact', label: 'Contato', tier: 'profissional', group: 'gerenciamento' },
  { id: 'settings', label: 'Configurações gerais', tier: 'profissional', group: 'configuracoes' },
  { id: 'appearance', label: 'Aparência', tier: 'profissional', group: 'configuracoes' },
  { id: 'profile', label: 'Perfil e acesso', tier: 'profissional', group: 'configuracoes' },
  { id: 'products', label: 'Produtos', tier: 'premium', group: 'premium' },
  { id: 'categories', label: 'Categorias', tier: 'premium', group: 'premium' },
  { id: 'videos', label: 'Vídeos', tier: 'premium', group: 'premium' },
  { id: 'pages', label: 'Páginas', tier: 'premium', group: 'premium' },
  { id: 'leads', label: 'Mensagens', tier: 'premium', group: 'premium' },
  { id: 'history', label: 'Histórico', tier: 'premium', group: 'premium' },
  { id: 'reports', label: 'Indicadores', tier: 'premium', group: 'premium' },
];

export function createInitialPublishableContent(): CmsPublishableContent {
  return {
    texts: {
      heroEyebrow: 'Fisio Life · Pilates Clínico & Fisioterapia · Formiga, MG',
      heroHeadline: 'Movimento que transforma.',
      heroHighlight: 'Cuidado que acompanha você.',
      heroSubtitle:
        'Há nove anos cuidando de cada pessoa em sessões individuais de Pilates Clínico, Fisioterapia, RPG e acompanhamento para escoliose em Formiga.',
      heroPrimaryCta: 'Agendar avaliação',
      aboutTitle: 'Atendimento individual com calma, atenção e técnica.',
      aboutLead:
        'Na Fisio Life, cada sessão respeita o seu ritmo, a sua postura e os seus objetivos.',
      aboutBody:
        'No bairro Rosário em Formiga–MG, reunimos estúdio completo de Pilates e salas reservadas de Fisioterapia para você evoluir com segurança e conforto.',
      bookingTitle: 'Agende seu horário ou converse direto com a clínica.',
      bookingSubtitle:
        'Escolha o atendimento, informe seus dados e envie sua mensagem pronta pelo WhatsApp.',
      footerSummary:
        'Movimento que transforma. Cuidado que acompanha você em Formiga–MG.',
    },
    photos: [
      {
        id: 'photo-client-reformer',
        title: 'Cliente no Reformer',
        caption: 'Alongamento e força guiada em sessão individual',
        alt: 'Cliente realizando exercício no aparelho Reformer da Fisio Life',
        category: 'Clientes em prática',
        src: CLINIC_CONFIG.assets.clientReformer,
        visible: true,
      },
      {
        id: 'photo-client-chair',
        title: 'Prática na Step Chair',
        caption: 'Equilíbrio e vitalidade em atendimento acompanhado',
        alt: 'Aluna executando exercício na Step Chair da Fisio Life',
        category: 'Clientes em prática',
        src: CLINIC_CONFIG.assets.clientChair,
        visible: true,
      },
      {
        id: 'photo-cadillac',
        title: 'Aparelho Cadillac',
        caption: 'Estabilidade e mobilidade no estúdio de Pilates',
        alt: 'Exercício no aparelho Cadillac da Fisio Life',
        category: 'Aparelhos & Estúdio',
        src: CLINIC_CONFIG.assets.pilatesCadillac,
        visible: true,
      },
      {
        id: 'photo-reformer',
        title: 'Estúdio Reformer',
        caption: 'Postura e controle corporal durante a prática',
        alt: 'Prática no aparelho Reformer',
        category: 'Aparelhos & Estúdio',
        src: CLINIC_CONFIG.assets.pilatesReformer,
        visible: true,
      },
      {
        id: 'photo-wall',
        title: 'Parede Turquesa do Estúdio',
        caption: 'Movimento · Postura · Respira · Contrai',
        alt: 'Parede turquesa da clínica Fisio Life',
        category: 'Aparelhos & Estúdio',
        src: CLINIC_CONFIG.assets.clinicWall,
        visible: true,
      },
      {
        id: 'photo-team',
        title: 'Equipe Fisio Life',
        caption: 'Profissionais da clínica em Formiga–MG',
        alt: 'Equipe da clínica Fisio Life',
        category: 'Equipe',
        src: CLINIC_CONFIG.assets.teamPhoto,
        visible: true,
      },
    ],
    services: [
      {
        id: 'srv-pilates',
        name: 'Pilates Clínico',
        categoryId: 'cat-pilates',
        focusLabel: 'Força · Equilíbrio · Postura',
        summary:
          'Aulas individuais em aparelhos e solo adaptadas para ganhar força, flexibilidade e controle corporal.',
        approach:
          'Acompanhamento próximo da respiração e do alinhamento durante toda a sessão.',
        sessionInfo: 'Sessão individual (demonstração)',
        bookingTemplate:
          'Olá! Gostaria de saber os horários disponíveis para Pilates Clínico na Fisio Life.',
        image: CLINIC_CONFIG.assets.editorialPilatesDetail,
        active: true,
        featured: true,
      },
      {
        id: 'srv-fisioterapia',
        name: 'Fisioterapia',
        categoryId: 'cat-fisio',
        focusLabel: 'Reabilitação · Autonomia',
        summary:
          'Atendimento individual focado em recuperação funcional, cuidado articular e retorno seguro às atividades.',
        approach:
          'Avaliação detalhada e evolução respeitando os limites de cada paciente.',
        sessionInfo: 'Sessão individual 1:1 (demonstração)',
        bookingTemplate:
          'Olá! Gostaria de agendar uma avaliação de Fisioterapia na Fisio Life.',
        image: CLINIC_CONFIG.assets.editorialManualCare,
        active: true,
        featured: true,
      },
      {
        id: 'srv-rpg',
        name: 'RPG',
        categoryId: 'cat-postura',
        focusLabel: 'Alinhamento · Consciência corporal',
        summary:
          'Reeducação Postural Global para alongar cadeias musculares e melhorar a postura no dia a dia.',
        approach:
          'Ajustes progressivos combinando respiração e postura guiada.',
        sessionInfo: 'Avaliação + sessões (demonstração)',
        bookingTemplate:
          'Olá! Tenho interesse em agendar uma sessão de RPG na Fisio Life.',
        image: CLINIC_CONFIG.assets.editorialPostureBalance,
        active: true,
        featured: true,
      },
      {
        id: 'srv-escoliose',
        name: 'Tratamento para Escoliose',
        categoryId: 'cat-postura',
        focusLabel: 'Cuidado com a coluna',
        summary:
          'Acompanhamento fisioterapêutico voltado ao cuidado da coluna em casos de escoliose.',
        approach:
          'Movimentos e fortalecimento direcionados de maneira individual.',
        sessionInfo: 'Sob avaliação inicial (demonstração)',
        bookingTemplate:
          'Olá! Gostaria de agendar avaliação para Tratamento para Escoliose.',
        image: CLINIC_CONFIG.assets.editorialPostureBalance,
        active: true,
        featured: false,
      },
      {
        id: 'srv-miofascial',
        name: 'Liberação Miofascial',
        categoryId: 'cat-manual',
        focusLabel: 'Conteúdo ilustrativo a validar',
        summary:
          'Atendimento manual ilustrativo voltado ao alívio de tensões musculares — texto demonstrativo para validação da clínica.',
        approach:
          'Aplicação manual cuidadosa conforme necessidade identificada em avaliação.',
        sessionInfo: 'Conteúdo ilustrativo a validar',
        bookingTemplate:
          'Olá! Gostaria de saber mais sobre Liberação Miofascial na Fisio Life.',
        image: CLINIC_CONFIG.assets.editorialManualCare,
        active: true,
        featured: false,
        isIllustrative: true,
      },
    ],
    banners: [
      {
        id: 'ban-1',
        title: 'Sessões individuais em Formiga–MG',
        subtitle: 'Nove anos cuidando do seu movimento no bairro Rosário.',
        ctaLabel: 'Agendar horário',
        ctaTarget: '#agendamento',
        tone: 'turquoise',
        active: true,
        placement: 'Topo do site',
      },
      {
        id: 'ban-2',
        title: 'Avaliação de RPG e Escoliose',
        subtitle: 'Fale direto pelo WhatsApp para tirar dúvidas sobre horários.',
        ctaLabel: 'Conversar agora',
        ctaTarget: '#contato',
        tone: 'rose',
        active: true,
        placement: 'Entre seções',
      },
    ],
    contact: {
      clinicName: CLINIC_CONFIG.brandName,
      tagline: CLINIC_CONFIG.tagline,
      streetAddress: 'Rua Benjamin Constant, 287 A, Rosário',
      cityState: 'Formiga–MG',
      whatsappDisplay: '(37) 99994-1568',
      whatsappNumber: '5537999941568',
      hoursNote: 'Horários ilustrativos — confirmar disponibilidade diretamente pelo WhatsApp.',
      directGreeting:
        'Olá, equipe Fisio Life! Vim pelo site e gostaria de falar com vocês.',
      mapsUrl: CLINIC_CONFIG.address.mapsSearchUrl,
    },
    socials: [
      {
        id: 'soc-instagram',
        network: 'Instagram',
        handle: '@fisiolifeclinicaa_',
        url: 'https://www.instagram.com/fisiolifeclinicaa_/',
        active: true,
      },
      {
        id: 'soc-whatsapp',
        network: 'WhatsApp',
        handle: '(37) 99994-1568',
        url: 'https://wa.me/5537999941568',
        active: true,
      },
      {
        id: 'soc-youtube',
        network: 'YouTube',
        handle: 'Canal demonstrativo',
        url: 'https://www.youtube.com/',
        active: false,
      },
    ],
    categories: [
      {
        id: 'cat-pilates',
        name: 'Pilates & Movimento',
        description: 'Sessões individuais em aparelhos e solo para força, equilíbrio e respiração.',
        accent: 'turquoise',
      },
      {
        id: 'cat-fisio',
        name: 'Fisioterapia Clínica',
        description: 'Reabilitação funcional, cuidado articular e recuperação individual.',
        accent: 'deep',
      },
      {
        id: 'cat-postura',
        name: 'Postura & Coluna',
        description: 'RPG e cuidados específicos para escoliose.',
        accent: 'rose',
      },
      {
        id: 'cat-manual',
        name: 'Cuidado Manual & Acessórios (Demo)',
        description: 'Serviços complementares ilustrativos e itens de demonstração.',
        accent: 'turquoise',
      },
    ],
    products: [
      {
        id: 'prod-meia',
        name: 'Meia Antiderrapante Estúdio (Exemplo)',
        categoryId: 'cat-manual',
        priceCents: 4990,
        description:
          'Item fictício de demonstração comercial para mostrar catálogo de acessórios no Plano Premium.',
        availability: 'Disponível',
        image: CLINIC_CONFIG.assets.clientChair,
        active: true,
        isDemoExample: true,
      },
      {
        id: 'prod-faixa',
        name: 'Faixa Elástica de Exercícios (Exemplo)',
        categoryId: 'cat-pilates',
        priceCents: 6490,
        description:
          'Exemplo ilustrativo de produto de apoio para exercícios orientados.',
        availability: 'Disponível',
        image: CLINIC_CONFIG.assets.editorialPilatesDetail,
        active: true,
        isDemoExample: true,
      },
      {
        id: 'prod-rolo',
        name: 'Rolo de Liberação Muscular (Exemplo)',
        categoryId: 'cat-manual',
        priceCents: 12900,
        description:
          'Produto demonstrativo com preço fictício e controle de disponibilidade.',
        availability: 'Sob encomenda',
        image: CLINIC_CONFIG.assets.editorialManualCare,
        active: true,
        isDemoExample: true,
      },
    ],
    videos: [
      {
        id: 'vid-tour',
        title: 'Boas-vindas e tour pela clínica',
        categoryId: 'cat-pilates',
        url: CLINIC_CONFIG.videos.welcomeTour,
        description: 'Vídeo real mostrando recepção, estúdio de Pilates e sala de Fisioterapia.',
        autoplayOnScroll: true,
        active: true,
        sourceType: 'mp4',
      },
      {
        id: 'vid-pilates-eduarda',
        title: 'Relato real — Pilates Clínico',
        categoryId: 'cat-pilates',
        url: CLINIC_CONFIG.videos.testimonialCerebralPalsy,
        description: 'Depoimento real de cliente sobre evolução na mobilidade e equilíbrio.',
        autoplayOnScroll: true,
        active: true,
        sourceType: 'mp4',
      },
      {
        id: 'vid-fisio-joelho',
        title: 'Relato real — Recuperação de joelho',
        categoryId: 'cat-fisio',
        url: CLINIC_CONFIG.videos.testimonialKneeLigament,
        description: 'Depoimento real sobre reabilitação acompanhada na clínica.',
        autoplayOnScroll: true,
        active: true,
        sourceType: 'mp4',
      },
      {
        id: 'vid-pilates-rosangela',
        title: 'Relato real — Rotina no Pilates',
        categoryId: 'cat-postura',
        url: CLINIC_CONFIG.videos.testimonialHeelSpur,
        description: 'Aluna contando como o Pilates ajudou na disposição e conforto diário.',
        autoplayOnScroll: true,
        active: true,
        sourceType: 'mp4',
      },
    ],
    pages: [
      {
        id: 'page-home',
        title: 'Página Inicial',
        slug: '/',
        seoTitle: 'Fisio Life — Pilates e Fisioterapia em Formiga–MG',
        seoDescription:
          'Sessões individuais de Pilates Clínico, Fisioterapia, RPG e tratamento para escoliose.',
        status: 'Publicada',
        showBanner: true,
        showServices: true,
        showVideos: true,
        updatedAt: '15/12/2026',
      },
      {
        id: 'page-pilates',
        title: 'Pilates Clínico',
        slug: '/pilates-clinico',
        seoTitle: 'Pilates Clínico em Formiga–MG | Fisio Life',
        seoDescription:
          'Aulas individuais em aparelhos com atenção à postura e ao movimento.',
        status: 'Publicada',
        showBanner: true,
        showServices: true,
        showVideos: true,
        updatedAt: '14/12/2026',
      },
      {
        id: 'page-escoliose',
        title: 'RPG e Escoliose',
        slug: '/rpg-e-escoliose',
        seoTitle: 'RPG e Tratamento para Escoliose | Fisio Life',
        seoDescription:
          'Cuidado individualizado para coluna e alinhamento postural.',
        status: 'Rascunho',
        showBanner: false,
        showServices: true,
        showVideos: false,
        updatedAt: '12/12/2026',
      },
    ],
    appearance: {
      accentPreference: 'turquoise',
      heroOverlayOpacity: 'equilibrado',
      showWelcomeBadge: true,
      showClinicMapPreview: true,
    },
  };
}

export function createInitialCmsState(): CmsAppState {
  const initialContent = createInitialPublishableContent();
  return {
    plan: 'profissional',
    working: structuredClone(initialContent),
    published: structuredClone(initialContent),
    leads: [
      {
        id: 'lead-demo-1',
        name: 'Camila M. (Exemplo)',
        phone: '(37) 99900-1122',
        serviceName: 'Pilates Clínico',
        preferredDate: '2026-12-18',
        preferredTime: '09:30',
        message: 'Exemplo demonstrativo: gostaria de saber horários livres pela manhã.',
        status: 'Novo',
        internalNote: 'Contato fictício para demonstrar o painel Premium.',
        createdAt: 'Hoje · 08:42',
        isDemoExample: true,
      },
      {
        id: 'lead-demo-2',
        name: 'Roberto F. (Exemplo)',
        phone: '(37) 99811-3344',
        serviceName: 'RPG',
        preferredDate: '2026-12-19',
        preferredTime: '16:00',
        message: 'Exemplo demonstrativo: interesse em avaliação postural inicial.',
        status: 'Em atendimento',
        internalNote: 'Aguardando confirmação pelo WhatsApp.',
        createdAt: 'Ontem · 17:15',
        isDemoExample: true,
      },
      {
        id: 'lead-demo-3',
        name: 'Juliana S. (Exemplo)',
        phone: '(37) 99722-5566',
        serviceName: 'Tratamento para Escoliose',
        preferredDate: '2026-12-20',
        preferredTime: '14:00',
        message: 'Exemplo demonstrativo: dúvida sobre a primeira avaliação.',
        status: 'Respondido',
        internalNote: 'Respondido na demonstração.',
        createdAt: '13/12 · 14:05',
        isDemoExample: true,
      },
    ],
    history: [
      {
        id: 'hist-seed-1',
        timestamp: '15/12/2026 · 09:00',
        moduleLabel: 'Publicação',
        action: 'Versão inicial carregada',
        author: 'Demonstração local',
        details: 'Base inicial com textos, fotos, serviços e vídeos da Fisio Life.',
        snapshot: structuredClone(initialContent),
      },
    ],
    drafts: [
      {
        id: 'draft-seed-1',
        name: 'Campanha Pilates Início de Ano (Exemplo)',
        createdAt: '14/12/2026 · 18:20',
        note: 'Rascunho de exemplo salvo antes de publicar.',
        content: structuredClone(initialContent),
      },
    ],
    lastSavedAt: null,
    lastPublishedAt: '15/12/2026 · 09:00',
  };
}

export function formatBrlFromCents(cents: number): string {
  return (cents / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function formatNowTimestamp(): string {
  const now = new Date();
  const d = String(now.getDate()).padStart(2, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const y = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${d}/${m}/${y} · ${hh}:${mm}`;
}

export function readImageFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Selecione um arquivo de imagem (PNG, JPG ou WEBP).'));
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      reject(new Error('A imagem deve ter no máximo 6 MB.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Não foi possível ler o arquivo selecionado.'));
      }
    };
    reader.onerror = () => reject(new Error('Erro ao abrir a imagem.'));
    reader.readAsDataURL(file);
  });
}

export function detectVideoSourceType(url: string): 'mp4' | 'youtube' | 'vimeo' | 'link' {
  const lower = url.toLowerCase();
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube';
  if (lower.includes('vimeo.com')) return 'vimeo';
  if (lower.endsWith('.mp4') || lower.endsWith('.webm') || lower.includes('.mp4?')) return 'mp4';
  return 'link';
}

export function isValidUrlOrLocalAsset(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function getEmbedUrl(url: string): string | null {
  const trimmed = url.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      if (parsed.pathname.startsWith('/embed/')) return trimmed;
    }
    if (parsed.hostname.includes('vimeo.com')) {
      const parts = parsed.pathname.split('/').filter(Boolean);
      const id = parts[parts.length - 1];
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export function countPendingSections(
  working: CmsPublishableContent,
  published: CmsPublishableContent,
): { section: string; changed: boolean }[] {
  return [
    {
      section: 'Textos do site',
      changed: JSON.stringify(working.texts) !== JSON.stringify(published.texts),
    },
    {
      section: 'Fotos',
      changed: JSON.stringify(working.photos) !== JSON.stringify(published.photos),
    },
    {
      section: 'Serviços',
      changed: JSON.stringify(working.services) !== JSON.stringify(published.services),
    },
    {
      section: 'Banners',
      changed: JSON.stringify(working.banners) !== JSON.stringify(published.banners),
    },
    {
      section: 'Contato e endereço',
      changed: JSON.stringify(working.contact) !== JSON.stringify(published.contact),
    },
    {
      section: 'Redes sociais',
      changed: JSON.stringify(working.socials) !== JSON.stringify(published.socials),
    },
    {
      section: 'Aparência visual',
      changed: JSON.stringify(working.appearance) !== JSON.stringify(published.appearance),
    },
    {
      section: 'Produtos (Premium)',
      changed: JSON.stringify(working.products) !== JSON.stringify(published.products),
    },
    {
      section: 'Categorias (Premium)',
      changed: JSON.stringify(working.categories) !== JSON.stringify(published.categories),
    },
    {
      section: 'Vídeos (Premium)',
      changed: JSON.stringify(working.videos) !== JSON.stringify(published.videos),
    },
    {
      section: 'Páginas (Premium)',
      changed: JSON.stringify(working.pages) !== JSON.stringify(published.pages),
    },
  ];
}
