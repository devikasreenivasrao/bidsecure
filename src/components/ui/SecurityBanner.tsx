'use client';

import { useStore } from '@/store/useStore';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function SecurityBanner() {
  const { xssVulnerableMode } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence mode="wait">
      {xssVulnerableMode ? (
        <motion.div 
          key="vulnerable"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-destructive text-destructive-foreground px-4 py-2 flex items-center justify-center text-sm font-bold tracking-wide w-full"
        >
          <ShieldAlert className="w-4 h-4 mr-2 animate-pulse" />
          ⚠️ VULNERABLE MODE — Inputs are NOT sanitized
        </motion.div>
      ) : (
        <motion.div 
          key="safe"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-success text-success-foreground px-4 py-2 flex items-center justify-center text-sm font-bold tracking-wide w-full"
        >
          <ShieldCheck className="w-4 h-4 mr-2" />
          🟢 SAFE MODE — Inputs are sanitized
        </motion.div>
      )}
    </AnimatePresence>
  );
}
