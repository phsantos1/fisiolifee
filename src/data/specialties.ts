import { CLINIC_CONFIG } from '@/src/config/clinic';

export type SpecialtyId =
  | 'pilates-clinico'
  | 'fisioterapia'
  | 'laserterapia'
  | 'liberacao-miofascial'
  | 'drenagem'
  | 'depilacao-a-laser'
  | 'rpg'
  | 'escoliose';

export interface SpecialtyItem {
  id: SpecialtyId;
  index: string;
  name: string;
  summary: string;
  approach: string;
  focusLabel: string;
  quickQuestionMessage: string;
  bookingTemplate: string;
  image: string;
  imageAlt: string;
}

export const SPECIALTIES: readonly SpecialtyItem[] = [
  {
    id: 'pilates-clinico',
    index: '01',
    name: 'Pilates Clínico',
    summary:
      'Prática orientada em equipamentos e no solo, adaptada às necessidades de cada pessoa para desenvolver força, flexibilidade e controle corporal.',
    approach:
      'Conduzido com atenção individualizada e acompanhamento próximo dos movimentos, respiração e alinhamento.',
    focusLabel: 'Força · Controle · Flexibilidade',
    quickQuestionMessage:
      '*Dúvida — Pilates Clínico (Fisio Life)*\n\nOlá, equipe da Fisio Life! Gostaria de saber mais sobre horários e sessões de Pilates Clínico.',
    bookingTemplate:
      'Gostaria de agendar uma sessão de Pilates Clínico para conhecer os aparelhos e trabalhar força, equilíbrio e controle corporal.',
    image: CLINIC_CONFIG.assets.editorialPilatesDetail,
    imageAlt: 'Detalhe ilustrativo de alças e molas de aparelho de Pilates sob luz natural',
  },
  {
    id: 'fisioterapia',
    index: '02',
    name: 'Fisioterapia',
    summary:
      'Atendimento fisioterapêutico em sessões individuais, focado em reabilitação funcional, cuidado articular e preservação da autonomia no dia a dia.',
    approach:
      'Avaliação cuidadosa e acompanhamento contínuo respeitando os limites e a evolução de cada paciente.',
    focusLabel: 'Sessões individuais · Autonomia',
    quickQuestionMessage:
      '*Dúvida — Fisioterapia (Fisio Life)*\n\nOlá, equipe da Fisio Life! Gostaria de conversar sobre atendimento individual de Fisioterapia.',
    bookingTemplate:
      'Gostaria de agendar uma avaliação e atendimento individual de Fisioterapia com a equipe da clínica.',
    image: CLINIC_CONFIG.assets.editorialManualCare,
    imageAlt: 'Composição ilustrativa de tecidos naturais e elementos serenos de cuidado fisioterapêutico',
  },
  {
    id: 'laserterapia',
    index: '03',
    name: 'Laserterapia',
    summary:
      'Recurso terapêutico não invasivo com aplicação direcionada para auxiliar no conforto, cuidado tecidual e suporte à recuperação.',
    approach:
      'Aplicada de forma individualizada conforme a necessidade identificada em avaliação na clínica.',
    focusLabel: 'Cuidado direcionado · Recuperação',
    quickQuestionMessage:
      '*Dúvida — Laserterapia (Fisio Life)*\n\nOlá, equipe da Fisio Life! Gostaria de obter informações sobre as sessões de Laserterapia.',
    bookingTemplate:
      'Tenho interesse em agendar uma sessão de Laserterapia e entender a indicação ideal para o meu atendimento.',
    image: CLINIC_CONFIG.assets.editorialButterfly,
    imageAlt: 'Composição luminosa ilustrativa simbolizando precisão suave e cuidado com luz',
  },
  {
    id: 'liberacao-miofascial',
    index: '04',
    name: 'Liberação Miofascial',
    summary:
      'Recurso terapêutico manual voltado ao alívio de tensões musculares e à melhora do conforto e da mobilidade corporal.',
    approach:
      'Aplicação cuidadosa integrada às necessidades identificadas em atendimento individual.',
    focusLabel: 'Alívio de tensões · Mobilidade',
    quickQuestionMessage:
      '*Dúvida — Liberação Miofascial (Fisio Life)*\n\nOlá, equipe da Fisio Life! Gostaria de saber mais sobre disponibilidade para Liberação Miofascial.',
    bookingTemplate:
      'Gostaria de agendar uma sessão de Liberação Miofascial para alívio de tensões musculares e mais leveza nos movimentos.',
    image: CLINIC_CONFIG.assets.editorialManualCare,
    imageAlt: 'Elementos naturais e texturas suaves evocando relaxamento e alívio de tensões',
  },
  {
    id: 'drenagem',
    index: '05',
    name: 'Drenagem',
    summary:
      'Atendimento manual com ritmo suave e contínuo voltado ao conforto corporal, sensação de leveza e bem-estar.',
    approach:
      'Realizada em ambiente calmo e reservado, respeitando as particularidades de cada pessoa.',
    focusLabel: 'Leveza · Conforto corporal',
    quickQuestionMessage:
      '*Dúvida — Drenagem (Fisio Life)*\n\nOlá, equipe da Fisio Life! Gostaria de saber mais detalhes e horários disponíveis para Drenagem.',
    bookingTemplate:
      'Gostaria de agendar uma sessão de Drenagem e consultar os horários disponíveis na clínica.',
    image: CLINIC_CONFIG.assets.editorialManualCare,
    imageAlt: 'Composição serena em linho e pedra natural evocando cuidado manual e leveza',
  },
  {
    id: 'depilacao-a-laser',
    index: '06',
    name: 'Depilação a Laser',
    summary:
      'Procedimento realizado com acompanhamento próximo e orientações claras antes e depois de cada atendimento na clínica.',
    approach:
      'Agendamento organizado conforme disponibilidade da agenda específica na Fisio Life.',
    focusLabel: 'Cuidado estético · Orientação clara',
    quickQuestionMessage:
      '*Dúvida — Depilação a Laser (Fisio Life)*\n\nOlá, equipe da Fisio Life! Gostaria de consultar datas e informações sobre Depilação a Laser.',
    bookingTemplate:
      'Tenho interesse em agendar Depilação a Laser e gostaria de confirmar as datas disponíveis e orientações prévias.',
    image: CLINIC_CONFIG.assets.editorialButterfly,
    imageAlt: 'Composição translúcida luminosa representando delicadeza e cuidado com a pele',
  },
  {
    id: 'rpg',
    index: '07',
    name: 'RPG',
    summary:
      'Reeducação Postural Global voltada para consciência corporal, alongamento de cadeias musculares e organização da postura.',
    approach:
      'Trabalho progressivo e individualizado que integra respiração e ajuste postural em cada sessão.',
    focusLabel: 'Consciência corporal · Postura',
    quickQuestionMessage:
      '*Dúvida — RPG (Fisio Life)*\n\nOlá, equipe da Fisio Life! Gostaria de saber mais detalhes sobre as sessões de RPG.',
    bookingTemplate:
      'Tenho interesse em agendar uma sessão de RPG (Reeducação Postural Global) para cuidado e alinhamento postural.',
    image: CLINIC_CONFIG.assets.editorialPostureBalance,
    imageAlt: 'Esculturas ilustrativas em equilíbrio vertical simbolizando postura e alinhamento',
  },
  {
    id: 'escoliose',
    index: '08',
    name: 'Tratamento para Escoliose',
    summary:
      'Acompanhamento fisioterapêutico direcionado aos cuidados com a coluna em casos de escoliose, respeitando cada fase e necessidade.',
    approach:
      'Estratégias de movimento, organização postural e fortalecimento orientadas de maneira individual.',
    focusLabel: 'Cuidado específico · Coluna',
    quickQuestionMessage:
      '*Dúvida — Tratamento para Escoliose (Fisio Life)*\n\nOlá, equipe da Fisio Life! Gostaria de obter informações sobre o acompanhamento para escoliose.',
    bookingTemplate:
      'Gostaria de agendar uma avaliação inicial para Tratamento para Escoliose na Fisio Life.',
    image: CLINIC_CONFIG.assets.editorialPostureBalance,
    imageAlt: 'Arcos em equilíbrio alinhados simbolizando cuidado e sustentação postural',
  },
];

export interface BookingMessageParams {
  serviceId: SpecialtyId;
  name: string;
  phone: string;
  date: string;
  time: string;
  notes: string;
}

export function formatBrazilianDate(isoDate: string): string {
  if (!isoDate || !isoDate.includes('-')) return 'A combinar';
  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

export function buildServiceBookingMessage(params: BookingMessageParams): string {
  const specialty =
    SPECIALTIES.find((item) => item.id === params.serviceId) ?? SPECIALTIES[0];

  const cleanName = params.name.trim() || '[Nome a preencher]';
  const cleanPhone = params.phone.trim() || '[Número a preencher]';
  const formattedDate = params.date ? formatBrazilianDate(params.date) : '[Data a escolher]';
  const cleanTime = params.time.trim() || '[Horário a escolher]';
  const cleanNotes = params.notes.trim() || 'Nenhuma observação adicional.';

  return [
    `*Solicitação de Agendamento — Fisio Life*`,
    ``,
    `*Serviço:* ${specialty.name}`,
    `*Mensagem:* ${specialty.bookingTemplate}`,
    ``,
    `*Nome:* ${cleanName}`,
    `*WhatsApp:* ${cleanPhone}`,
    `*Data preferida:* ${formattedDate}`,
    `*Horário preferido:* ${cleanTime}`,
    `*Observações:* ${cleanNotes}`,
  ].join('\n');
}
