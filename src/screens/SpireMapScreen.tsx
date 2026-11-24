import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { MapNode, SpireRunState } from '../types/spire';
import { SpireMapNodeVector } from '../components/SpireVectorArt';
import { GameStudioEngine } from '../services/gameStudioEngine';
import { GlyphIcon } from '../components/GlyphIcon';

interface Props {
  runState: SpireRunState;
  onSelectNode: (node: MapNode) => void;
  onOpenDeck: () => void;
  onAbandonRun: () => void;
}

export const SpireMapScreen: React.FC<Props> = ({
  runState,
  onSelectNode,
  onOpenDeck,
  onAbandonRun,
}) => {
  const { hero, floor, map } = runState;

  const getNodeTitle = (type: MapNode['type']) => {
    switch (type) {
      case 'monster': return 'Battle';
      case 'elite': return 'Elite';
      case 'rest': return 'Shrine';
      case 'shop': return 'Merchant';
      case 'event': return 'Event';
      case 'boss': return 'Boss';
      default: return 'Room';
    }
  };

  return (
    <View style={styles.container}>
      {/* Top HUD */}
      <View style={styles.topHud}>
        <View style={styles.hudStat}>
          <GlyphIcon name="heart" size={14} color="#C83E4D" style={styles.hudEmoji} />
          <Text style={styles.hudValue}>{hero.hp}/{hero.maxHp}</Text>
        </View>

        <View style={styles.hudStat}>
          <GlyphIcon name="gold" size={14} color="#D4A359" style={styles.hudEmoji} />
          <Text style={styles.hudValue}>{hero.gold} Gold</Text>
        </View>

        <TouchableOpacity style={styles.hudBtn} onPress={onOpenDeck}>
          <GlyphIcon name="deck" size={14} color="#D4A359" style={styles.hudEmoji} />
          <Text style={styles.hudValue}>{hero.deck.length} Cards</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.surrenderBtn} onPress={onAbandonRun} accessibilityLabel="Abandon run">
          <GlyphIcon name="flag" size={16} color="#8B949E" />
        </TouchableOpacity>
      </View>

      {/* Map Header */}
      <View style={styles.mapHeader}>
        <Text style={styles.mapTitle}>Crimson Spire</Text>
        <Text style={styles.floorSub}>Floor {floor} of 15</Text>
      </View>

      {/* Scrollable Waypoints */}
      <ScrollView
        contentContainerStyle={styles.mapScroll}
        showsVerticalScrollIndicator={false}
      >
        {[...map].reverse().map(floorRow => {
          const rowFloor = floorRow[0].floor;
          const isCurrentFloor = rowFloor === floor;

          return (
            <View key={'floor_' + rowFloor} style={styles.floorRow}>
              {/* Floor Badge */}
              <View style={[styles.floorNumBadge, isCurrentFloor && styles.floorNumBadgeActive]}>
                <Text style={[styles.floorNumText, isCurrentFloor && { color: '#F0F6FC' }]}>
                  F{rowFloor}
                </Text>
              </View>

              {/* Floor Nodes */}
              <View style={styles.nodesRow}>
                {floorRow.map(node => {
                  const isCurrent = runState.currentNodeId === node.id;
                  const isAccessible = node.accessible;

                  return (
                    <TouchableOpacity
                      key={node.id}
                      disabled={!isAccessible}
                      onPress={() => {
                        GameStudioEngine.playSfx('button_click');
                        onSelectNode(node);
                      }}
                      style={[
                        styles.nodeBtn,
                        node.visited && styles.nodeVisited,
                        isCurrent && styles.nodeCurrent,
                        isAccessible && styles.nodeAccessible,
                      ]}
                    >
                      <SpireMapNodeVector
                        type={node.type}
                        size={24}
                        active={isAccessible || isCurrent}
                      />
                      <Text style={styles.nodeLabel}>{getNodeTitle(node.type)}</Text>
                      {isAccessible && <View style={styles.pulseIndicator} />}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Bottom Hint */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomHintRow}>
          <GlyphIcon name="spire" size={12} color="#D4A359" />
          <Text style={styles.bottomHint}>
            Select an illuminated floor node to advance
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090D16',
  },
  topHud: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0D1117',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#21262D',
  },
  hudStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hudEmoji: {
    marginRight: 5,
  },
  hudValue: {
    color: '#F0F6FC',
    fontSize: 12,
    fontWeight: '700',
  },
  hudBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161B22',
    paddingHorizontal: 10,
    paddingVertical: 6,
    minHeight: 36,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  surrenderBtn: {
    padding: 8,
    minWidth: 36,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomHintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  mapHeader: {
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#21262D',
    backgroundColor: '#0D1117',
  },
  mapTitle: {
    color: '#F0F6FC',
    fontSize: 15,
    fontWeight: '800',
  },
  floorSub: {
    color: '#8B949E',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  mapScroll: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    gap: 14,
  },
  floorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  floorNumBadge: {
    width: 36,
    height: 26,
    borderRadius: 6,
    backgroundColor: '#0D1117',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#21262D',
  },
  floorNumBadgeActive: {
    borderColor: '#C83E4D',
    backgroundColor: 'rgba(200, 62, 77, 0.25)',
  },
  floorNumText: {
    color: '#8B949E',
    fontSize: 10,
    fontWeight: '700',
  },
  nodesRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginLeft: 12,
  },
  nodeBtn: {
    width: 70,
    height: 62,
    borderRadius: 10,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
  },
  nodeVisited: {
    opacity: 0.35,
  },
  nodeCurrent: {
    borderColor: '#C83E4D',
    backgroundColor: 'rgba(200, 62, 77, 0.16)',
    borderWidth: 1.5,
  },
  nodeAccessible: {
    borderColor: '#D4A359',
    borderWidth: 1.5,
    backgroundColor: 'rgba(212, 163, 89, 0.14)',
  },
  nodeLabel: {
    color: '#F0F6FC',
    fontSize: 9.5,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 2,
  },
  pulseIndicator: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D4A359',
  },
  bottomBar: {
    backgroundColor: '#0D1117',
    paddingVertical: 10,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#21262D',
  },
  bottomHint: {
    color: '#8B949E',
    fontSize: 11,
    fontWeight: '600',
  },
});
