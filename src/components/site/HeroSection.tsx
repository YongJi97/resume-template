import {ArrowDownTrayIcon, ChevronDownIcon} from '@heroicons/react/24/outline';
import {FC, memo} from 'react';

import {hero, SectionId, socialLinks} from '../../siteData';

const HeroSection: FC = memo(() => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-4 pt-24 sm:px-6" id={SectionId.Hero}>
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="relative mx-auto w-full max-w-5xl">
        <p className="mb-4 font-mono text-sm text-cyan-400">Hi, my name is</p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">{hero.name}</h1>
        <div className="mt-4 flex flex-wrap gap-2">
          {hero.roles.map(role => (
            <span
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300 sm:text-sm"
              key={role}>
              {role}
            </span>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">{hero.tagline}</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-transform hover:scale-105"
            href={hero.resumeHref}>
            Download Resume
            <ArrowDownTrayIcon className="h-5 w-5" />
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
            href={`#${SectionId.Contact}`}>
            Get in touch
          </a>
          <div className="flex items-center gap-3">
            {socialLinks.map(({label, href, Icon}) => (
              <a
                aria-label={label}
                className="text-zinc-400 transition-colors hover:text-white"
                href={href}
                key={label}
                rel="noopener noreferrer"
                target="_blank">
                <Icon className="h-6 w-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <a
        aria-label="Scroll to about"
        className="absolute inset-x-0 bottom-8 mx-auto flex w-fit animate-bounce text-zinc-500 hover:text-white"
        href={`#${SectionId.About}`}>
        <ChevronDownIcon className="h-7 w-7" />
      </a>
    </section>
  );
});

HeroSection.displayName = 'HeroSection';
export default HeroSection;
