/**
 * Configuração centralizada da clínica Fisio Life.
 * Permite que a proprietária revise e atualize contatos, endereço, horários
 * e links oficiais antes de qualquer publicação definitiva.
 */

export interface ClinicConfig {
  brandName: string;
  tagline: string;
  experienceYearsLabel: string;
  cityState: string;
  address: {
    street: string;
    neighborhood: string;
    city: string;
    state: string;
    full: string;
    mapsSearchUrl: string;
    mapsEmbedUrl: string;
  };
  contact: {
    whatsappE164: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    defaultWhatsAppMessage: string;
    directTalkMessage: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  prototypeNotice: {
    isDemoPrototype: boolean;
    hoursStatus: string;
    reviewNote: string;
  };
  assets: {
    logo: string;
    teamPhoto: string;
    pilatesReformer: string;
    pilatesCadillac: string;
    clinicWall: string;
    clientReformer: string;
    clientChair: string;
    heroBackdrop: string;
    heroAtmosphere: string;
    finalCtaBackdrop: string;
    editorialButterfly: string;
    editorialPilatesDetail: string;
    editorialPostureBalance: string;
    editorialManualCare: string;
  };
  videos: {
    welcomeTour: string;
    testimonialCerebralPalsy: string;
    testimonialKneeLigament: string;
    testimonialHeelSpur: string;
  };
}

export const CLINIC_CONFIG: ClinicConfig = {
  brandName: 'Fisio Life',
  tagline: 'Pilates • Fisioterapia',
  experienceYearsLabel: '9 anos de experiência',
  cityState: 'Formiga–MG',
  address: {
    street: 'Rua Benjamin Constant, 287 A',
    neighborhood: 'Rosário',
    city: 'Formiga',
    state: 'MG',
    full: 'Rua Benjamin Constant, 287 A, Rosário, Formiga–MG',
    mapsSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Rua+Benjamin+Constant+287+A+Rosario+Formiga+MG',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Rua+Benjamin+Constant,+287+A,+Rosario,+Formiga+-+MG&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  contact: {
    whatsappE164: '5537999941568',
    whatsappDisplay: '(37) 99994-1568',
    whatsappUrl: 'https://wa.me/5537999941568',
    defaultWhatsAppMessage:
      '*Contato pelo Site — Fisio Life*\n\nOlá! Conheci a Fisio Life pelo site e gostaria de saber mais sobre os atendimentos.',
    directTalkMessage:
      '*Atendimento Direto — Fisio Life*\n\nOlá! Conheci a Fisio Life pelo site e gostaria de conversar diretamente com a clínica para tirar algumas dúvidas.',
    instagramHandle: '@fisiolifeclinicaa_',
    instagramUrl: 'https://www.instagram.com/fisiolifeclinicaa_/',
  },
  prototypeNotice: {
    isDemoPrototype: true,
    hoursStatus: 'Horários de atendimento confirmados diretamente pelo WhatsApp da clínica.',
    reviewNote:
      'Protótipo demonstrativo — dados de contato, horários e textos podem ser revisados pela proprietária antes da publicação oficial.',
  },
  assets: {
    logo: '/assets/aistudio/image_1777d08a.png',
    teamPhoto: '/assets/aistudio/image_e3a25e68.png',
    pilatesReformer: '/assets/aistudio/image_53275d6f.png',
    pilatesCadillac: '/assets/aistudio/image_748c995f.png',
    clinicWall: '/assets/aistudio/image_52edc8be.png',
    clientReformer: '/assets/aistudio/image_4a4d549e.png',
    clientChair: '/assets/aistudio/image_0b63b981.png',
    heroBackdrop: '/src/assets/images/hero_background_editorial_1797319153216.jpg',
    heroAtmosphere: '/src/assets/images/hero_studio_atmosphere_1797319586884.jpg',
    finalCtaBackdrop: '/src/assets/images/cta_final_background_1797319155486.jpg',
    editorialButterfly: '/src/assets/images/editorial_butterfly_stilllife_1797319225077.jpg',
    editorialPilatesDetail: '/src/assets/images/specialty_pilates_detail_1797319225282.jpg',
    editorialPostureBalance: '/src/assets/images/specialty_posture_balance_1797319224474.jpg',
    editorialManualCare: '/src/assets/images/specialty_manual_care_1797319225690.jpg',
  },
  videos: {
    welcomeTour: '/assets/aistudio/clinica_b11cc685.mp4',
    testimonialCerebralPalsy: '/assets/aistudio/relato_cliente__paralisia_cerebral_2f2e41fb.mp4',
    testimonialKneeLigament: '/assets/aistudio/relato_cliente_rompeu_ligamento_joelho_54fa0e82.mp4',
    testimonialHeelSpur: '/assets/aistudio/relato_cliente_espor_o_85219383.mp4',
  },
};

export function buildWhatsAppLink(customMessage?: string): string {
  const message = customMessage?.trim() || CLINIC_CONFIG.contact.defaultWhatsAppMessage;
  return `https://wa.me/${CLINIC_CONFIG.contact.whatsappE164}?text=${encodeURIComponent(message)}`;
}
