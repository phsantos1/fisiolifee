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
        '[data-booking-reveal]',
        { y: 42, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            end: 'bottom 8%',
            toggleActions: 'play reverse play reverse',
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
      className="py-16 sm:py-24 lg:py-28 bg-surface/65"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-10">
        <div data-booking-reveal className="max-w-[66ch] space-y-3">
          <p className="text-sm font-medium text-turquoise">
            Agendamento e Contato Direto
          </p>
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
            {bookingTitle}
          </h2>
          <p className="text-base leading-[1.68] text-muted">
            {bookingSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Coluna Esquerda (7 cols): Área de Agendamento Personalizado */}
          <div
            data-booking-reveal
            className="lg:col-span-7 rounded-fl-lg border border-border-subtle bg-surface-elevated p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
              <div className="space-y-1">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                  Agendamento personalizado
                </h3>
                <p className="text-xs sm:text-sm text-muted">
                  A mensagem é formatada automaticamente para chegar organizada no WhatsApp.
                </p>
              </div>
              <span className="font-mono text-xs text-rose font-medium">
                * Campos obrigatórios
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Nome (obrigatório) e Número */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor={`${formId}-name`} className="block text-sm font-medium text-ink">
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
                    className="min-h-11 w-full rounded-fl-md border border-border-strong bg-canvas px-3.5 text-sm text-ink placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                  />
                  {errors.name && (
                    <p id={`${formId}-name-err`} role="alert" className="text-xs text-rose">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor={`${formId}-phone`} className="block text-sm font-medium text-ink">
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
                    className="min-h-11 w-full rounded-fl-md border border-border-strong bg-canvas px-3.5 text-sm text-ink placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                  />
                  {errors.phone && (
                    <p id={`${formId}-phone-err`} role="alert" className="text-xs text-rose">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Qual serviço (8 serviços completos da clínica) */}
              <fieldset className="space-y-2.5">
                <legend className="text-sm font-medium text-ink">
                  Qual serviço você procura? <span className="text-rose">*</span>
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {SPECIALTIES.map((service) => {
                    const active = service.id === selectedServiceId;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          onChangeServiceId(service.id);
                          trackConversionEvent('specialty_select', {
                            section: 'agendamento',
                            specialty: service.name,
                          });
                        }}
                        className={cn(
                          'min-h-11 rounded-fl-md border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise',
                          active
                            ? 'border-deep bg-deep text-white'
                            : 'border-border-strong bg-canvas text-ink hover:border-turquoise/60 hover:bg-turquoise-soft/30',
                        )}
                      >
                        {service.name}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Data e Hora */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor={`${formId}-date`} className="block text-sm font-medium text-ink">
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
                    className="min-h-11 w-full rounded-fl-md border border-border-strong bg-canvas px-3.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                  />
                  {errors.date && (
                    <p id={`${formId}-date-err`} role="alert" className="text-xs text-rose">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor={`${formId}-time`} className="block text-sm font-medium text-ink">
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
                    className="min-h-11 w-full rounded-fl-md border border-border-strong bg-canvas px-3.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                  />
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {SUGGESTED_TIMES.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, time: slot }));
                          setErrors((prev) => ({ ...prev, time: undefined }));
                        }}
                        className={cn(
                          'rounded-md border px-2 py-1 text-[11px] font-mono tabular-nums cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-turquoise',
                          form.time === slot
                            ? 'border-turquoise bg-turquoise text-white'
                            : 'border-border-subtle bg-canvas text-muted hover:text-ink',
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

              {/* Observação */}
              <div className="space-y-1.5">
                <label htmlFor={`${formId}-notes`} className="block text-sm font-medium text-ink">
                  Observação (opcional)
                </label>
                <textarea
                  id={`${formId}-notes`}
                  rows={3}
                  placeholder={`Conte o que precisa para ${selectedSpecialty.name} ou alguma restrição de horário.`}
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                  className="w-full rounded-fl-md border border-border-strong bg-canvas p-3.5 text-sm text-ink placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                />
              </div>

              {/* Pré-visualização organizada exatamente como chega no WhatsApp */}
              <div className="rounded-fl-md border border-turquoise/30 bg-turquoise-soft/35 p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-deep">
                  <span>Prévia organizada para WhatsApp · {selectedSpecialty.name}</span>
                  <Clock className="h-3.5 w-3.5 text-turquoise" aria-hidden="true" />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedSpecialty.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="whitespace-pre-line rounded-fl-sm bg-white/85 border border-border-subtle p-3.5 text-xs sm:text-[13px] leading-relaxed text-ink"
                  >
                    {livePersonalizedMessage}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  className={buttonClasses({ variant: 'primary', size: 'lg' })}
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Confirmar dados e preparar envio</span>
                </button>

                <span className="text-xs text-muted">
                  Modo demonstrativo: valida seus dados e libera o envio direto no WhatsApp.
                </span>
              </div>
            </form>

            <AnimatePresence>
              {isConfirmed && (
                <motion.div
                  role="status"
                  initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-fl-md border border-turquoise bg-turquoise-soft/50 p-5 space-y-4"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-deep">
                      Agendamento pronto para {selectedSpecialty.name}
                    </p>
                    <p className="text-xs sm:text-sm text-ink leading-relaxed">
                      Clique abaixo para enviar esta mensagem organizada diretamente no
                      WhatsApp da Fisio Life.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildCustomWa(livePersonalizedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent('whatsapp_handoff', {
                          cta_id: 'custom_booking_send_whatsapp',
                          section: 'agendamento',
                          specialty: selectedSpecialty.name,
                        })
                      }
                      className={buttonClasses({ variant: 'primary', size: 'md' })}
                    >
                      <span>Enviar agora pelo WhatsApp</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBooking}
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

          {/* Coluna Direita (5 cols): Falar diretamente com a clínica (POR FORA do agendamento) */}
          <aside data-booking-reveal className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-fl-lg bg-deep p-6 sm:p-8 text-deep-ink space-y-6">
              <div className="space-y-2.5">
                <p className="font-mono text-xs text-rose-soft font-medium">
                  Atendimento direto · Por fora do agendamento
                </p>
                <h3 className="font-display text-3xl sm:text-[34px] font-semibold leading-tight text-white">
                  Prefere falar diretamente com a clínica?
                </h3>
                <p className="text-sm leading-relaxed text-deep-muted">
                  Não precisa preencher o agendamento se quiser apenas conversar, tirar
                  uma dúvida ou perguntar sobre valores e horários livres.
                </p>
              </div>

              <a
                href={buildCustomWa(directGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent('whatsapp_handoff', {
                    cta_id: 'direct_clinic_whatsapp',
                    section: 'agendamento_direto',
                  })
                }
                className={cn(buttonClasses({ variant: 'deep', size: 'lg' }), 'w-full')}
              >
                <MessageCircle className="h-4 w-4 text-turquoise" aria-hidden="true" />
                <span>Conversar direto no WhatsApp</span>
              </a>

              <div className="space-y-4 border-t border-border-deep pt-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-white">
                    <Phone className="h-4 w-4 text-turquoise-soft shrink-0" aria-hidden="true" />
                    <span className="font-mono tabular-nums">
                      {whatsappDisplay}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/25 px-3 py-1 text-xs text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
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
                  className="flex items-center justify-between gap-3 text-deep-muted hover:text-white transition-colors py-1 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Instagram className="h-4 w-4 text-rose-soft shrink-0" aria-hidden="true" />
                    <span>{instagramHandle}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 text-deep-muted hover:text-white transition-colors py-1 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="inline-flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-turquoise-soft shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{addressFull}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                </a>
              </div>

              <p className="text-xs text-deep-muted border-t border-border-deep pt-4">
                {hoursNote}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
