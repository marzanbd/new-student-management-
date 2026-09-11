import { useRoutine } from '../context/useRoutine';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export default function ToastContainer() {
  const { toasts } = useRoutine();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isDanger = toast.type === 'danger';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 p-3.5 px-4 rounded-2xl glass-panel shadow-xl border animate-in slide-in-from-top-3 duration-300 ${
              isSuccess
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                : isDanger
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
                : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-800 dark:text-indigo-200'
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />
            ) : isDanger ? (
              <AlertCircle size={18} className="text-rose-500 flex-shrink-0" />
            ) : (
              <Info size={18} className="text-indigo-500 flex-shrink-0" />
            )}
            <p className="text-xs font-bold leading-snug flex-1">{toast.message}</p>
          </div>
        );
      })}
    </div>
  );
}
