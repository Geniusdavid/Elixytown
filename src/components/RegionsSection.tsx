import { useRef, useState, type KeyboardEvent } from 'react';
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Hammer,
  Maximize2,
  Trees,
  Wheat,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { WORLD_REGIONS, type RegionId, type RegionInfo } from '../data/elixyData';
import { ImageLightbox } from './ImageLightbox';
import { ResilientImage } from './ResilientImage';

interface RegionsSectionProps {
  activeRegionId: RegionId;
  onSelectRegion: (regionId: RegionId) => void;
}

function RegionIcon({ icon }: { icon: RegionInfo['icon'] }) {
  const iconClass = 'w-[18px] h-[18px] shrink-0';
  switch (icon) {
    case 'wheat':
      return <Wheat className={iconClass} aria-hidden="true" />;
    case 'trees':
      return <Trees className={iconClass} aria-hidden="true" />;
    case 'anchor':
      return <Anchor className={iconClass} aria-hidden="true" />;
    case 'hammer':
      return <Hammer className={iconClass} aria-hidden="true" />;
  }
}

export function RegionsSection({
  activeRegionId,
  onSelectRegion,
}: RegionsSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = Math.max(
    0,
    WORLD_REGIONS.findIndex((region) => region.id === activeRegionId)
  );
  const activeRegion = WORLD_REGIONS[activeIndex] ?? WORLD_REGIONS[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % WORLD_REGIONS.length;
    if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + WORLD_REGIONS.length) % WORLD_REGIONS.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = WORLD_REGIONS.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const target = WORLD_REGIONS[nextIndex];
      onSelectRegion(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleCycleRegion = (direction: -1 | 1) => {
    const nextIndex = (activeIndex + direction + WORLD_REGIONS.length) % WORLD_REGIONS.length;
    onSelectRegion(WORLD_REGIONS[nextIndex].id);
  };

  return (
    <section
      id="regions"
      className="py-16 lg:py-24 bg-fur-deep border-b border-outline-variant"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-label-md text-lava-soft uppercase tracking-wider">
              World Map · 4 Regions
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Explore four distinct territories.
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">
            Journey begins in Greenfield and expands into Wildwood, Harbor Bay, and Stonehill.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div
            role="tablist"
            aria-label="World regions"
            className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-2 p-1.5 rounded-lg bg-fur-ink border border-outline-variant sm:w-fit"
          >
            {WORLD_REGIONS.map((region, index) => {
              const isSelected = region.id === activeRegionId;
              return (
                <button
                  key={region.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${region.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${region.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => onSelectRegion(region.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`inline-flex items-center justify-center sm:justify-start gap-2 min-h-11 px-4 py-2 rounded-md font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava ${
                    isSelected
                      ? 'btn-canopy-glow'
                      : 'text-on-surface-variant hover:bg-fur hover:text-on-surface transition-colors duration-state-change'
                  }`}
                >
                  <RegionIcon icon={region.icon} />
                  <span>{region.name}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`panel-${activeRegion.id}`}
            aria-labelledby={`tab-${activeRegion.id}`}
            tabIndex={0}
            className="game-card rounded-xl p-5 sm:p-6 lg:p-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRegion.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7 relative overflow-hidden rounded-lg bg-fur-ink border border-moss/45 aspect-[4/3]">
                  <ResilientImage
                    src={activeRegion.image}
                    alt={activeRegion.alt}
                    fallbackLabel={`${activeRegion.name} — ${activeRegion.category}`}
                    className="w-full h-full object-cover block"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Inspect ${activeRegion.name} map artwork full size`}
                    className="btn-canopy-glow absolute top-3 right-3 inline-flex items-center justify-center w-11 h-11 rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava"
                  >
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md text-lava-soft uppercase tracking-wider">
                      {activeRegion.category}
                    </span>
                    <span className="font-logo text-label-sm text-moss-bright">
                      {activeRegion.order} / 0{WORLD_REGIONS.length}
                    </span>
                  </div>

                  <h3 className="font-headline text-headline-md text-on-surface">
                    {activeRegion.name}
                  </h3>

                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {activeRegion.description}
                  </p>

                  <ul className="flex flex-col gap-2.5 pt-3 border-t border-outline-variant font-body text-body-sm text-on-surface">
                    {activeRegion.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2.5">
                        <CheckCircle2
                          className="w-[18px] h-[18px] text-moss-bright shrink-0"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant">
                    <button
                      type="button"
                      onClick={() => handleCycleRegion(-1)}
                      className="inline-flex items-center gap-2 min-h-11 px-3.5 rounded-md bg-fur-ink border border-outline-variant text-on-surface hover:border-moss hover:bg-fur font-label text-label-md transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava"
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCycleRegion(1)}
                      className="btn-canopy-glow inline-flex items-center gap-2 min-h-11 px-4 rounded-md font-label text-label-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava"
                    >
                      <span>Next Region</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ImageLightbox
        src={lightboxOpen ? activeRegion.image : null}
        alt={activeRegion.alt}
        caption={`${activeRegion.name} — ${activeRegion.category}`}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
