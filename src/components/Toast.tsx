import { create } from "zustand";
import { useEffect } from "react";

interface ToastItem {
  id: number;
  message: string;
  emoji: string;
  type: "success" | "info";
}

interface ToastState {
  toasts: ToastItem[];
  show: (message: string, emoji?: string, type?: "success" | "info") => void;
  remove: (id: number) => void;
}

let toastId = 0;

export const useToast = create<ToastState>((set) => ({
  toasts: [],
  show: (message, emoji = "🎉", type = "success") => {
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts, { id, message, emoji, type }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 2500);
  },
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

export function ToastContainer() {
  const toasts = useToast((s) => s.toasts);
  const remove = useToast((s) => s.remove);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] flex flex-col items-center gap-2 pointer-events-none">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onClose={() => remove(t.id)} />
      ))}
    </div>
  );
}

function Toast({ toast, onClose }: { toast: ToastItem; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`pointer-events-auto flex items-center gap-3 rounded-mega px-6 py-3 font-bold text-white shadow-pop animate-pop ${
        toast.type === "success"
          ? "bg-gradient-to-r from-grass to-grass-dark"
          : "bg-gradient-to-r from-sky to-sky-dark"
      }`}
    >
      <span className="text-2xl">{toast.emoji}</span>
      <span className="text-sm">{toast.message}</span>
    </div>
  );
}
