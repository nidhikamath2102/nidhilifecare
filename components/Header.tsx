'use client';

import { useState } from 'react';
import { navLinks, site } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex items-center justify-between gap-6 py-3">
        <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-maroon font-display text-xl font-bold text-white" aria-hidden="true">
            N
          </span>
          <span>
            <span className="block font-display text-xl leading-tight font-bold text-maroon">{site.name}</span>
            <span className="block text-sm text-navy">{site.owner}</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="py-2 font-medium text-navy underline-offset-8 hover:underline">
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="min-h-11 rounded-md border border-navy px-4 font-medium text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-line lg:hidden">
        <div className="wrap py-2">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium text-navy">
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
