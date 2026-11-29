import { AnimatePresence, motion } from 'motion/react';
import { useRoutine } from '../context/useRoutine';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { DUSK_EASE } from '../utils/motion';

export default function ToastContainer() {
  const { toasts, removeToast } = useRoutine();

  return (
    <div
      className="fixed top-20 right-5 z-[var(--z-toast)] flex flex-col gap-2 w-[min(22rem,calc(100%-2.5rem))] pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          const isDanger = toast.type === 'danger' || toast.type === 'error';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: DUSK_EASE }}
              className="pointer-events-auto dusk-glass px-4 py-3 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {isSuccess ? (
                  <CheckCircle2 size={16} className="text-glass-accent shrink-0" aria-hidden="true" />
                ) : isDanger ? (
                  <AlertCircle size={16} className="text-glass-apricot shrink-0" aria-hidden="true" />
                ) : (
                  <Info size={16} className="text-glass-ink shrink-0" aria-hidden="true" />
                )}
                <p className="text-xs font-medium text-glass-ink leading-snug">{toast.message}</p>
              </div>

              <button
                type="button"
                onClick={() => removeToast?.(toast.id)}
                className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-transparent border-0 text-glass-muted hover:text-glass-ink cursor-pointer shrink-0"
                aria-label="Dismiss notification"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
