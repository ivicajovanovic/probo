import { content } from '../data/content';
import { Grid } from './Grid';

export function Timeline() {
  return (
    <section
      id="beginnings"
      className="scroll-mt-20 border-b border-dashed border-ink py-20 md:py-28"
    >
      <Grid>
        <div className="col-span-12 md:col-span-10 md:col-start-2">
          <p className="mb-4 text-[0.75rem] font-bold uppercase tracking-[0.28em] text-ink">
            02 / Beginnings
          </p>
          <h2>Through the Centuries</h2>
        </div>
      </Grid>

      <div className="relative mt-16">
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[calc(5%+0.75rem)] top-2 w-0.5 bg-ink md:left-1/2 md:-translate-x-1/2"
        />

        <ol className="m-0 list-none p-0">
          {content.timeline.map((event, index) => {
            const left = index % 2 === 0;
            return (
              <li key={event.year} className="relative mb-16 last:mb-0 md:mb-24">
                <Grid className="items-start">
                  <div
                    className={`col-span-12 pl-10 md:col-span-5 md:pl-0 ${
                      left
                        ? 'md:col-start-1 md:text-right'
                        : 'md:col-start-8'
                    }`}
                  >
                    <h3 className="text-accent-red">{event.year}</h3>
                    <p className="mt-2 font-bold uppercase tracking-[0.04em]">
                      {event.title}
                    </p>
                    <div className="mt-4 space-y-3">
                      {event.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div
                    className="relative col-span-2 col-start-6 hidden pt-2 md:block"
                    aria-hidden="true"
                  >
                    <span className="absolute left-0 right-0 top-[0.7rem] border-t border-dashed border-ink" />
                  </div>
                </Grid>

                <span
                  aria-hidden="true"
                  className="absolute left-[calc(5%+0.75rem)] top-2 z-10 h-3 w-3 -translate-x-1/2 bg-accent-red md:left-1/2"
                />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
