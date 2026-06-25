import {FC, memo} from 'react';

import {about, SectionId} from '../../siteData';
import SectionHeading from './SectionHeading';

const AboutSection: FC = memo(() => {
  return (
    <section className="mx-auto max-w-5xl scroll-mt-20 px-4 py-24 sm:px-6" id={SectionId.About}>
      <SectionHeading eyebrow="01 — About" title="A bit about me" />
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="space-y-4 text-base leading-relaxed text-zinc-400 lg:col-span-3">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <dl className="grid grid-cols-1 gap-4 lg:col-span-2">
          {about.facts.map(fact => (
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4" key={fact.label}>
              <dt className="font-mono text-xs uppercase tracking-wider text-cyan-400">{fact.label}</dt>
              <dd className="mt-1 text-sm font-medium text-zinc-200">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
});

AboutSection.displayName = 'AboutSection';
export default AboutSection;
