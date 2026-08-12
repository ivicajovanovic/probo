import { content } from '../data/content';
import { Grid } from './Grid';

export function Footer() {
  return (
    <footer className="border-t border-ink py-10">
      <Grid className="items-center">
        <p className="col-span-12 text-center lowercase text-mute md:col-span-8 md:col-start-3">
          {content.footer}
        </p>
        <ul className="col-span-12 mt-6 flex list-none items-center justify-center gap-3 p-0">
          {content.social.map((item) => (
            <li key={item.initials}>
              <a
                href={item.href}
                aria-label={item.label}
                className="social-mark flex h-10 w-10 items-center justify-center bg-ink text-[0.65rem] font-bold uppercase tracking-[0.08em] text-cream no-underline transition-colors duration-200 hover:bg-accent-red"
              >
                {item.initials}
              </a>
            </li>
          ))}
        </ul>
      </Grid>
    </footer>
  );
}
