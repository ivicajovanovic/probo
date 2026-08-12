import { useState } from 'react';
import { content } from '../data/content';
import { Grid } from './Grid';

function ArtistPhoto({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-square w-full bg-mute">
      {failed ? (
        <div className="flex h-full w-full items-center justify-center border border-ink bg-mute" />
      ) : (
        <img
          src={src}
          alt={alt}
          width={300}
          height={300}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full border border-ink object-cover transition-colors duration-200 group-hover:border-accent-red"
        />
      )}
    </div>
  );
}

export function Artists() {
  return (
    <section
      id="artists"
      className="scroll-mt-20 border-b border-dashed border-ink py-20 md:py-28"
    >
      <Grid>
        <div className="col-span-12 mb-12 md:col-span-10 md:col-start-2">
          <p className="mb-4 text-[0.75rem] font-bold uppercase tracking-[0.28em] text-ink">
            04 / Figures
          </p>
          <h2>Artists</h2>
        </div>

        {content.artists.map((artist) => (
          <article
            key={artist.name}
            className="group col-span-12 border border-transparent p-2 transition-transform duration-200 hover:-translate-y-1 hover:border-accent-red motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:col-span-4"
          >
            <ArtistPhoto src={artist.image} alt={artist.alt} />
            <h3 className="mt-5">{artist.name}</h3>
            <p className="mt-3 max-w-[38ch]">{artist.description}</p>
          </article>
        ))}
      </Grid>

      <div id="gallery" className="scroll-mt-20">
        <Grid className="mt-20">
          <div className="col-span-12 mb-12 md:col-span-10 md:col-start-2">
            <p className="mb-4 text-[0.75rem] font-bold uppercase tracking-[0.28em] text-ink">
              05 / Plates
            </p>
            <h2>Gallery</h2>
          </div>
          {content.artists.map((artist, index) => (
            <figure
              key={`gallery-${artist.name}`}
              className={`col-span-12 border border-ink bg-mute md:col-span-4 ${
                index === 1 ? 'md:mt-10' : index === 2 ? 'md:mt-20' : ''
              }`}
            >
              <img
                src={artist.image}
                alt={artist.alt}
                width={300}
                height={300}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
              <figcaption className="border-t border-ink px-4 py-3 text-[0.75rem] font-bold uppercase tracking-[0.18em]">
                {artist.name}
              </figcaption>
            </figure>
          ))}
        </Grid>
      </div>
    </section>
  );
}
