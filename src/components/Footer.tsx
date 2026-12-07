import { MEDIA_ASSETS, NAV_LINKS } from '../data/elixyData';
import { ResilientImage } from './ResilientImage';

export function Footer() {
  return (
    <footer className="bg-fur-ink text-on-surface border-t border-moss/35 py-10">
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 min-h-11 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lava rounded-sm"
        >
          <span className="w-9 h-9 rounded-md overflow-hidden border border-moss/70 bg-canopy shrink-0">
            <ResilientImage
              src={MEDIA_ASSETS.settlerHead}
              alt="Elixy Town settler portrait icon"
              fallbackLabel="ET"
              className="w-full h-full object-cover block"
            />
          </span>
          <span className="font-logo text-logo-lg text-on-surface">
            ELIXY TOWN
          </span>
        </a>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-body text-body-sm text-on-surface-variant"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center min-h-11 sm:min-h-0 hover:text-lava-soft whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lava rounded-sm"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#waitlist"
            className="inline-flex items-center min-h-11 sm:min-h-0 hover:text-lava-soft whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lava rounded-sm"
          >
            Waitlist
          </a>
        </nav>
      </div>
    </footer>
  );
}
