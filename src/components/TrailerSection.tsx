import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Hammer,
  Maximize2,
  Package,
  Sprout,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CORE_FEATURES, GALLERY_SCENES, type CoreFeature } from '../data/elixyData';
import { ImageLightbox } from './ImageLightbox';
import { ResilientImage } from './ResilientImage';

function FeatureIcon({ icon }: { icon: CoreFeature['icon'] }) {
  const iconClass = 'w-5 h-5 text-lava-soft shrink-0';
  switch (icon) {
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'sprout':
      return <Sprout className={iconClass} aria-hidden="true" />;
    case 'hammer':
      return <Hammer className={iconClass} aria-hidden="true" />;
    case 'package':
      return <Package className={iconClass} aria-hidden="true" />;
  }
}

export function TrailerSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentScene = GALLERY_SCENES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + GALLERY_SCENES.length) % GALLERY_SCENES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % GALLERY_SCENES.length);
  };

  return (
    <section
      id="trailer"
      className="py-16 lg:py-24 bg-fur-deep border-b border-outline-variant"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-label-md text-lava-soft uppercase tracking-wider">
              Gameplay Gallery &amp; Features
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Farm, craft, and explore together.
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">
            Built on Phaser 3 and real-time multiplayer rooms with persistent server-saved progress.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 game-card rounded-xl p-4 sm:p-5 flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-lg bg-fur-ink border border-moss/45 aspect-video">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScene.id}
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  <ResilientImage
                    src={currentScene.image}
                    alt={currentScene.alt}
                    fallbackLabel={currentScene.title}
                    className="w-full h-full object-cover block"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Inspect ${currentScene.title} full size`}
                className="btn-canopy-glow absolute top-3 right-3 inline-flex items-center justify-center w-11 h-11 rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava"
              >
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-4 px-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-title text-title-md text-on-surface">
                    {currentScene.title}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {currentScene.description}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous gameplay image"
                    className="btn-canopy-glow inline-flex items-center justify-center w-11 h-11 rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next gameplay image"
                    className="btn-canopy-glow inline-flex items-center justify-center w-11 h-11 rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                className="grid grid-cols-3 gap-2.5 pt-3 border-t border-outline-variant"
                role="group"
                aria-label="Gameplay screenshot selector"
              >
                {GALLERY_SCENES.map((scene, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(index)}
                      className={`group overflow-hidden rounded-md border text-left transition-all duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava ${
                        isActive
                          ? 'bg-canopy text-on-primary border-lava shadow-[0_4px_14px_rgba(242,125,22,0.28)]'
                          : 'bg-fur-deep text-on-surface-variant border-outline-variant hover:border-moss hover:text-on-surface'
                      }`}
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-fur-ink">
                        <ResilientImage
                          src={scene.image}
                          alt={scene.shortLabel}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 block"
                        />
                      </div>
                      <div className="px-2.5 py-2 flex items-center gap-1.5">
                        <span
                          className={`font-logo text-[11px] shrink-0 ${
                            isActive ? 'text-lava-soft' : 'text-moss-bright'
                          }`}
                        >
                          {scene.indexLabel}
                        </span>
                        <span className="font-label text-label-sm truncate">
                          {scene.shortLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            {CORE_FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="game-card rounded-xl p-5 flex items-start gap-4 transition-colors duration-state-change hover:border-moss"
              >
                <span className="w-11 h-11 rounded-md bg-canopy border border-moss/50 flex items-center justify-center shrink-0">
                  <FeatureIcon icon={feature.icon} />
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-logo text-label-sm text-moss-bright">
                      {feature.index}
                    </span>
                    <h3 className="font-title text-title-md text-on-surface">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox
        src={lightboxOpen ? currentScene.image : null}
        alt={currentScene.alt}
        caption={currentScene.title}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
