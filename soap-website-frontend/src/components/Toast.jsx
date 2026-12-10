// src/components/Toast.jsx

'use client';

import { useState, useEffect, useRef } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { useGsapContext } from '@/lib/gsap';

export default function Toast({ message, type = 'info', onClose }) {
  const [visible, setVisible] = useState(true);
  const toastRef = useRef(null);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      if (onClose) onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  useGsapContext(
    toastRef,
    ({ gsap, reducedMotion }) => {
      if (!toastRef.current || !visible) return;
      if (reducedMotion) {
        gsap.set(toastRef.current, { opacity: 1, y: 0, scale: 1 });
        return;
      }
      gsap.fromTo(
        toastRef.current,
        { opacity: 0, y: 18, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: 'back.out(1.6)',
          clearProps: 'transform,opacity',
        }
      );
    },
    [message, visible]
  );

  if (!message || !visible) return null;

  const typeConfig = {
    success: {
      bg: 'bg-primary-darker/95 text-cream border-secondary/50',
      icon: CheckCircle2,
      iconColor: 'text-status-success',
    },
    error: {
      bg: 'bg-charcoal/95 text-cream border-status-error/40',
      icon: XCircle,
      iconColor: 'text-status-error',
    },
    warning: {
      bg: 'bg-charcoal/95 text-cream border-secondary/40',
      icon: AlertTriangle,
      iconColor: 'text-secondary',
    },
    info: {
      bg: 'bg-charcoal/95 text-cream border-primary/40',
      icon: Info,
      iconColor: 'text-primary-light',
    },
  };

  const current = typeConfig[type] || typeConfig.info;
  const IconComponent = current.icon;

  return (
    <div
      ref={toastRef}
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 max-w-sm"
    >
      <div
        className={`flex items-center gap-3 px-5 py-3.5 rounded-extra border shadow-large backdrop-blur-xl ${current.bg}`}
      >
        <IconComponent className={`w-5 h-5 shrink-0 ${current.iconColor}`} aria-hidden="true" />
        <p className="text-xs font-poppins font-medium leading-snug flex-grow">
          {message}
        </p>
        <button
          type="button"
          onClick={() => {
            setVisible(false);
            if (onClose) onClose();
          }}
          className="p-1 text-cream/60 hover:text-cream transition-colors rounded-default"
          aria-label="Close Notification"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
