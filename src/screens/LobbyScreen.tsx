import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  useWindowDimensions,
} from 'react-native';
import { RankBadge } from '../components/RankBadge';
import { PlayerProfile } from '../types/mmr';
import { MmrEngine } from '../services/mmrEngine';
import { GameStudioEngine } from '../services/gameStudioEngine';
import {
  AFRO_ASIAN_WARRIORS,
  WarriorProfile,
} from '../data/afroAsianWarriors';
import {
  AfroAsianFighterRigSvg,
  MotionActionType,
} from '../components/AfroAsianMotionStage';
import {
  DARK_PAGODA_ARENA_BG,
  WARRIOR_PORTRAIT_SOURCES,
} from '../data/assetRegistry';
import { GlyphIcon, GlyphName } from '../components/GlyphIcon';
import { TactilePressable } from '../components/TactilePressable';

interface Props {
  profile: PlayerProfile;
  selectedWarrior: WarriorProfile;
  customWarriorName: string;
  onSelectWarrior: (warrior: WarriorProfile) => void;
  onRandomizeName: () => void;
  onStartSpireRun: () => void;
  onOpenChess: () => void;
  onFindMatch: () => void;
  onOpenDeck: () => void;
  onOpenLeaderboard: () => void;
  onOpenShop: () => void;
  onOpenBattlePass: () => void;
  onOpenGwent: () => void;
  onOpenTurboType: () => void;
}

interface ArcadeGameEntry {
  id: string;
  title: string;
  subtitle: string;
  icon: GlyphName;
  accent: string;
  onLaunch: () => void;
}

export const LobbyScreen: React.FC<Props> = ({
  profile,
  selectedWarrior,
  customWarriorName,
  onSelectWarrior,
  onRandomizeName,
  onStartSpireRun,
  onOpenChess,
  onFindMatch,
  onOpenDeck,
  onOpenLeaderboard,
  onOpenShop,
  onOpenBattlePass,
  onOpenGwent,
  onOpenTurboType,
}) => {
  const { width } = useWindowDimensions();
  const isCompact = width < 768;
  const isDesktopGrid = width >= 900;

  const [previewMotion, setPreviewMotion] = useState<MotionActionType>('idle');
  const [activeMotionLabel, setActiveMotionLabel] = useState<string>(
    selectedWarrior.motions.single_hit.name
  );
  const [hapticsOn, setHapticsOn] = useState(GameStudioEngine.isHapticsEnabled());

  const triggerPreviewMotion = (type: 'single_hit' | 'multi_hit' | 'close_quarters') => {
    setPreviewMotion(type);
    const spec = selectedWarrior.motions[type];
    setActiveMotionLabel(`${spec.name} · ${spec.callout}`);
    if (type === 'single_hit') GameStudioEngine.playSfx('heavy_strike');
    else if (type === 'multi_hit') GameStudioEngine.playSfx('card_strike');
    else GameStudioEngine.playSfx('enemy_attack');

    setTimeout(() => {
      setPreviewMotion('idle');
    }, 750);
  };

  const progress = MmrEngine.getProgressToNextTier(profile.mmr);

  const arcadeGames: ArcadeGameEntry[] = [
    {
      id: 'spire',
      title: 'Crimson Spire',
      subtitle: 'Pagoda deckbuilder · 15 floors',
      icon: 'spire',
      accent: '#C83E4D',
      onLaunch: () => {
        GameStudioEngine.playSfx('power_surge');
        onStartSpireRun();
      },
    },
    {
      id: 'chess',
      title: 'Ten Kingdoms',
      subtitle: 'Ranked & campaign chess',
      icon: 'chess',
      accent: '#58A6FF',
      onLaunch: () => {
        GameStudioEngine.playSfx('button_click');
        onOpenChess();
      },
    },
    {
      id: 'gwent',
      title: 'Iron Gwent',
      subtitle: 'Three-row tavern tactics',
      icon: 'gwent',
      accent: '#D4A359',
      onLaunch: () => {
        GameStudioEngine.playSfx('power_surge');
        onOpenGwent();
      },
    },
    {
      id: 'duel',
      title: 'Rift Duel',
      subtitle: '1v1 ranked mana battler',
      icon: 'duel',
      accent: '#A371F7',
      onLaunch: () => {
        GameStudioEngine.playSfx('button_click');
        onFindMatch();
      },
    },
    {
      id: 'turbo',
      title: 'TurboType',
      subtitle: 'Three-lane typing racer',
      icon: 'turbo',
      accent: '#3FB950',
      onLaunch: () => {
        GameStudioEngine.playSfx('button_click');
        onOpenTurboType();
      },
    },
  ];

  return (
    <View style={styles.screen}>
      {/* Background Dark Pagoda Art */}
      <Image
        source={DARK_PAGODA_ARENA_BG}
        style={styles.bgBackdrop}
        resizeMode="cover"
      />
      <View style={styles.darkVignette} pointerEvents="none" />

      {/* Top Console Header */}
      <View style={styles.topNavBar}>
        <View style={styles.brandBlock}>
          <Text style={styles.brandTitle}>Rift Citadel</Text>
          <Text style={styles.brandSub}>{profile.name}</Text>
        </View>

        <View style={[styles.navTabsRow, isCompact && styles.navTabsRowCompact]}>
          <TouchableOpacity style={styles.navTab} onPress={onOpenDeck}>
            <Text style={styles.navTabText}>Deck</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navTab} onPress={onOpenLeaderboard}>
            <Text style={styles.navTabText}>Ranks</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navTab} onPress={onOpenBattlePass}>
            <Text style={styles.navTabText}>Pass</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navTab} onPress={onOpenShop}>
            <Text style={styles.navTabText}>Shop</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.currencyCluster}>
          <TouchableOpacity
            style={[styles.hapticPill, hapticsOn && styles.hapticPillActive]}
            onPress={() => setHapticsOn(GameStudioEngine.toggleHaptics())}
          >
            <GlyphIcon name="haptics" size={13} color={hapticsOn ? '#3FB950' : '#8B949E'} />
            <Text style={[styles.hapticPillText, !hapticsOn && { color: '#8B949E' }]}>
              Haptics
            </Text>
          </TouchableOpacity>
          <View style={styles.currencyPill}>
            <GlyphIcon name="gold" size={12} color="#D4A359" />
            <Text style={styles.curText}>{profile.gold}</Text>
          </View>
          <View style={styles.currencyPill}>
            <GlyphIcon name="gem" size={12} color="#58A6FF" />
            <Text style={[styles.curText, { color: '#58A6FF' }]}>{profile.gems}</Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.chamberContent} showsVerticalScrollIndicator={false}>
        {/* 5-Game Launcher */}
        <View style={styles.arcadeSection}>
          <View style={styles.arcadeHeaderRow}>
            <Text style={styles.gamesHeading}>Games</Text>
          </View>

          <View style={[styles.arcadeGrid, isDesktopGrid && styles.arcadeGridDesktop]}>
            {arcadeGames.map((game, index) => (
              <TactilePressable
                key={game.id}
                onPress={game.onLaunch}
                containerStyle={
                  isDesktopGrid
                    ? styles.arcadeCardWrapDesktop
                    : index === 0
                    ? styles.arcadeCardWrapFeaturedMobile
                    : styles.arcadeCardWrapMobile
                }
                style={styles.arcadeCard}
              >
                <View
                  style={[
                    styles.arcadeIconBox,
                    {
                      backgroundColor: `${game.accent}18`,
                      borderColor: `${game.accent}44`,
                    },
                  ]}
                >
                  <GlyphIcon name={game.icon} size={17} color={game.accent} />
                </View>
                <View style={styles.arcadeCardBody}>
                  <Text style={styles.arcadeCardTitle} numberOfLines={1}>
                    {game.title}
                  </Text>
                  <Text style={styles.arcadeCardSub} numberOfLines={1}>
                    {game.subtitle}
                  </Text>
                </View>
                <Text style={[styles.arcadeLaunchLabel, { color: game.accent }]}>Play</Text>
              </TactilePressable>
            ))}
          </View>
        </View>

        {/* Warrior Showcase & Crimson Spire Prep */}
        <View style={[styles.chamberGrid, isCompact && styles.chamberGridCompact]}>
          {/* Left Column: Warrior Roster */}
          <View style={[styles.leftRosterCol, isCompact && styles.fullWidthCol]}>
            <Text style={styles.sectionHeader}>Active Warrior</Text>

            {AFRO_ASIAN_WARRIORS.map(w => {
              const isSelected = w.id === selectedWarrior.id;
              return (
                <TouchableOpacity
                  key={w.id}
                  activeOpacity={0.85}
                  onPress={() => {
                    GameStudioEngine.playSfx('button_click');
                    onSelectWarrior(w);
                    setActiveMotionLabel(w.motions.single_hit.name);
                  }}
                  style={[
                    styles.rosterCard,
                    isSelected && {
                      borderColor: w.primaryColor,
                      backgroundColor: '#161B22',
                    },
                  ]}
                >
                  <Image
                    source={WARRIOR_PORTRAIT_SOURCES[w.id]}
                    style={[
                      styles.rosterThumb,
                      isSelected && { borderColor: w.primaryColor },
                    ]}
                  />
                  <View style={styles.rosterTextCol}>
                    <Text
                      numberOfLines={1}
                      style={[styles.rosterName, isSelected && { color: '#F0F6FC' }]}
                    >
                      {isSelected ? customWarriorName : w.name}
                    </Text>
                    <Text numberOfLines={1} style={[styles.rosterWeapon, { color: w.accentColor }]}>
                      {w.weaponName}
                    </Text>
                    <Text numberOfLines={1} style={styles.rosterStyle}>
                      {w.hp} VIT · {w.starterRelic.name}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              style={styles.randomizeBtn}
              onPress={() => {
                GameStudioEngine.playSfx('card_lift');
                onRandomizeName();
              }}
            >
              <GlyphIcon name="dice" size={14} color="#D4A359" />
              <Text style={styles.randomizeBtnText}>Roll Name</Text>
            </TouchableOpacity>

            <View style={styles.mmrMiniCard}>
              <View style={styles.mmrMiniHeader}>
                <View>
                  <Text style={styles.mmrMiniLabel}>Rating</Text>
                  <Text style={styles.mmrMiniVal}>{profile.mmr} MMR</Text>
                </View>
                <RankBadge mmr={profile.mmr} size="small" />
              </View>
              <View style={styles.mmrTrack}>
                <View style={[styles.mmrFill, { width: `${progress.percent}%` }]} />
              </View>
            </View>
          </View>

          {/* Center Column: Hero Showcase & Stance Drills */}
          <View style={[styles.centerShowcaseCol, isCompact && styles.fullWidthCol]}>
            <View
              style={[
                styles.heroShowcaseFrame,
                isCompact && styles.heroShowcaseFrameCompact,
                { borderColor: selectedWarrior.primaryColor },
              ]}
            >
              <Image
                source={WARRIOR_PORTRAIT_SOURCES[selectedWarrior.id]}
                style={styles.heroFullPortrait}
                resizeMode="cover"
              />

              {previewMotion !== 'idle' && (
                <View style={styles.liveRigCorner}>
                  <AfroAsianFighterRigSvg
                    warriorId={selectedWarrior.id}
                    motionType={previewMotion}
                    size={isCompact ? 98 : 122}
                  />
                </View>
              )}

              <View style={styles.showcaseBottomOverlay}>
                <Text style={[styles.showcaseHeritage, { color: selectedWarrior.accentColor }]}>
                  {selectedWarrior.heritage}
                </Text>
                <Text style={styles.showcaseHeroName}>{customWarriorName}</Text>
                <Text style={styles.showcaseEpithet}>{selectedWarrior.title}</Text>

                <View style={styles.motionPreviewPill}>
                  <GlyphIcon name="bolt" size={11} color="#D4A359" />
                  <Text style={styles.motionPreviewText}>{activeMotionLabel}</Text>
                </View>
              </View>
            </View>

            <View style={styles.motionTesterRow}>
              <TouchableOpacity
                style={styles.motionTestBtn}
                onPress={() => triggerPreviewMotion('single_hit')}
              >
                <Text style={[styles.motionTestTag, { color: '#C83E4D' }]}>Strike</Text>
                <Text numberOfLines={1} style={styles.motionTestName}>
                  {selectedWarrior.motions.single_hit.name}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.motionTestBtn}
                onPress={() => triggerPreviewMotion('multi_hit')}
              >
                <Text style={[styles.motionTestTag, { color: '#A371F7' }]}>
                  Flurry ({selectedWarrior.motions.multi_hit.hitCount}x)
                </Text>
                <Text numberOfLines={1} style={styles.motionTestName}>
                  {selectedWarrior.motions.multi_hit.name}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.motionTestBtn}
                onPress={() => triggerPreviewMotion('close_quarters')}
              >
                <Text style={[styles.motionTestTag, { color: '#D4A359' }]}>Close Range</Text>
                <Text numberOfLines={1} style={styles.motionTestName}>
                  {selectedWarrior.motions.close_quarters.name}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Right Column: Armament, Relic & Primary CTA */}
          <View style={[styles.rightDetailsCol, isCompact && styles.fullWidthCol]}>
            <View style={styles.inspectorCard}>
              <Text style={styles.inspectorHeader}>Armament</Text>
              <View style={styles.weaponTitleRow}>
                <GlyphIcon name="sword" size={15} color={selectedWarrior.accentColor} />
                <Text style={[styles.weaponTitle, { color: selectedWarrior.accentColor }]}>
                  {selectedWarrior.weaponName}
                </Text>
              </View>
              <Text style={styles.weaponDesc}>{selectedWarrior.weaponDescription}</Text>

              <View style={styles.divider} />

              <Text style={styles.inspectorHeader}>Starting Relic</Text>
              <View style={styles.relicRow}>
                <View style={styles.relicIconBox}>
                  <GlyphIcon name="crown" size={16} color="#D4A359" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.relicName}>{selectedWarrior.starterRelic.name}</Text>
                  <Text style={styles.relicDesc}>{selectedWarrior.starterRelic.description}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <Text style={styles.inspectorHeader}>Background</Text>
              <Text style={styles.loreParagraph}>{selectedWarrior.lore}</Text>

              <View style={styles.motionBreakdownBox}>
                <Text style={styles.motionBreakdownTitle}>Combat Stances</Text>
                <Text style={styles.motionBullet}>
                  • <Text style={{ color: '#FDA4AF', fontWeight: '700' }}>Strike:</Text>{' '}
                  {selectedWarrior.motions.single_hit.description}
                </Text>
                <Text style={styles.motionBullet}>
                  • <Text style={{ color: '#D2A8FF', fontWeight: '700' }}>Flurry:</Text>{' '}
                  {selectedWarrior.motions.multi_hit.description}
                </Text>
                <Text style={styles.motionBullet}>
                  • <Text style={{ color: '#D4A359', fontWeight: '700' }}>Close Range:</Text>{' '}
                  {selectedWarrior.motions.close_quarters.description}
                </Text>
              </View>
            </View>

            <TactilePressable
              containerStyle={{ width: '100%' }}
              style={styles.launchSpireBtn}
              onPress={() => {
                GameStudioEngine.playSfx('power_surge');
                onStartSpireRun();
              }}
            >
              <View style={styles.ctaTitleRow}>
                <GlyphIcon name="spire" size={16} color="#FFFFFF" />
                <Text style={styles.launchSpireTitle}>Start Crimson Spire</Text>
              </View>
              <Text style={styles.launchSpireSub}>
                {customWarriorName} · 15 Floors
              </Text>
            </TactilePressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#090D16',
  },
  bgBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.22,
  },
  darkVignette: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(9, 13, 22, 0.78)',
  },
  topNavBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#0D1117',
    borderBottomWidth: 1,
    borderBottomColor: '#30363D',
    flexWrap: 'wrap',
    gap: 10,
  },
  brandBlock: {
    marginRight: 8,
  },
  brandTitle: {
    color: '#F0F6FC',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  brandSub: {
    color: '#8B949E',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 1,
  },
  navTabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  navTabsRowCompact: {
    width: '100%',
  },
  navTab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    minHeight: 34,
    justifyContent: 'center',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#30363D',
    backgroundColor: '#161B22',
  },
  navTabText: {
    color: '#C9D1D9',
    fontSize: 12,
    fontWeight: '600',
  },
  currencyCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hapticPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    minHeight: 34,
  },
  hapticPillActive: {
    borderColor: '#30363D',
  },
  hapticPillText: {
    color: '#F0F6FC',
    fontSize: 11,
    fontWeight: '600',
  },
  currencyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 6,
    minHeight: 34,
  },
  curText: {
    color: '#D4A359',
    fontSize: 11.5,
    fontWeight: '700',
  },
  chamberContent: {
    padding: 16,
    gap: 16,
  },
  arcadeSection: {
    backgroundColor: '#0D1117',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#30363D',
    padding: 12,
  },
  arcadeHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  gamesHeading: {
    color: '#F0F6FC',
    fontSize: 13,
    fontWeight: '700',
  },
  arcadeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  arcadeGridDesktop: {
    flexWrap: 'nowrap',
  },
  arcadeCardWrapDesktop: {
    flex: 1,
    minWidth: 0,
  },
  arcadeCardWrapFeaturedMobile: {
    width: '100%',
  },
  arcadeCardWrapMobile: {
    width: '48%',
    flexGrow: 1,
  },
  arcadeCard: {
    width: '100%',
    backgroundColor: '#161B22',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#30363D',
    borderTopColor: 'rgba(255, 255, 255, 0.09)',
    padding: 12,
    minHeight: 108,
    justifyContent: 'space-between',
  },
  arcadeIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  arcadeCardBody: {
    flex: 1,
  },
  arcadeCardTitle: {
    color: '#F0F6FC',
    fontSize: 13.5,
    fontWeight: '700',
  },
  arcadeCardSub: {
    color: '#8B949E',
    fontSize: 11,
    lineHeight: 15,
    marginTop: 2,
  },
  arcadeLaunchLabel: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 8,
  },
  chamberGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    justifyContent: 'space-between',
  },
  chamberGridCompact: {
    flexDirection: 'column',
  },
  leftRosterCol: {
    flexGrow: 1,
    flexBasis: 250,
    maxWidth: 320,
    gap: 8,
  },
  centerShowcaseCol: {
    flexGrow: 2,
    flexBasis: 340,
    alignItems: 'center',
  },
  rightDetailsCol: {
    flexGrow: 1,
    flexBasis: 280,
    maxWidth: 360,
    justifyContent: 'space-between',
    gap: 10,
  },
  fullWidthCol: {
    width: '100%',
    maxWidth: '100%',
    flexBasis: 'auto',
  },
  sectionHeader: {
    color: '#F0F6FC',
    fontSize: 12.5,
    fontWeight: '700',
  },
  rosterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0D1117',
    borderRadius: 8,
    padding: 8,
    minHeight: 62,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  rosterThumb: {
    width: 48,
    height: 48,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#30363D',
    marginRight: 10,
  },
  rosterTextCol: {
    flex: 1,
  },
  rosterName: {
    color: '#F0F6FC',
    fontSize: 13,
    fontWeight: '700',
  },
  rosterWeapon: {
    fontSize: 10.5,
    fontWeight: '600',
    marginTop: 1,
  },
  rosterStyle: {
    color: '#8B949E',
    fontSize: 10,
    marginTop: 2,
  },
  randomizeBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
    borderRadius: 8,
    paddingVertical: 10,
    minHeight: 40,
    alignItems: 'center',
    marginTop: 2,
  },
  randomizeBtnText: {
    color: '#D4A359',
    fontSize: 12,
    fontWeight: '700',
  },
  mmrMiniCard: {
    backgroundColor: '#0D1117',
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#30363D',
    marginTop: 4,
  },
  mmrMiniHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  mmrMiniLabel: {
    color: '#8B949E',
    fontSize: 10.5,
    fontWeight: '600',
  },
  mmrMiniVal: {
    color: '#F0F6FC',
    fontSize: 13.5,
    fontWeight: '700',
  },
  mmrTrack: {
    height: 5,
    backgroundColor: '#161B22',
    borderRadius: 3,
    overflow: 'hidden',
  },
  mmrFill: {
    height: '100%',
    backgroundColor: '#C83E4D',
  },
  heroShowcaseFrame: {
    width: '100%',
    height: 360,
    borderRadius: 10,
    borderWidth: 1,
    backgroundColor: '#090D16',
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  heroShowcaseFrameCompact: {
    height: 300,
  },
  heroFullPortrait: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  liveRigCorner: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(9, 13, 22, 0.88)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#30363D',
    padding: 4,
  },
  showcaseBottomOverlay: {
    backgroundColor: 'rgba(9, 13, 22, 0.88)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#30363D',
  },
  showcaseHeritage: {
    fontSize: 10.5,
    fontWeight: '700',
  },
  showcaseHeroName: {
    color: '#F0F6FC',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 1,
  },
  showcaseEpithet: {
    color: '#8B949E',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  motionPreviewPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  motionPreviewText: {
    color: '#F0F6FC',
    fontSize: 11,
    fontWeight: '600',
  },
  motionTesterRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 8,
    marginTop: 10,
  },
  motionTestBtn: {
    flex: 1,
    backgroundColor: '#161B22',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#30363D',
    paddingVertical: 10,
    paddingHorizontal: 8,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  motionTestTag: {
    color: '#C83E4D',
    fontSize: 10,
    fontWeight: '700',
  },
  motionTestName: {
    color: '#F0F6FC',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  inspectorCard: {
    backgroundColor: '#0D1117',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  inspectorHeader: {
    color: '#8B949E',
    fontSize: 10.5,
    fontWeight: '700',
    marginBottom: 4,
  },
  weaponTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  weaponTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  weaponDesc: {
    color: '#C9D1D9',
    fontSize: 11.5,
    lineHeight: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#21262D',
    marginVertical: 10,
  },
  relicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  relicIconBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  relicName: {
    color: '#D4A359',
    fontSize: 12,
    fontWeight: '700',
  },
  relicDesc: {
    color: '#C9D1D9',
    fontSize: 11,
  },
  loreParagraph: {
    color: '#8B949E',
    fontSize: 11,
    lineHeight: 16,
    marginBottom: 10,
  },
  motionBreakdownBox: {
    backgroundColor: '#161B22',
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: '#21262D',
    gap: 4,
  },
  motionBreakdownTitle: {
    color: '#D4A359',
    fontSize: 10.5,
    fontWeight: '700',
    marginBottom: 2,
  },
  motionBullet: {
    color: '#C9D1D9',
    fontSize: 10.5,
    lineHeight: 15,
  },
  launchSpireBtn: {
    backgroundColor: '#C83E4D',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    minHeight: 52,
    borderWidth: 1,
    borderColor: '#E15A68',
    borderTopColor: '#F43F5E',
    alignItems: 'center',
  },
  ctaTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  launchSpireTitle: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '800',
  },
  launchSpireSub: {
    color: '#FFE4E6',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
});
