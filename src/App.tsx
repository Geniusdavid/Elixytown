/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { ElixelSection } from './components/ElixelSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LoreSection } from './components/LoreSection';
import { Preloader } from './components/Preloader';
import { RegionsSection } from './components/RegionsSection';
import { TrailerSection } from './components/TrailerSection';
import { WaitlistSection } from './components/WaitlistSection';
import type { RegionId } from './data/elixyData';

export default function App() {
  const [activeRegionId, setActiveRegionId] = useState<RegionId>('greenfield');
  const [showPreloader, setShowPreloader] = useState(true);
  const [comingSoonPinned, setComingSoonPinned] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
  }, []);

  const handlePlayClick = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setComingSoonPinned(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Header onPlayClick={handlePlayClick} />
        <main id="top" className="flex-1">
          <HeroSection
            onSelectRegion={setActiveRegionId}
            isComingSoonPinned={comingSoonPinned}
            onSetComingSoonPinned={setComingSoonPinned}
          />
          <TrailerSection />
          <LoreSection />
          <RegionsSection
            activeRegionId={activeRegionId}
            onSelectRegion={setActiveRegionId}
          />
          <ElixelSection />
          <WaitlistSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
