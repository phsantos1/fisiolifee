export type ConversionEventName =
  | 'cta_click'
  | 'whatsapp_handoff'
  | 'specialty_select'
  | 'demo_form_preview'
  | 'scroll_milestone';

export interface ConversionPayload {
  cta_id?: string;
  section?: string;
  specialty?: string;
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
    // Analytics nunca pode interromper a navegação do visitante
  }
}
