import {Check, X} from 'lucide-react';
import {useStore} from '../context/StoreContext';

export function Toast() {
  const {toast, dismissToast} = useStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-fade-up fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl bg-[#0B1120] px-4 py-3 text-sm font-medium text-white shadow-xl dark:bg-[#1E293B]"
    >
      <Check className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
      <span className="whitespace-nowrap">{toast.message}</span>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="ml-1 rounded p-0.5 text-slate-400 transition-colors hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
