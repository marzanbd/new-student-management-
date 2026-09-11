import { useRoutine } from '../context/useRoutine';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useRoutine();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isDanger = toast.type === 'danger' || toast.type === 'error';

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center justify-between gap-3 p-3 px-4 rounded-xl bg-[var(--surface-card)] border border-white/20 text-[var(--text-main)] shadow-xl animate-in slide-in-from-top-2 duration-200"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {isSuccess ? (
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
              ) : isDanger ? (
                <AlertCircle size={16} className="text-rose-400 shrink-0" />
              ) : (
                <Info size={16} className="text-white shrink-0" />
              )}
              <p className="text-xs font-medium leading-snug truncate">{toast.message}</p>
            </div>

            <button
              onClick={() => removeToast?.(toast.id)}
              className="text-[var(--text-muted)] hover:text-white shrink-0 cursor-pointer p-0.5"
            >
              <X size={13} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
