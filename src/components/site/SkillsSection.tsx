import {FC, memo} from 'react';

import {SectionId, skillCategories} from '../../siteData';
import SectionHeading from './SectionHeading';

const SkillsSection: FC = memo(() => {
  return (
    <section className="scroll-mt-20 bg-white/[0.02] py-24" id={SectionId.Skills}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow="02 — Skills" title="Tools I work with" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map(category => (
            <div
              className="rounded-2xl border border-white/5 bg-zinc-900/40 p-6 transition-colors hover:border-white/10"
              key={category.label}>
              <div className={`mb-4 h-1 w-10 rounded-full bg-gradient-to-r ${category.accent}`} />
              <h3 className="mb-4 text-lg font-semibold text-white">{category.label}</h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <li
                    className="rounded-md border border-white/5 bg-white/5 px-2.5 py-1 text-sm text-zinc-300"
                    key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

SkillsSection.displayName = 'SkillsSection';
export default SkillsSection;
