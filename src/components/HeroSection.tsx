import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Coins,
  Gamepad2,
  Globe,
  LayoutGrid,
  MapPin,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  GAME_SPECS,
  MEDIA_ASSETS,
  WORLD_REGIONS,
  type GameSpecItem,
  type RegionId,
} from '../data/elixyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onSelectRegion: (regionId: RegionId) => void;
  isComingSoonPinned: boolean;
  onSetComingSoonPinned: (pinned: boolean) => void;
}

function SpecIcon({ icon }: { icon: GameSpecItem['icon'] }) {
  const iconClass = 'w-5 h-5 text-lava-soft shrink-0';
  switch (icon) {
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'grid':
      return <LayoutGrid className={iconClass} aria-hidden="true" />;
    case 'coins':
      return <Coins className={iconClass} aria-hidden="true" />;
  }
}

export function HeroSection({
  onSelectRegion,
  isComingSoonPinned,
  onSetComingSoonPinned,
}: HeroSectionProps) {
  const [isHovered, setIsHovered] = useState(false);

  const isComingSoonFocused = isHovered || isComingSoonPinned;

  useEffect(() => {
    if (!isComingSoonPinned) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSetComingSoonPinned(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isComingSoonPinned, onSetComingSoonPinned]);

  const handleJumpToRegion = (regionId: RegionId) => {
    onSetComingSoonPinned(false);
    onSelectRegion(regionId);
    const el = document.getElementById('regions');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-b from-fur-ink via-fur-deep to-canopy-dark/70 border-b border-outline-variant overflow-hidden pt-24 lg:pt-28 pb-10 lg:pb-14">
      <div className="relative max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
          onClick={() => {
            if (isComingSoonPinned) onSetComingSoonPinned(false);
          }}
          className="relative rounded-xl overflow-hidden border border-moss/45 game-card-dark min-h-[560px] lg:min-h-[600px] flex items-end"
        >
          <ResilientImage
            src={MEDIA_ASSETS.heroKeyArt}
            alt="Crisp 2D top-down pixel art key art of Greenfield settlement in Elixy Town with timber cottages and golden wheat fields"
            fallbackLabel="Elixy Town — Greenfield Homestead Key Art"
            className="absolute inset-0 z-0 w-full h-full object-cover object-center block"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 bg-gradient-to-t from-fur-ink via-fur-ink/80 to-canopy-dark/30"
          />
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 z-0 h-1 bg-gradient-to-r from-canopy via-lava to-moss"
          />

          {/* Blur & focus overlay covering surrounding hero elements when triggered */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 z-20 pointer-events-none transition-all duration-200 ${
              isComingSoonFocused
                ? 'opacity-100 backdrop-blur-md bg-fur-ink/75'
                : 'opacity-0 backdrop-blur-none bg-transparent'
            }`}
          />

          <div className="relative w-full p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="relative z-10 flex flex-col gap-5">
                <div className="inline-flex items-center gap-2 text-lava-soft w-fit">
                  <Gamepad2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-label text-label-md uppercase tracking-wider">
                    Multiplayer 2D Pixel-Art Life Sim
                  </span>
                </div>

                <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                  Build your life in Elixy Town.
                </h1>

                <p className="font-body text-body-lg text-on-surface/95 text-pretty max-w-prose">
                  Arrive in Greenfield with a modest homestead. Farm, craft, trade with Elixel
                  coins, and explore wild frontiers—all straight from your browser.
                </p>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href="#waitlist"
                  onClick={() => onSetComingSoonPinned(false)}
                  className="btn-lava-glow relative z-10 inline-flex items-center justify-center gap-2.5 min-h-12 px-7 py-3 rounded-md font-label text-label-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava cursor-pointer"
                >
                  <span>Join Greenfield Waitlist</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  aria-pressed={isComingSoonPinned}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  onFocus={() => setIsHovered(true)}
                  onBlur={() => setIsHovered(false)}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSetComingSoonPinned(!isComingSoonPinned);
                  }}
                  className={`relative z-30 inline-flex items-center justify-center gap-2.5 min-h-12 px-6 py-3 rounded-md font-logo text-base sm:text-lg tracking-wide uppercase whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava motion-reduce:transition-none motion-reduce:transform-none ${
                    isComingSoonFocused
                      ? 'bg-fur-ink text-lava-soft border-2 border-lava scale-110 shadow-[0_0_28px_rgba(242,125,22,0.5),0_0_52px_rgba(38,74,49,0.65)]'
                      : 'bg-fur-deep/90 text-on-surface border border-moss/75 shadow-[0_2px_0_0_#162D1D,0_6px_18px_-2px_rgba(38,74,49,0.45),0_0_16px_-4px_rgba(242,125,22,0.22)] hover:border-lava'
                  }`}
                >
                  <span>COMING SOON</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative z-10">
              <div className="game-card-dark rounded-lg p-4 sm:p-5 flex flex-col gap-4 backdrop-blur-sm bg-fur-deep/92">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-moss/35">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-md overflow-hidden border border-moss/70 bg-canopy shrink-0">
                      <ResilientImage
                        src={MEDIA_ASSETS.settlerHead}
                        alt="Settler character avatar"
                        className="w-full h-full object-cover block"
                      />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-md text-on-surface truncate">
                        Arrive in Greenfield
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant truncate">
                        World Map · 4 Regions
                      </span>
                    </div>
                  </div>
                  <MapPin className="w-4 h-4 text-lava shrink-0" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {WORLD_REGIONS.map((region) => (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => handleJumpToRegion(region.id)}
                      className="group relative rounded-md overflow-hidden border border-moss/35 bg-fur text-left transition-all duration-state-change hover:border-lava cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-fur-deep">
                        <ResilientImage
                          src={region.image}
                          alt={region.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 block"
                        />
                      </div>
                      <div className="px-2.5 py-2 flex items-center justify-between gap-1 bg-fur-deep/95">
                        <span className="font-label text-label-sm text-on-surface truncate">
                          {region.name}
                        </span>
                        <span className="font-logo text-[10px] text-lava-soft shrink-0">
                          {region.order}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 transition-all duration-200 ${
            isComingSoonFocused ? 'blur-[3px] opacity-55' : ''
          }`}
        >
          {GAME_SPECS.map((spec) => (
            <div
              key={spec.id}
              className="game-card rounded-lg px-4 sm:px-5 py-4 flex items-center gap-3.5 transition-colors duration-state-change hover:border-moss"
            >
              <span className="w-10 h-10 rounded-md bg-canopy border border-moss/45 flex items-center justify-center shrink-0">
                <SpecIcon icon={spec.icon} />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-on-surface">
                  {spec.title}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {spec.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
