import {FC, memo} from 'react';

import {gallery, SectionId} from '../../siteData';
import SectionHeading from './SectionHeading';

const GallerySection: FC = memo(() => {
  return (
    <section className="mx-auto max-w-5xl scroll-mt-20 px-4 py-24 sm:px-6" id={SectionId.Gallery}>
      <SectionHeading eyebrow="05 — Off the Clock" title="When I'm not coding" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map(item => (
          <figure
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/40"
            key={item.src}>
            <img
              alt={item.caption}
              className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              src={item.src}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-lg font-semibold text-white">{item.caption}</p>
              <p className="mt-1 text-sm text-zinc-300">{item.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
});

GallerySection.displayName = 'GallerySection';
export default GallerySection;
