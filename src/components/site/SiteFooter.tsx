import {FC, memo} from 'react';

import {hero} from '../../siteData';

const SiteFooter: FC = memo(() => {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-4 text-center sm:px-6">
        <p className="text-sm text-zinc-500">
          Designed &amp; built with Next.js + Tailwind CSS — {new Date().getFullYear()}
        </p>
        <p className="font-mono text-xs text-zinc-600">{hero.name}</p>
      </div>
    </footer>
  );
});

SiteFooter.displayName = 'SiteFooter';
export default SiteFooter;
