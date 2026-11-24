import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { CAMPAIGN_WORLDS } from '../campaign/campaignData';
import { CampaignProgress, CampaignStage, CampaignWorld } from '../campaign/types';
import { CampaignService } from '../campaign/campaignService';
import { GameThemeId } from '../types';
import { THEME_CONFIGS, getKingdomGlyph } from '../themes';
import { GlyphIcon } from '../../components/GlyphIcon';

interface CampaignMapViewProps {
  progress: CampaignProgress;
  selectedWorldId: GameThemeId;
  onSelectWorld: (worldId: GameThemeId) => void;
  onSelectStage: (stage: CampaignStage) => void;
}

export const CampaignMapView: React.FC<CampaignMapViewProps> = ({
  progress,
  selectedWorldId,
  onSelectWorld,
  onSelectStage,
}) => {
  const { width } = useWindowDimensions();
  const currentWorld =
    CAMPAIGN_WORLDS.find((w) => w.id === selectedWorldId) || CAMPAIGN_WORLDS[0];
  const theme = THEME_CONFIGS[currentWorld.id];

  return (
    <View style={styles.container}>
      {/* World Selector Tabs (World 1 to 10) */}
      <View style={styles.worldTabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.worldTabsScroll}
        >
          {CAMPAIGN_WORLDS.map((world) => {
            const isUnlocked = progress.unlockedWorldIds.includes(world.id);
            const isSelected = world.id === selectedWorldId;
            const wTheme = THEME_CONFIGS[world.id];

            return (
              <TouchableOpacity
                key={world.id}
                style={[
                  styles.worldTabPill,
                  isSelected && styles.worldTabPillSelected,
                  !isUnlocked && styles.worldTabPillLocked,
                ]}
                disabled={!isUnlocked}
                onPress={() => onSelectWorld(world.id)}
              >
                <GlyphIcon
                  name={getKingdomGlyph(world.id)}
                  size={13}
                  color={isSelected ? '#FFFFFF' : wTheme?.highlightColor || '#8B949E'}
                />
                <Text
                  style={[
                    styles.worldTabName,
                    isSelected && styles.worldTabNameSelected,
                    !isUnlocked && styles.worldTabNameLocked,
                  ]}
                >
                  W{world.worldNumber}
                </Text>
                {!isUnlocked && <GlyphIcon name="lock" size={11} color="#6E7681" />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* World Map Canvas */}
      <View style={[styles.mapBoard, { borderTopWidth: 2, borderTopColor: theme.primaryColor }]}>
        {/* World Header Banner */}
        <View style={styles.worldHeaderBar}>
          <View style={styles.worldHeaderLeft}>
            <View style={styles.worldIconSocket}>
              <GlyphIcon
                name={getKingdomGlyph(currentWorld.id)}
                size={20}
                color={theme.highlightColor || theme.primaryColor}
              />
            </View>
            <View>
              <Text style={styles.worldHeaderTitle}>{currentWorld.name}</Text>
              <Text style={styles.worldHeaderTagline}>{currentWorld.tagline}</Text>
            </View>
          </View>
          <View style={styles.worldStarsBox}>
            <GlyphIcon name="star" size={12} color="#D4A359" />
            <Text style={styles.starTotalText}>
              {currentWorld.stages.reduce(
                (sum, s) => sum + (progress.stageStars[s.id] || 0),
                0
              )}
              /{currentWorld.stages.length * 3}
            </Text>
          </View>
        </View>

        {/* Winding Stage Path */}
        <View style={styles.stagePathContainer}>
          {currentWorld.stages.map((stage, idx) => {
            const isUnlocked = CampaignService.isStageUnlocked(stage.id, progress);
            const isCleared = progress.clearedStageIds.includes(stage.id);
            const stars = progress.stageStars[stage.id] || 0;
            const isBoss = stage.type === 'boss';
            const isTreasure = stage.type === 'treasure';

            return (
              <View key={stage.id} style={styles.stageNodeWrapper}>
                {/* Connecting Path Line */}
                {idx > 0 && (
                  <View
                    style={[
                      styles.pathLine,
                      isUnlocked ? styles.pathLineUnlocked : styles.pathLineLocked,
                    ]}
                  />
                )}

                {/* Stage Node Button */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  disabled={!isUnlocked}
                  style={[
                    styles.stageNode,
                    isBoss && styles.bossStageNode,
                    isTreasure && styles.treasureStageNode,
                    isCleared && styles.clearedStageNode,
                    !isUnlocked && styles.lockedStageNode,
                    isUnlocked && !isCleared && styles.currentStageNode,
                  ]}
                  onPress={() => onSelectStage(stage)}
                >
                  {/* Node Icon */}
                  {isBoss ? (
                    <GlyphIcon name="crown" size={20} color="#F8FAFC" />
                  ) : isTreasure ? (
                    <GlyphIcon name="gem" size={18} color="#F8FAFC" />
                  ) : (
                    <Text style={styles.stageNumberText}>{stage.stageNumber}</Text>
                  )}

                  {/* Lock Indicator */}
                  {!isUnlocked && (
                    <View style={styles.nodeLockBadge}>
                      <GlyphIcon name="lock" size={10} color="#8B949E" />
                    </View>
                  )}
                </TouchableOpacity>

                {/* Stage Stars & Title Label */}
                <View style={styles.stageInfoBox}>
                  <Text style={styles.stageTitleText} numberOfLines={1}>
                    {stage.title}
                  </Text>
                  {isUnlocked && (
                    <View style={styles.starsRow}>
                      {[1, 2, 3].map((starIdx) => (
                        <GlyphIcon
                          key={starIdx}
                          name="star"
                          size={10}
                          color={starIdx <= stars ? '#D4A359' : '#30363D'}
                        />
                      ))}
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  worldTabsContainer: {
    marginBottom: 12,
  },
  worldTabsScroll: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    gap: 8,
  },
  worldTabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161B22',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#30363D',
    gap: 6,
  },
  worldTabPillSelected: {
    backgroundColor: '#1F6FEB',
    borderColor: '#58A6FF',
  },
  worldTabPillLocked: {
    opacity: 0.5,
    borderColor: '#21262D',
  },
  worldTabName: {
    color: '#8B949E',
    fontSize: 12,
    fontWeight: '700',
  },
  worldTabNameSelected: {
    color: '#FFFFFF',
  },
  worldTabNameLocked: {
    color: '#6E7681',
  },
  mapBoard: {
    backgroundColor: '#161B22',
    marginHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#30363D',
    overflow: 'hidden',
  },
  worldHeaderBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0D1117',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#21262D',
  },
  worldHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  worldIconSocket: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  worldHeaderTitle: {
    color: '#F0F6FC',
    fontSize: 14.5,
    fontWeight: '700',
  },
  worldHeaderTagline: {
    color: '#8B949E',
    fontSize: 11,
    fontWeight: '500',
  },
  worldStarsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#161B22',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  starTotalText: {
    color: '#D4A359',
    fontSize: 12,
    fontWeight: '700',
  },
  stagePathContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 14,
  },
  stageNodeWrapper: {
    alignItems: 'center',
    position: 'relative',
    flex: 1,
  },
  pathLine: {
    position: 'absolute',
    top: 24,
    left: -28,
    right: 28,
    height: 4,
    zIndex: -1,
  },
  pathLineUnlocked: {
    backgroundColor: '#F59E0B',
  },
  pathLineLocked: {
    backgroundColor: '#334155',
  },
  stageNode: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#475569',
    position: 'relative',
  },
  clearedStageNode: {
    backgroundColor: '#059669',
    borderColor: '#34D399',
  },
  currentStageNode: {
    backgroundColor: '#D97706',
    borderColor: '#FDE047',
    shadowColor: '#FBBF24',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 6,
  },
  lockedStageNode: {
    backgroundColor: '#0F172A',
    borderColor: '#334155',
    opacity: 0.6,
  },
  bossStageNode: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#7F1D1D',
    borderColor: '#EF4444',
  },
  treasureStageNode: {
    backgroundColor: '#581C87',
    borderColor: '#C084FC',
  },
  stageNumberText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  bossNodeIcon: {
    fontSize: 26,
  },
  treasureNodeIcon: {
    fontSize: 24,
  },
  nodeLockBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 2,
  },
  nodeLockText: {
    fontSize: 10,
  },
  stageInfoBox: {
    alignItems: 'center',
    marginTop: 8,
  },
  stageTitleText: {
    color: '#E2E8F0',
    fontSize: 10,
    fontWeight: '800',
    textAlign: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 3,
    marginTop: 4,
  },
});
