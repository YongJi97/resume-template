import {AcademicCapIcon} from '@heroicons/react/24/outline';
import {FC, memo} from 'react';

import {education, SectionId} from '../../siteData';
import SectionHeading from './SectionHeading';

const EducationSection: FC = memo(() => {
  return (
    <section className="scroll-mt-20 bg-white/[0.02] py-24" id={SectionId.Education}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow="04 — Education" title="Where I studied" />
        <div className="grid gap-6 sm:grid-cols-2">
          {education.map(item => (
            <div
              className="flex items-start gap-4 rounded-2xl border border-white/5 bg-zinc-900/40 p-6"
              key={item.school}>
              <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20">
                <AcademicCapIcon className="h-6 w-6 text-cyan-300" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{item.school}</h3>
                <p className="mt-1 text-sm text-zinc-300">{item.degree}</p>
                <p className="mt-0.5 font-mono text-xs text-zinc-500">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

EducationSection.displayName = 'EducationSection';
export default EducationSection;
