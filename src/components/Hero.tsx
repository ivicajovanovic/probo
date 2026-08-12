import { content } from '../data/content';
import { Grid } from './Grid';

function HalftoneField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle, #1A1A1A 1.05px, transparent 1.05px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div
        className="absolute left-[8%] top-[18%] h-[54%] w-[28%] opacity-70"
        style={{
          backgroundImage: 'radial-gradient(circle, #1A1A1A 1.7px, transparent 1.7px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div
        className="absolute bottom-[12%] right-[10%] h-[32%] w-[24%] opacity-80"
        style={{
          backgroundImage: 'radial-gradient(circle, #1A1A1A 2.2px, transparent 2.2px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div
        className="absolute right-[18%] top-[14%] h-[18%] w-[18%] opacity-50"
        style={{
          backgroundImage: 'radial-gradient(circle, #1A1A1A 1.4px, transparent 1.4px)',
          backgroundSize: '18px 18px',
        }}
      />
      <RegistrationMark className="left-[5%] top-8" />
      <RegistrationMark className="right-[5%] top-8" />
      <RegistrationMark className="bottom-8 left-[5%]" />
      <RegistrationMark className="bottom-8 right-[5%]" />
    </div>
  );
}

function RegistrationMark({ className }: { className: string }) {
  return (
    <div className={`absolute h-6 w-6 ${className}`}>
      <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink" />
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink" />
      <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 border border-ink bg-transparent" />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] border-b border-dashed border-ink">
      <HalftoneField />
      <Grid className="relative h-full items-center">
        <div className="col-span-12 flex flex-col items-center text-center md:col-span-9 md:col-start-2">
          <p className="mb-5 text-[0.75rem] font-bold uppercase tracking-[0.28em] text-ink">
            01 / History
          </p>
          <h1 className="max-w-[18ch]">{content.heroTitle}</h1>
          <p className="mt-6 max-w-[28ch] text-[1.25rem] font-bold uppercase leading-[1.1] md:text-[1.5rem]">
            {content.heroSubtitle}
          </p>
          <a
            href="#beginnings"
            className="mt-10 inline-block bg-accent-red px-8 py-4 text-[0.875rem] font-bold uppercase tracking-[2px] text-white no-underline transition-colors duration-200 hover:bg-ink"
          >
            {content.heroCta}
          </a>
        </div>
      </Grid>
    </section>
  );
}
