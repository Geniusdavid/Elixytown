import elixelGameCoinImg from '../assets/images/elixel_game_coin_1796654146586.jpg';
import heroVillageImg from '../assets/images/elixy_hero_village_1796654143679.jpg';
import reelGreenfieldImg from '../assets/images/reel_greenfield_farming_1796654145697.jpg';
import harborBayImg from '../assets/images/region_harbor_bay_1796654145302.jpg';
import stonehillForgeImg from '../assets/images/region_stonehill_forge_1796654145905.jpg';
import wildwoodForestImg from '../assets/images/region_wildwood_forest_1796654146177.jpg';
import settlerHeadImg from '../assets/images/settler_head_icon_1796654167269.jpg';

export interface NavLinkItem {
  id: 'trailer' | 'lore' | 'regions' | 'elixel';
  label: string;
  href: string;
}

export interface GameSpecItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'globe' | 'users' | 'grid' | 'coins';
}

export interface ReelScene {
  id: string;
  indexLabel: string;
  shortLabel: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface CoreFeature {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: 'users' | 'sprout' | 'hammer' | 'package';
}

export interface LoreHighlight {
  id: string;
  title: string;
  description: string;
  icon: 'message' | 'castle' | 'users' | 'calendar';
}

export type RegionId = 'greenfield' | 'wildwood' | 'harbor-bay' | 'stonehill';

export interface RegionInfo {
  id: RegionId;
  order: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  icon: 'wheat' | 'trees' | 'anchor' | 'hammer';
}

export interface ElixelPillar {
  id: string;
  title: string;
  description: string;
  icon: 'coins' | 'store' | 'shield';
}

export const MEDIA_ASSETS = {
  settlerHead: settlerHeadImg,
  heroKeyArt: heroVillageImg,
  trailerFarming: reelGreenfieldImg,
  wildwoodScene: wildwoodForestImg,
  harborBayScene: harborBayImg,
  stonehillScene: stonehillForgeImg,
  elixelCoin: elixelGameCoinImg,
  settlerCharacter: '/assets/settler-sprite.png',
};

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'trailer', label: 'Gameplay', href: '#trailer' },
  { id: 'lore', label: 'Lore & Hero', href: '#lore' },
  { id: 'regions', label: 'World Map', href: '#regions' },
  { id: 'elixel', label: 'Elixel Coin', href: '#elixel' },
];

export const GAME_SPECS: GameSpecItem[] = [
  {
    id: 'platform',
    title: 'PC Browser',
    subtitle: 'Zero download',
    icon: 'globe',
  },
  {
    id: 'multiplayer',
    title: 'Multiplayer',
    subtitle: 'Shared live towns',
    icon: 'users',
  },
  {
    id: 'art-style',
    title: '2D Pixel Art',
    subtitle: 'Top-down world',
    icon: 'grid',
  },
  {
    id: 'economy',
    title: 'Elixel Coin',
    subtitle: 'Earned in-game',
    icon: 'coins',
  },
];

export const GALLERY_SCENES: ReelScene[] = [
  {
    id: 'scene-1',
    indexLabel: '01',
    shortLabel: 'Greenfield',
    title: '01 · Farming & Crafting in Greenfield',
    description: 'Tend crops, gather resources, and craft gear beside neighbors.',
    image: reelGreenfieldImg,
    alt: 'Crisp 2D pixel art gameplay scene of settlers farming crops and crafting at a wooden bench',
  },
  {
    id: 'scene-2',
    indexLabel: '02',
    shortLabel: 'Wildwood',
    title: '02 · Exploring Wildwood Trails',
    description: 'Forage rare plants, chop timber, and uncover hidden ruins.',
    image: wildwoodForestImg,
    alt: 'Crisp 2D pixel art scene of a settler foraging through dense Wildwood pine trails',
  },
  {
    id: 'scene-3',
    indexLabel: '03',
    shortLabel: 'Harbor Bay',
    title: '03 · Trading at Harbor Bay',
    description: 'Sell harvests for Elixel coins at coastal markets and shops.',
    image: harborBayImg,
    alt: 'Crisp 2D pixel art scene of Harbor Bay coastal trading market and timber piers',
  },
];

export const CORE_FEATURES: CoreFeature[] = [
  {
    id: 'live-towns',
    index: '01',
    title: 'Live Multiplayer Towns',
    description: 'See friends move, farm, and trade in real time across shared rooms.',
    icon: 'users',
  },
  {
    id: 'farming',
    index: '02',
    title: 'Farming & Foraging',
    description: 'Plant seasonal crops on your homestead and gather wild timber and herbs.',
    icon: 'sprout',
  },
  {
    id: 'crafting',
    index: '03',
    title: 'Crafting & Housing',
    description: 'Forge tools, furnish your home, and build workshops with friends.',
    icon: 'hammer',
  },
  {
    id: 'inventory',
    index: '04',
    title: 'Persistent Inventory',
    description: 'Server-authoritative storage keeps every item and coin safe across sessions.',
    icon: 'package',
  },
];

export const LORE_HIGHLIGHTS: LoreHighlight[] = [
  {
    id: 'npc-memories',
    title: 'NPC Memories',
    description: 'Townsfolk share old trade lore.',
    icon: 'message',
  },
  {
    id: 'abandoned-ruins',
    title: 'Abandoned Ruins',
    description: 'Hidden relics in the wilds.',
    icon: 'castle',
  },
  {
    id: 'community-builds',
    title: 'Community Builds',
    description: 'Reconnect settlements together.',
    icon: 'users',
  },
  {
    id: 'world-events',
    title: 'World Events',
    description: 'Seasonal town festivals.',
    icon: 'calendar',
  },
];

export const WORLD_REGIONS: RegionInfo[] = [
  {
    id: 'greenfield',
    order: '01',
    name: 'Greenfield',
    category: 'Starting Settlement',
    description:
      "Every settler's journey starts here. Claim a homestead, plant crops, craft at town benches, and trade goods at the central market.",
    highlights: [
      'Residential homesteads & farming plots',
      'Community marketplace & crafting stations',
      'Starter NPCs & town quests',
    ],
    image: heroVillageImg,
    alt: 'Crisp 2D pixel art view of Greenfield starting settlement',
    icon: 'wheat',
  },
  {
    id: 'wildwood',
    order: '02',
    name: 'Wildwood',
    category: 'Wilderness Region',
    description:
      "Venture past Greenfield's wooden gates into dense pine canopies for rare herbs, timber, wildlife, and ancient forest ruins.",
    highlights: [
      'Rare plants & old-growth timber',
      'Hidden clearings & wildlife',
      'Overgrown ruins & lore discoveries',
    ],
    image: wildwoodForestImg,
    alt: 'Crisp 2D pixel art view of Wildwood forest wilderness',
    icon: 'trees',
  },
  {
    id: 'harbor-bay',
    order: '03',
    name: 'Harbor Bay',
    category: 'Trading Region',
    description:
      'A lively coastal port built for commerce. Fish from timber piers, open a player-run restaurant or shop, and ship goods across regions.',
    highlights: [
      'Coastal fishing & bustling markets',
      'Player-owned restaurants & shops',
      'Shipping & delivery contracts',
    ],
    image: harborBayImg,
    alt: 'Crisp 2D pixel art view of Harbor Bay coastal trading settlement',
    icon: 'anchor',
  },
  {
    id: 'stonehill',
    order: '04',
    name: 'Stonehill',
    category: 'Industrial Region',
    description:
      'Highland quarries and glowing blacksmith forges. Mine stone and metal ores, smelt ingots, and craft heavy construction materials.',
    highlights: [
      'Stone quarries & metal ore veins',
      'Blacksmith workshops & tool forging',
      'Town construction supplies',
    ],
    image: stonehillForgeImg,
    alt: 'Crisp 2D pixel art view of Stonehill mining and blacksmith region',
    icon: 'hammer',
  },
];

export const ELIXEL_PILLARS: ElixelPillar[] = [
  {
    id: 'earn',
    title: 'Earn by Playing',
    description: 'Harvests, quests, and market stalls.',
    icon: 'coins',
  },
  {
    id: 'spend',
    title: 'Spend in Town',
    description: 'Tools, blueprints, and furniture.',
    icon: 'store',
  },
  {
    id: 'free',
    title: 'Optional Elysium',
    description: 'Core game stays 100% free-to-play.',
    icon: 'shield',
  },
];
