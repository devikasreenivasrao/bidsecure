'use client';

import { useToast, ToastType } from '@/store/useToast';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, ShieldAlert } from 'lucide-react';

const icons: Record<ToastType, React.ReactNode> = {
  default: <Info className="w-5 h-5 text-blue-500" />,
  success: <CheckCircle className="w-5 h-5 text-success" />,
  warning: <AlertCircle className="w-5 h-5 text-warning" />,
  destructive: <ShieldAlert className="w-5 h-5 text-destructive" />,
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-0 right-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 50, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            className={`pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all mb-4 ${
              toast.type === 'destructive' 
                ? 'bg-destructive border-destructive text-destructive-foreground' 
                : 'bg-card border-border text-foreground'
            }`}
          >
            <div className="flex gap-3">
              {toast.type && toast.type !== 'destructive' && (
                <div className="mt-0.5">{icons[toast.type]}</div>
              )}
              {toast.type === 'destructive' && (
                <div className="mt-0.5 text-destructive-foreground"><ShieldAlert className="w-5 h-5" /></div>
              )}
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-semibold">{toast.title}</h3>
                {toast.description && (
                  <p className="text-sm opacity-90">{toast.description}</p>
                )}
              </div>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="absolute right-2 top-2 rounded-md p-1 opacity-50 transition-opacity hover:opacity-100 focus:opacity-100 focus:outline-none"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
