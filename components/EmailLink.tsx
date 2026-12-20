'use client';

import { useEffect, useId, useRef, useState } from 'react';

/** Ways to write to the address. Webmail first: many visitors have no email app set up, so mailto: alone does nothing. */
function choices(email: string) {
  const to = encodeURIComponent(email);
  return [
    { label: 'Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}` },
    { label: 'Outlook', href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}` },
    { label: 'Yahoo Mail', href: `https://compose.mail.yahoo.com/?to=${to}` },
    { label: 'Email app', href: `mailto:${email}` },
  ];
}

/** A button that opens a short menu: write in Gmail, Outlook, Yahoo or the email app, or copy the address. */
export function EmailLink({ email, className, children }: { email: string; className?: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuId = useId();
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  const copy = () => {
    navigator.clipboard?.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }, () => {});
  };

  return (
    <span ref={root} className="email">
      <button type="button" className={className} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(!open)}>
        {children}
      </button>
      <span id={menuId} className="email-menu" hidden={!open}>
        {choices(email).map((c) => (
          <a key={c.label} href={c.href} target={c.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" onClick={() => setOpen(false)}>
            {c.label}
          </a>
        ))}
        <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy address'}</button>
      </span>
    </span>
  );
}
