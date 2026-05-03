import { useStore } from '@/store/useStore';

// Basic XSS detection regex (for simulation purposes)
const XSS_PATTERN = /<(script|iframe|img|svg|body|html|a).*?>|javascript:|onerror=|onload=/i;

export const sanitizeInput = (input: string): string => {
  if (!input) return '';
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
};

export const checkAndSanitizeInput = (input: string, context: string): { value: string, detected: boolean } => {
  const { xssVulnerableMode, addSecurityLog } = useStore.getState();

  // If we detect a potential payload
  if (XSS_PATTERN.test(input)) {
    if (xssVulnerableMode) {
      // In vulnerable mode, we log that it would execute
      addSecurityLog('XSS_ATTEMPT', `Payload would execute in a vulnerable configuration in ${context}`, {
        input,
        mode: 'vulnerable',
        severity: 'high'
      });
      return { value: input, detected: true };
    } else {
      // In safe mode, we block/sanitize and log
      addSecurityLog('XSS_ATTEMPT', `BLOCKED: Detected and sanitized malicious payload in ${context}`, {
        input,
        mode: 'safe',
        severity: 'high'
      });
      return { value: sanitizeInput(input), detected: true };
    }
  }

  // If no payload detected, return sanitized anyway if safe mode, else raw
  return { value: xssVulnerableMode ? input : sanitizeInput(input), detected: false };
};
