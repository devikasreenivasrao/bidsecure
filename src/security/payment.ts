import { useStore } from '@/store/useStore';

export const simulatePaymentTokenization = (cardNumber: string, cvc: string): string | null => {
  const { addSecurityLog } = useStore.getState();

  // Basic validation
  if (cardNumber.replace(/\s/g, '').length < 15 || cvc.length < 3) {
    addSecurityLog('SUSPICIOUS_BID', 'Failed payment validation: Invalid card structure');
    return null;
  }

  // Simulate secure tokenization (masking data)
  const maskedCard = `****-****-****-${cardNumber.slice(-4)}`;
  const fakeToken = `tok_${Date.now()}_${Math.random().toString(36).substring(2)}`;

  addSecurityLog('PAYMENT_TOKENIZED', `Securely tokenized payment method: ${maskedCard}`);
  
  return fakeToken;
};
