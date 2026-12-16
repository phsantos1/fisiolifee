import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { cn } from '@/src/lib/cn';

interface CmsModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: 'md' | 'lg' | 'xl';
  children: ReactNode;
  footer?: ReactNode;
}

export function CmsModal({
  open,
  onClose,
  title,
  subtitle,
  size = 'lg',
  children,
  footer,
}: CmsModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const widthClass =
    size === 'md'
      ? 'max-w-lg'
      : size === 'xl'
        ? 'max-w-4xl'
        : 'max-w-2xl';

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cms-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            data-cms-modal-backdrop
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#18343b]/50"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-fl-lg border border-border-subtle bg-surface-elevated shadow-2xl',
              widthClass,
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-4">
              <div className="space-y-0.5">
                <h2 id="cms-modal-title" className="text-base font-semibold tracking-tight text-ink">
                  {title}
                </h2>
                {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle text-muted hover:bg-surface hover:text-ink transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-turquoise"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-5 space-y-5">{children}</div>

            {footer && (
              <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-border-subtle bg-canvas/50 px-6 py-3.5">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  tone?: 'danger' | 'primary';
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirmar',
  tone = 'danger',
}: ConfirmDialogProps) {
  return (
    <CmsModal
      open={open}
      onClose={onClose}
      title={title}
      size="md"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="min-h-9 rounded-lg border border-border-subtle bg-white px-4 py-1.5 text-xs font-medium text-ink hover:bg-canvas transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={cn(
              'min-h-9 rounded-lg px-4 py-1.5 text-xs font-semibold text-white transition-opacity cursor-pointer',
              tone === 'danger'
                ? 'bg-rose hover:opacity-95'
                : 'bg-turquoise hover:bg-turquoise-vivid',
            )}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <p className="text-sm leading-relaxed text-muted">{description}</p>
    </CmsModal>
  );
}
