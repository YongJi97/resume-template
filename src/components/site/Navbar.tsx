import {FC, memo} from 'react';

import {hero, navItems} from '../../siteData';

const Navbar: FC = memo(() => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-zinc-950/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a className="text-sm font-semibold tracking-tight text-white sm:text-base" href="#home">
          <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">YJ</span>
          <span className="text-white">.Chen</span>
        </a>
        <ul className="no-scrollbar -mx-2 flex items-center gap-1 overflow-x-auto px-2 text-sm sm:gap-2">
          {navItems.map(item => (
            <li key={item.href}>
              <a
                className="whitespace-nowrap rounded-full px-3 py-1.5 font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
                href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          className="hidden whitespace-nowrap rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1.5 text-sm font-medium text-cyan-200 transition-colors hover:bg-cyan-400/20 sm:inline-block"
          href={hero.resumeHref}>
          Resume
        </a>
      </nav>
    </header>
  );
});

Navbar.displayName = 'Navbar';
export default Navbar;
