import { Coins, ShieldCheck, Store } from 'lucide-react';
import { ELIXEL_PILLARS, MEDIA_ASSETS, type ElixelPillar } from '../data/elixyData';
import { ResilientImage } from './ResilientImage';

function PillarIcon({ icon }: { icon: ElixelPillar['icon'] }) {
  const iconClass = 'w-4 h-4 text-lava-soft shrink-0';
  switch (icon) {
    case 'coins':
      return <Coins className={iconClass} aria-hidden="true" />;
    case 'store':
      return <Store className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
  }
}

export function ElixelSection() {
  return (
    <section
      id="elixel"
      className="py-16 lg:py-24 bg-[#1D2B21] border-b border-outline-variant"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin">
        <div className="game-card-canopy rounded-xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-xl overflow-hidden border-2 border-lava/65 bg-fur-ink p-2.5 shadow-[0_12px_32px_-8px_rgba(242,125,22,0.3)]">
              <ResilientImage
                src={MEDIA_ASSETS.elixelCoin}
                alt="Crisp 2D pixel art golden Elixel game coin with pine-leaf emblem"
                fallbackLabel="Elixel Coin"
                className="w-full h-full object-cover rounded-lg block"
              />
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-5">
            <span className="font-label text-label-md text-lava-soft uppercase tracking-wider">
              Game Currency · Simple In-Game Coin
            </span>

            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Elixel — the everyday coin of Elixy Town.
            </h2>

            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              Elixel is a simple game coin you earn just by playing—no crypto wallet required. Sell
              fresh crops, complete town quests, or craft tools for neighbors, then spend Elixel on
              seeds, workshop upgrades, and home decor.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-outline-variant">
              {ELIXEL_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="bg-canopy-dark/75 border border-moss/40 rounded-lg p-4 flex flex-col gap-1.5 transition-colors duration-state-change hover:border-moss-bright/70"
                >
                  <div className="flex items-center gap-2">
                    <PillarIcon icon={pillar.icon} />
                    <span className="font-title text-title-md text-on-surface">
                      {pillar.title}
                    </span>
                  </div>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {pillar.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
