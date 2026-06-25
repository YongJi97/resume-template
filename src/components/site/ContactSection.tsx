import {FC, memo} from 'react';

import {contactLinks, SectionId, socialLinks} from '../../siteData';
import SectionHeading from './SectionHeading';

const ContactSection: FC = memo(() => {
  return (
    <section className="mx-auto max-w-5xl scroll-mt-20 px-4 py-24 sm:px-6" id={SectionId.Contact}>
      <SectionHeading eyebrow="05 — Contact" title="Let's build something" />
      <div className="rounded-3xl border border-white/5 bg-gradient-to-br from-zinc-900/60 to-zinc-900/20 p-8 sm:p-12">
        <p className="max-w-xl text-base leading-relaxed text-zinc-400">
          I'm always open to interesting problems, new opportunities, and good conversations. The fastest way to reach
          me is by email.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {contactLinks.map(link => (
            <a
              className="group rounded-xl border border-white/5 bg-white/[0.03] p-4 transition-colors hover:border-cyan-400/30 hover:bg-white/5"
              href={link.href}
              key={link.label}>
              <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">{link.label}</p>
              <p className="mt-1 break-words text-sm font-medium text-zinc-200 group-hover:text-white">{link.value}</p>
            </a>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-4">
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
    </section>
  );
});

ContactSection.displayName = 'ContactSection';
export default ContactSection;
