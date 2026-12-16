import { useState, type FormEvent } from 'react';
import { Crown, Eye, EyeOff, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/config/clinic';
import { PLAN_META } from '@/src/cms/initialData';
import type { PlanTier } from '@/src/cms/types';
import { cn } from '@/src/lib/cn';
import { CmsModal } from '@/src/cms/components/CmsModal';
import { Butterfly } from '@/src/components/motion/Butterfly';

interface AdminLoginModalProps {
  open: boolean;
  currentPlan: PlanTier;
  onClose: () => void;
  onEnterAdmin: (selectedPlan: PlanTier) => void;
}

export function AdminLoginModal({
  open,
  currentPlan,
  onClose,
  onEnterAdmin,
}: AdminLoginModalProps) {
  const [email, setEmail] = useState('administracao@fisiolife.demo');
  const [password, setPassword] = useState('fisiolife2026');
  const [showPassword, setShowPassword] = useState(false);
  const [chosenPlan, setChosenPlan] = useState<PlanTier>(currentPlan);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Preencha o e-mail e a senha demonstrativa para continuar.');
      return;
    }
    setErrorMsg(null);
    onEnterAdmin(chosenPlan);
  };

  return (
    <CmsModal
      open={open}
      onClose={onClose}
      title="Área Administrativa — Fisio Life"
      subtitle="Demonstração comercial do painel para gerenciar textos, fotos, serviços e contatos."
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Identificação da clínica */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-canvas px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={CLINIC_CONFIG.assets.logo}
              alt="Logotipo Fisio Life"
              className="h-9 w-9 shrink-0 rounded-md border border-border-subtle bg-white p-0.5 object-contain"
            />
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold leading-none text-ink">
                {CLINIC_CONFIG.brandName}
              </p>
              <p className="mt-1 text-xs text-muted truncate">
                {CLINIC_CONFIG.cityState} · Acesso demonstrativo
              </p>
            </div>
          </div>
          <div className="shrink-0" aria-hidden="true">
            <Butterfly size={28} flapSpeed={1} variant="brand" intensity="gentle" />
          </div>
        </div>

        {/* Credenciais pré-preenchidas (editáveis) */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="space-y-1.5 min-w-0">
            <label htmlFor="demo-admin-email" className="block text-xs font-medium text-ink">
              E-mail administrativo
            </label>
            <input
              id="demo-admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-10 w-full min-w-0 rounded-lg border border-border-strong bg-canvas px-3 text-base sm:text-sm text-ink focus-visible:outline-2 focus-visible:outline-turquoise"
            />
          </div>

          <div className="space-y-1.5 min-w-0">
            <label htmlFor="demo-admin-pass" className="block text-xs font-medium text-ink">
              Senha demonstrativa
            </label>
            <div className="relative">
              <input
                id="demo-admin-pass"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="min-h-10 w-full min-w-0 rounded-lg border border-border-strong bg-canvas pl-3 pr-9 text-base sm:text-sm text-ink focus-visible:outline-2 focus-visible:outline-turquoise"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Escolha direta do plano a apresentar */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-ink">
            Escolha qual versão deseja abrir no painel
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {(['profissional', 'premium'] as const).map((tier) => {
              const meta = PLAN_META[tier];
              const selected = chosenPlan === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setChosenPlan(tier)}
                  aria-pressed={selected}
                  className={cn(
                    'rounded-xl border p-3.5 text-left transition-all cursor-pointer space-y-1',
                    selected
                      ? tier === 'premium'
                        ? 'border-rose bg-rose-soft/20 shadow-xs'
                        : 'border-turquoise bg-turquoise-soft/35 shadow-xs'
                      : 'border-border-subtle bg-white hover:border-border-strong',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                      {tier === 'premium' ? (
                        <Crown className="h-3.5 w-3.5 text-rose" aria-hidden="true" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5 text-turquoise" aria-hidden="true" />
                      )}
                      {meta.shortName}
                    </span>
                    <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                      {meta.priceLabel}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted leading-snug">{meta.summary}</p>
                </button>
              );
            })}
          </div>
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-rose">
            {errorMsg}
          </p>
        )}

        <div className="rounded-lg border border-border-subtle bg-canvas/80 px-3.5 py-2.5 flex items-start gap-2.5 text-[11px] text-muted">
          <ShieldCheck className="h-4 w-4 shrink-0 text-turquoise mt-0.5" aria-hidden="true" />
          <span>
            Acesso demonstrativo local no navegador (sem login em servidor real). As credenciais já vêm preenchidas para facilitar sua apresentação.
          </span>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-1 border-t border-border-subtle">
          <button
            type="button"
            onClick={onClose}
            className="min-h-10 rounded-lg border border-border-strong bg-white px-4 py-2 text-xs font-medium text-ink hover:bg-surface cursor-pointer"
          >
            Continuar no site
          </button>
          <button
            type="submit"
            className={cn(
              'inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer',
              chosenPlan === 'premium'
                ? 'bg-rose hover:opacity-95'
                : 'bg-turquoise hover:bg-turquoise-vivid',
            )}
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Entrar no Painel ({PLAN_META[chosenPlan].shortName})</span>
          </button>
        </div>
      </form>
    </CmsModal>
  );
}
