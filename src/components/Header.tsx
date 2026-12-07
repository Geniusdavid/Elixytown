import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MEDIA_ASSETS, NAV_LINKS, type NavLinkItem } from '../data/elixyData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  onPlayClick: () => void;
}

export function Header({ onPlayClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<NavLinkItem['id'] | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id as NavLinkItem['id']);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handlePlayTrigger = () => {
    setMobileOpen(false);
    onPlayClick();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-fur-ink/55 backdrop-blur-md border-b border-moss/25'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lava rounded-sm"
        >
          <span className="w-10 h-10 rounded-md overflow-hidden border-2 border-moss/75 bg-canopy shadow-sm shrink-0">
            <ResilientImage
              src={MEDIA_ASSETS.settlerHead}
              alt="Elixy Town settler portrait icon"
              fallbackLabel="ET"
              className="w-full h-full object-cover block"
            />
          </span>
          <span className="font-logo text-logo-lg text-on-surface tracking-tight drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
            ELIXY TOWN
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 font-logo text-xs lg:text-[13px] tracking-tight whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lava rounded-sm drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] ${
                  isActive
                    ? 'text-lava-soft'
                    : 'text-on-surface/90 hover:text-lava-soft'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-lava rounded-sm"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePlayTrigger}
            className="btn-canopy-glow inline-flex items-center justify-center min-h-11 px-5 sm:px-6 py-2.5 rounded-md font-logo text-xs lg:text-[13px] tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava cursor-pointer"
          >
            Play
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-moss/55 bg-fur-deep/80 text-on-surface hover:bg-canopy transition-colors duration-state-change cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-moss/30 bg-fur-ink/90 backdrop-blur-md px-gutter-lg py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setMobileOpen(false)}
                className={`font-logo text-sm min-h-11 flex items-center px-3 rounded-sm transition-colors duration-state-change ${
                  isActive
                    ? 'text-lava-soft bg-canopy/50'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-fur'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
