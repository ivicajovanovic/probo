import { useEffect, useId, useState } from 'react';
import { content } from '../data/content';
import { Grid } from './Grid';

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink bg-cream">
      <Grid className="items-center py-4 md:py-5">
        <a
          href="#top"
          className="col-span-8 text-[0.75rem] font-bold uppercase tracking-[2px] text-ink no-underline md:col-span-6 md:text-[0.875rem]"
        >
          {content.siteName}
        </a>

        <nav
          aria-label="Primary"
          className="col-span-4 hidden items-center justify-end gap-6 md:col-span-6 md:flex"
        >
          {content.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link relative text-[0.875rem] font-bold uppercase tracking-[2px] text-ink no-underline after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent-red after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="col-span-4 flex justify-end md:hidden">
          <button
            type="button"
            className="bg-transparent text-[0.875rem] font-bold uppercase tracking-[2px] text-ink"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </Grid>

      {open ? (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full bg-ink/90 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {content.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="border-t border-cream/20 px-[5%] py-5 text-[0.875rem] font-bold uppercase tracking-[2px] text-cream no-underline hover:text-accent-red"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
