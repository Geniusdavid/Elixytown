import { Calendar, Castle, MessageSquareText, Users } from 'lucide-react';
import { LORE_HIGHLIGHTS, MEDIA_ASSETS, type LoreHighlight } from '../data/elixyData';
import { ResilientImage } from './ResilientImage';

function LoreIcon({ icon }: { icon: LoreHighlight['icon'] }) {
  const iconClass = 'w-5 h-5 text-lava-soft shrink-0';
  switch (icon) {
    case 'message':
      return <MessageSquareText className={iconClass} aria-hidden="true" />;
    case 'castle':
      return <Castle className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={iconClass} aria-hidden="true" />;
  }
}

export function LoreSection() {
  return (
    <section
      id="lore"
      className="py-16 lg:py-24 bg-[#1D2B21] border-b border-outline-variant"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <figure className="game-card-canopy rounded-xl p-4 sm:p-5 flex flex-col gap-4">
            <div className="overflow-hidden rounded-lg bg-fur-ink border border-moss/45 aspect-[4/3]">
              <ResilientImage
                src={MEDIA_ASSETS.wildwoodScene}
                alt="Overgrown ancient ruins along a forgotten forest trade road in Elixy Town"
                fallbackLabel="Abandoned Ruins & Wild Frontiers"
                className="w-full h-full object-cover block"
              />
            </div>
            <figcaption className="flex flex-col gap-2 px-1">
              <div className="flex items-center justify-between gap-3">
                <span className="font-title text-title-lg text-on-surface">
                  Forgotten Trade Roads
                </span>
                <span className="font-label text-label-sm text-lava-soft uppercase tracking-wider shrink-0">
                  World Lore
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                Faded trade paths and overgrown ruins wait beyond the town gates for settlers ready
                to reconnect the realm.
              </p>
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <span className="font-label text-label-md text-lava-soft uppercase tracking-wider">
            Lore &amp; Worldbuilding
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Reconnect a forgotten world.
          </h2>
          <p className="font-body text-body-lg text-on-surface/95 text-pretty max-w-prose">
            Once, thriving settlements depended on one another across open trade roads. Over time,
            those routes faded—outposts were abandoned and wild frontiers grew over.
          </p>
          <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
            You arrive as a new settler with total freedom. Uncover the world&apos;s past through
            NPC stories, abandoned ruins, exploration quests, and community projects that physically
            rebuild the realm.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-outline-variant">
            {LORE_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="game-card-canopy rounded-lg p-4 flex items-start gap-3.5 transition-colors duration-state-change hover:border-moss-bright/60"
              >
                <span className="w-10 h-10 rounded-md bg-canopy border border-moss/45 flex items-center justify-center shrink-0">
                  <LoreIcon icon={item.icon} />
                </span>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-title text-title-md text-on-surface">
                    {item.title}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {item.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
