import {FC, memo} from 'react';

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
}

const SectionHeading: FC<SectionHeadingProps> = memo(({eyebrow, title}) => {
  return (
    <div className="mb-10">
      <p className="font-mono text-sm text-cyan-400">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      <div className="mt-4 h-px w-24 bg-gradient-to-r from-cyan-400 to-transparent" />
    </div>
  );
});

SectionHeading.displayName = 'SectionHeading';
export default SectionHeading;
