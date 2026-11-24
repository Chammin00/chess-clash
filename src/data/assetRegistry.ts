import { ImageSourcePropType } from 'react-native';
import { WarriorArchetypeId } from './afroAsianWarriors';

/**
 * Bundled cross-platform image asset registry.
 * Uses static Metro require() calls so assets resolve identically on iOS, Android, and Web.
 */
export const DARK_PAGODA_ARENA_BG: ImageSourcePropType = require('../../assets/warriors/dark_pagoda_arena.png');

export const WARRIOR_PORTRAIT_SOURCES: Record<WarriorArchetypeId, ImageSourcePropType> = {
  odachi_vanguard: require('../../assets/warriors/warrior_odachi.png'),
  kodachi_phantom: require('../../assets/warriors/warrior_kodachi.png'),
  nunchaku_dragon: require('../../assets/warriors/warrior_nunchaku.png'),
  kusarigama_mystic: require('../../assets/warriors/warrior_kusarigama.png'),
};

const GWENT_DRAGON_HERO: ImageSourcePropType = require('../../assets/gwent/card_hayabusa_dragon_hero.png');

export const GWENT_ART_SOURCES: Record<string, ImageSourcePropType> = {
  '/assets/gwent/card_hayabusa_dragon_hero.png': GWENT_DRAGON_HERO,
  '/assets/gwent/card_hayabusa_falcon_vanguard.png': require('../../assets/gwent/card_hayabusa_falcon_vanguard.png'),
  '/assets/gwent/card_hayabusa_shadow_spy.png': require('../../assets/gwent/card_hayabusa_shadow_spy.png'),
  '/assets/gwent/card_hayabusa_ninpo_adept.png': require('../../assets/gwent/card_hayabusa_ninpo_adept.png'),
  '/assets/gwent/card_hayabusa_shuriken_sniper.png': require('../../assets/gwent/card_hayabusa_shuriken_sniper.png'),
  '/assets/gwent/card_hayabusa_kusarigama.png': require('../../assets/gwent/card_hayabusa_kusarigama.png'),
  '/assets/gwent/card_hayabusa_medic.png': require('../../assets/gwent/card_hayabusa_medic.png'),
  '/assets/gwent/card_hayabusa_siege_artillery.png': require('../../assets/gwent/card_hayabusa_siege_artillery.png'),
  '/assets/gwent/card_hayabusa_eclipse_kensei.png': require('../../assets/gwent/card_hayabusa_eclipse_kensei.png'),
  '/assets/gwent/card_hayabusa_shadow_clone.png': require('../../assets/gwent/card_hayabusa_shadow_clone.png'),
};

export function resolveGwentArt(artUrl: string): ImageSourcePropType {
  return GWENT_ART_SOURCES[artUrl] || GWENT_DRAGON_HERO;
}
