'use client';

import { useState, useEffect } from 'react';

interface ClientDateProps {
  dateString: string;
  format?: 'locale' | 'time' | 'relative';
  className?: string;
}

export function ClientDate({ dateString, format = 'locale', className = '' }: ClientDateProps) {
  const [formattedDate, setFormattedDate] = useState<string>('');

  useEffect(() => {
    if (!dateString) return;

    try {
      const date = new Date(dateString);
      
      if (format === 'time') {
        setFormattedDate(date.toLocaleTimeString());
      } else if (format === 'relative') {
        const difference = date.getTime() - new Date().getTime();
        if (difference > 0) {
           const days = Math.floor(difference / (1000 * 60 * 60 * 24));
           const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
           const minutes = Math.floor((difference / 1000 / 60) % 60);
           setFormattedDate(`${days > 0 ? `${days}d ` : ''}${hours}h ${minutes}m`);
        } else {
           setFormattedDate('Ended');
        }
      } else {
        setFormattedDate(date.toLocaleString());
      }
    } catch (e) {
      setFormattedDate('Invalid Date');
    }
  }, [dateString, format]);

  if (!formattedDate) {
    // Return a generic invisible placeholder or loading state to prevent layout shift
    // but ensure it matches the server initial render structure (an empty span)
    return <span className={className}>...</span>;
  }

  return <span className={className}>{formattedDate}</span>;
}
