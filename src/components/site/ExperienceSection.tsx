import {FC, memo} from 'react';

import {experience, SectionId} from '../../siteData';
import SectionHeading from './SectionHeading';

const ExperienceSection: FC = memo(() => {
  return (
    <section className="mx-auto max-w-5xl scroll-mt-20 px-4 py-24 sm:px-6" id={SectionId.Experience}>
      <SectionHeading eyebrow="03 — Experience" title="Where I've worked" />
      <ol className="relative border-l border-white/10">
        {experience.map(item => (
          <li className="mb-12 ml-6 last:mb-0" key={`${item.company}-${item.period}`}>
            <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border-2 border-zinc-950 bg-gradient-to-r from-cyan-400 to-violet-400" />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-semibold text-white">
                {item.role}
                <span className="text-cyan-400"> @ {item.company}</span>
              </h3>
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
                {item.current && (
                  <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-emerald-300">Current</span>
                )}
                <span>{item.period}</span>
              </div>
            </div>
            <p className="mt-0.5 text-sm text-zinc-500">{item.location}</p>
            <ul className="mt-4 space-y-2">
              {item.highlights.map((highlight, index) => (
                <li className="flex gap-3 text-sm leading-relaxed text-zinc-400" key={index}>
                  <span className="mt-2 h-1 w-1 flex-none rounded-full bg-cyan-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
});

ExperienceSection.displayName = 'ExperienceSection';
export default ExperienceSection;
