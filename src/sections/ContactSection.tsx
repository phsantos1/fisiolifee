import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsAppLink } from '@/src/config/clinic';
import {
  SPECIALTIES,
  buildServiceBookingMessage,
  type SpecialtyId,
} from '@/src/data/specialties';
import { gsap, useGSAP } from '@/src/lib/gsap';
import { trackConversionEvent } from '@/src/lib/analytics';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { cn } from '@/src/lib/cn';
import { buttonClasses } from '@/src/components/ui/Button';

interface ContactSectionProps {
  selectedServiceId: SpecialtyId;
  onChangeServiceId: (id: SpecialtyId) => void;
  bookingTitle?: string;
  bookingSubtitle?: string;
  whatsappDisplay?: string;
  whatsappNumber?: string;
  directGreeting?: string;
  addressFull?: string;
  hoursNote?: string;
  instagramHandle?: string;
  instagramUrl?: string;
  mapsSearchUrl?: string;
  onLeadCaptured?: (lead: {
    name: string;
    phone: string;
    serviceName: string;
    preferredDate: string;
    preferredTime: string;
    message: string;
  }) => void;
}

interface BookingFormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  notes: string;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  date?: string;
  time?: string;
}

const SUGGESTED_TIMES = ['08:00', '09:30', '14:00', '16:00', '18:00'] as const;

function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ContactSection({
  selectedServiceId,
  onChangeServiceId,
  bookingTitle = 'Agende com dados personalizados ou fale direto com a clínica.',
  bookingSubtitle = 'Monte sua solicitação organizada por serviço, data e horário para enviar no WhatsApp, ou converse diretamente com a equipe sem preencher formulário.',
  whatsappDisplay = CLINIC_CONFIG.contact.whatsappDisplay,
  whatsappNumber = CLINIC_CONFIG.contact.whatsappE164,
  directGreeting = CLINIC_CONFIG.contact.directTalkMessage,
  addressFull = CLINIC_CONFIG.address.full,
  hoursNote = CLINIC_CONFIG.prototypeNotice.hoursStatus,
  instagramHandle = CLINIC_CONFIG.contact.instagramHandle,
  instagramUrl = CLINIC_CONFIG.contact.instagramUrl,
  mapsSearchUrl = CLINIC_CONFIG.address.mapsSearchUrl,
  onLeadCaptured,
}: ContactSectionProps) {
  const formId = useId();
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const todayIso = useMemo(() => getTodayIsoDate(), []);

  const buildCustomWa = (message: string) =>
    `https://wa.me/${whatsappNumber || CLINIC_CONFIG.contact.whatsappE164}?text=${encodeURIComponent(message)}`;

  const [form, setForm] = useState<BookingFormState>({
    name: '',
    phone: '',
    date: '',
    time: '09:30',
    notes: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [copiedBooking, setCopiedBooking] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const selectedSpecialty =
    SPECIALTIES.find((item) => item.id === selectedServiceId) ?? SPECIALTIES[0];

  const livePersonalizedMessage = useMemo(
    () =>
      buildServiceBookingMessage({
        serviceId: selectedServiceId,
        name: form.name,
        phone: form.phone,
        date: form.date,
        time: form.time,
        notes: form.notes,
      }),
    [selectedServiceId, form.name, form.phone, form.date, form.time, form.notes],
  );

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '[data-booking-header]',
        { y: 20, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.44,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-booking-header]',
            start: 'top 96%',
            toggleActions: 'play none none none',
            fastScrollEnd: true,
          },
        },
      );

      gsap.fromTo(
        '[data-booking-reveal]',
        { y: 24, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.48,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-booking-grid]',
            start: 'top 96%',
            toggleActions: 'play none none none',
            fastScrollEnd: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  useEffect(() => {
    setIsConfirmed(false);
    setCopiedBooking(false);
  }, [selectedServiceId, form.name, form.phone, form.date, form.time, form.notes]);

  const validateField = (field: keyof FieldErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name' && trimmed.length < 2) {
      return 'Informe seu nome completo (campo obrigatório).';
    }
    if (field === 'phone') {
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 10) {
        return 'Informe seu número com DDD (mínimo 10 dígitos).';
      }
    }
    if (field === 'date' && !trimmed) {
      return 'Selecione a data desejada.';
    }
    if (field === 'time' && !trimmed) {
      return 'Informe o horário desejado.';
    }
    return undefined;
  };

  const handleBlur = (field: keyof FieldErrors) => {
    setErrors((prev) => ({ ...prev, [field]: validateField(field, form[field]) }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {
      name: validateField('name', form.name),
      phone: validateField('phone', form.phone),
      date: validateField('date', form.date),
      time: validateField('time', form.time),
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.phone || nextErrors.date || nextErrors.time) {
      setIsConfirmed(false);
      return;
    }

    setIsConfirmed(true);
    trackConversionEvent('demo_form_preview', {
      section: 'agendamento',
      specialty: selectedSpecialty.name,
    });
    onLeadCaptured?.({
      name: form.name.trim(),
      phone: form.phone.trim(),
      serviceName: selectedSpecialty.name,
      preferredDate: form.date,
      preferredTime: form.time,
      message: livePersonalizedMessage,
    });
  };

  const handleCopyBooking = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(livePersonalizedMessage);
      setCopiedBooking(true);
    } catch {
      setCopiedBooking(false);
    }
  };

  const handleCopyPhone = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(whatsappDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <section
      id="agendamento"
      ref={sectionRef}
      className="py-10 sm:py-14 lg:py-16 bg-surface/65 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-6">
        <div data-booking-header className="max-w-[64ch] space-y-2">
          <p className="text-sm font-medium text-turquoise">
            Agendamento e Contato Direto
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3.1vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
            {bookingTitle}
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-muted">
            {bookingSubtitle}
          </p>
        </div>

        <div
          data-booking-grid
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8"
        >
          {/* Coluna Esquerda (7 cols): Área de Agendamento Personalizado compacta */}
          <div
            data-booking-reveal
            className="lg:col-span-7 min-w-0 max-w-full rounded-fl-lg border border-border-subtle bg-surface-elevated p-4 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
              <div className="space-y-0.5">
                <h3 className="font-display text-2xl font-semibold text-ink">
                  Agendamento personalizado
                </h3>
                <p className="text-xs text-muted">
                  Sua mensagem é organizada automaticamente para envio no WhatsApp.
                </p>
              </div>
              <span className="font-mono text-[11px] text-rose font-medium">
                * Obrigatórios
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Nome (obrigatório) e Número */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1 min-w-0">
                  <label htmlFor={`${formId}-name`} className="block text-xs sm:text-sm font-medium text-ink">
                    Nome completo <span className="text-rose">*</span>
                  </label>
                  <input
                    id={`${formId}-name`}
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ex.: Maria Clara Silva"
                    value={form.name}
                    onBlur={() => handleBlur('name')}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${formId}-name-err` : undefined}
                    className="min-h-11 sm:min-h-10 w-full min-w-0 max-w-full rounded-fl-md border border-border-strong bg-canvas px-3.5 text-base sm:text-sm text-ink placeholder:text-muted/70 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                  />
                  {errors.name && (
                    <p id={`${formId}-name-err`} role="alert" className="text-xs text-rose">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1 min-w-0">
                  <label htmlFor={`${formId}-phone`} className="block text-xs sm:text-sm font-medium text-ink">
                    Número (WhatsApp) <span className="text-rose">*</span>
                  </label>
                  <input
                    id={`${formId}-phone`}
                    type="tel"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(37) 99999-9999"
                    value={form.phone}
                    onBlur={() => handleBlur('phone')}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        phone: formatBrazilianPhone(e.target.value),
                      }))
                    }
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
                    className="min-h-11 sm:min-h-10 w-full min-w-0 max-w-full rounded-fl-md border border-border-strong bg-canvas px-3.5 text-base sm:text-sm text-ink placeholder:text-muted/70 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                  />
                  {errors.phone && (
                    <p id={`${formId}-phone-err`} role="alert" className="text-xs text-rose">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Qual serviço (8 serviços completos em grade compacta) */}
              <fieldset className="space-y-2">
                <legend className="text-xs sm:text-sm font-medium text-ink">
                  Qual serviço você procura? <span className="text-rose">*</span>
                </legend>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {SPECIALTIES.map((service) => {
                    const active = service.id === selectedServiceId;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        aria-pressed={active}
                        onClick={(e) => {
                          if (e.detail > 0) e.currentTarget.blur();
                          onChangeServiceId(service.id);
                          trackConversionEvent('specialty_select', {
                            section: 'agendamento',
                            specialty: service.name,
                          });
                        }}
                        className={cn(
                          'min-h-11 sm:min-h-10 rounded-fl-md border px-2.5 py-1.5 text-left text-xs leading-tight font-medium cursor-pointer select-none',
                          'transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.98]',
                          'focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise',
                          active
                            ? 'border-deep bg-deep text-white'
                            : 'border-border-strong bg-canvas text-ink [@media(hover:hover)]:hover:border-turquoise/60 [@media(hover:hover)]:hover:bg-turquoise-soft/30',
                        )}
                      >
                        {service.name}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Data e Hora */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1 min-w-0">
                  <label htmlFor={`${formId}-date`} className="block text-xs sm:text-sm font-medium text-ink">
                    Data de preferência <span className="text-rose">*</span>
                  </label>
                  <input
                    id={`${formId}-date`}
                    type="date"
                    required
                    min={todayIso}
                    value={form.date}
                    onBlur={() => handleBlur('date')}
                    onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? `${formId}-date-err` : undefined}
                    className="min-h-11 sm:min-h-10 w-full min-w-0 max-w-full rounded-fl-md border border-border-strong bg-canvas px-3.5 text-base sm:text-sm text-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                  />
                  {errors.date && (
                    <p id={`${formId}-date-err`} role="alert" className="text-xs text-rose">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div className="space-y-1 min-w-0">
                  <label htmlFor={`${formId}-time`} className="block text-xs sm:text-sm font-medium text-ink">
                    Hora de preferência <span className="text-rose">*</span>
                  </label>
                  <input
                    id={`${formId}-time`}
                    type="time"
                    required
                    value={form.time}
                    onBlur={() => handleBlur('time')}
                    onChange={(e) => setForm((prev) => ({ ...prev, time: e.target.value }))}
                    aria-invalid={Boolean(errors.time)}
                    aria-describedby={errors.time ? `${formId}-time-err` : undefined}
                    className="min-h-11 sm:min-h-10 w-full min-w-0 max-w-full rounded-fl-md border border-border-strong bg-canvas px-3.5 text-base sm:text-sm text-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                  />
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {SUGGESTED_TIMES.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={(e) => {
                          if (e.detail > 0) e.currentTarget.blur();
                          setForm((prev) => ({ ...prev, time: slot }));
                          setErrors((prev) => ({ ...prev, time: undefined }));
                        }}
                        className={cn(
                          'min-h-8 sm:min-h-7 rounded-md border px-2 py-0.5 text-[11px] font-mono tabular-nums cursor-pointer transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-turquoise',
                          form.time === slot
                            ? 'border-turquoise bg-turquoise text-white'
                            : 'border-border-subtle bg-canvas text-muted [@media(hover:hover)]:hover:text-ink',
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  {errors.time && (
                    <p id={`${formId}-time-err`} role="alert" className="text-xs text-rose">
                      {errors.time}
                    </p>
                  )}
                </div>
              </div>

              {/* Observação compacta */}
              <div className="space-y-1 min-w-0">
                <label htmlFor={`${formId}-notes`} className="block text-xs sm:text-sm font-medium text-ink">
                  Observação (opcional)
                </label>
                <textarea
                  id={`${formId}-notes`}
                  rows={2}
                  placeholder={`Conte o que precisa para ${selectedSpecialty.name} ou alguma restrição de horário.`}
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                  className="w-full min-w-0 max-w-full rounded-fl-md border border-border-strong bg-canvas px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-muted/70 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                />
              </div>

              {/* Pré-visualização compacta para WhatsApp */}
              <div className="rounded-fl-md border border-turquoise/30 bg-turquoise-soft/35 p-3 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-deep">
                  <span>Prévia organizada · {selectedSpecialty.name}</span>
                  <Clock className="h-3.5 w-3.5 text-turquoise shrink-0" aria-hidden="true" />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedSpecialty.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="whitespace-pre-line rounded-fl-sm bg-white/85 border border-border-subtle p-3 text-xs leading-snug text-ink"
                  >
                    {livePersonalizedMessage}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-0.5">
                <button
                  type="submit"
                  onClick={(e) => {
                    if (e.detail > 0) e.currentTarget.blur();
                  }}
                  className={buttonClasses({ variant: 'primary', size: 'md' })}
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Preparar agendamento no WhatsApp</span>
                </button>

                <span className="text-[11px] sm:text-xs text-muted">
                  Valida seus dados e libera o envio direto.
                </span>
              </div>
            </form>

            <AnimatePresence>
              {isConfirmed && (
                <motion.div
                  role="status"
                  initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-fl-md border border-turquoise bg-turquoise-soft/50 p-4 space-y-3"
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-deep">
                      Agendamento pronto para {selectedSpecialty.name}
                    </p>
                    <p className="text-xs text-ink leading-relaxed">
                      Clique abaixo para enviar esta mensagem organizada no WhatsApp da Fisio Life.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildCustomWa(livePersonalizedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        if (e.detail > 0) e.currentTarget.blur();
                        trackConversionEvent('whatsapp_handoff', {
                          cta_id: 'custom_booking_send_whatsapp',
                          section: 'agendamento',
                          specialty: selectedSpecialty.name,
                        });
                      }}
                      className={buttonClasses({ variant: 'primary', size: 'md' })}
                    >
                      <span>Enviar agora pelo WhatsApp</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={(e) => {
                        if (e.detail > 0) e.currentTarget.blur();
                        handleCopyBooking();
                      }}
                      className={buttonClasses({ variant: 'outline', size: 'md' })}
                    >
                      {copiedBooking ? (
                        <>
                          <Check className="h-4 w-4 text-turquoise" aria-hidden="true" />
                          <span>Mensagem copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copiar mensagem</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Coluna Direita (5 cols): Falar diretamente com a clínica */}
          <aside data-booking-reveal className="lg:col-span-5 min-w-0 max-w-full lg:sticky lg:top-20">
            <div className="rounded-fl-lg bg-deep p-4 sm:p-6 text-deep-ink space-y-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-rose-soft font-medium">
                  Atendimento direto · Sem formulário
                </p>
                <h3 className="font-display text-2xl sm:text-[28px] font-semibold leading-tight text-white">
                  Prefere falar diretamente com a clínica?
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-deep-muted">
                  Converse pelo WhatsApp para tirar dúvidas ou consultar horários disponíveis.
                </p>
              </div>

              <a
                href={buildCustomWa(directGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (e.detail > 0) e.currentTarget.blur();
                  trackConversionEvent('whatsapp_handoff', {
                    cta_id: 'direct_clinic_whatsapp',
                    section: 'agendamento_direto',
                  });
                }}
                className={cn(buttonClasses({ variant: 'deep', size: 'md' }), 'w-full')}
              >
                <MessageCircle className="h-4 w-4 text-turquoise" aria-hidden="true" />
                <span>Conversar direto no WhatsApp</span>
              </a>

              <div className="space-y-2.5 border-t border-border-deep pt-4 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-white">
                    <Phone className="h-4 w-4 text-turquoise-soft shrink-0" aria-hidden="true" />
                    <span className="font-mono tabular-nums">
                      {whatsappDisplay}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      if (e.detail > 0) e.currentTarget.blur();
                      handleCopyPhone();
                    }}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/25 px-3 py-1 text-xs text-white [@media(hover:hover)]:hover:bg-white/10 active:scale-[0.98] transition-[background-color,transform] cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-turquoise-soft" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 text-deep-muted [@media(hover:hover)]:hover:text-white transition-colors py-1 focus:outline-none focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <Instagram className="h-4 w-4 text-rose-soft shrink-0" aria-hidden="true" />
                    <span>{instagramHandle}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 text-deep-muted [@media(hover:hover)]:hover:text-white transition-colors py-1 focus:outline-none focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="inline-flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-turquoise-soft shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{addressFull}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                </a>
              </div>

              <p className="text-[11px] sm:text-xs text-deep-muted border-t border-border-deep pt-3">
                {hoursNote}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
