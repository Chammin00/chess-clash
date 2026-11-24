import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { CampaignProgress, CampaignStage } from '../campaign/types';
import { CampaignService } from '../campaign/campaignService';
import { CampaignMapView } from '../components/CampaignMapView';
import { CampaignStageModal } from '../components/CampaignStageModal';
import { CampaignShopModal } from '../components/CampaignShopModal';
import { GameThemeId } from '../types';
import { GlyphIcon } from '../../components/GlyphIcon';

interface CampaignWorldMapScreenProps {
  onStartStageBattle: (stage: CampaignStage, worldId: GameThemeId) => void;
  onBack: () => void;
}

export const CampaignWorldMapScreen: React.FC<CampaignWorldMapScreenProps> = ({
  onStartStageBattle,
  onBack,
}) => {
  const [progress, setProgress] = useState<CampaignProgress | null>(null);
  const [selectedWorldId, setSelectedWorldId] = useState<GameThemeId>('ninjas');
  const [selectedStage, setSelectedStage] = useState<CampaignStage | null>(null);
  const [showShop, setShowShop] = useState(false);

  useEffect(() => {
    async function loadData() {
      const p = await CampaignService.loadProgress();
      setProgress(p);
      setSelectedWorldId(p.currentWorld || 'ninjas');
    }
    loadData();
  }, []);

  if (!progress) return null;

  const totalStars = CampaignService.getTotalStars(progress);

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <GlyphIcon name="back" size={14} color="#8B949E" />
          <Text style={styles.backBtnText}>Ten Kingdoms</Text>
        </TouchableOpacity>

        <View style={styles.headerTitleBox}>
          <Text style={styles.headerTitle}>Story Campaign</Text>
          <Text style={styles.headerSubtitle}>10 Worlds</Text>
        </View>

        <TouchableOpacity style={styles.shopBtn} onPress={() => setShowShop(true)}>
          <GlyphIcon name="shop" size={13} color="#58A6FF" />
          <Text style={styles.shopBtnText}>Shop</Text>
        </TouchableOpacity>
      </View>

      {/* Resource Strip */}
      <View style={styles.resourceStrip}>
        <View style={styles.resourcePill}>
          <GlyphIcon name="star" size={13} color="#D4A359" />
          <Text style={styles.resourceText}>{totalStars} / 120 Stars</Text>
        </View>

        <View style={styles.resourcePill}>
          <GlyphIcon name="gold" size={13} color="#D4A359" />
          <Text style={styles.resourceText}>{progress.coins} Gold</Text>
        </View>

        <View style={styles.resourcePill}>
          <GlyphIcon name="refresh" size={13} color="#58A6FF" />
          <Text style={styles.resourceText}>
            {(progress.inventory.undo_one || 0) + (progress.inventory.revert_ten || 0)} Rewinds
          </Text>
        </View>
      </View>

      {/* Main Overworld Scroll Area */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <CampaignMapView
          progress={progress}
          selectedWorldId={selectedWorldId}
          onSelectWorld={(wId) => {
            setSelectedWorldId(wId);
          }}
          onSelectStage={(stage) => {
            setSelectedStage(stage);
          }}
        />

        {/* Campaign Guide Box */}
        <View style={styles.guideBox}>
          <View style={styles.guideTitleRow}>
            <GlyphIcon name="crown" size={13} color="#D4A359" />
            <Text style={styles.guideTitle}>Campaign Rules</Text>
          </View>
          <Text style={styles.guideText}>
            • <Text style={styles.bold}>Advance across 10 realms:</Text> Defeat each world's fortress boss to unlock the next realm.
          </Text>
          <Text style={styles.guideText}>
            • <Text style={styles.bold}>Use tactical items:</Text> Collect Hourglasses to undo 1 move or Chronos Scrolls to revert 10 half-moves.
          </Text>
          <Text style={styles.guideText}>
            • <Text style={styles.bold}>Earn 3 stars:</Text> Complete bonus win and item-free objectives for extra gold and stars.
          </Text>
        </View>
      </ScrollView>

      {/* Stage Briefing Modal */}
      <CampaignStageModal
        stage={selectedStage}
        starsEarned={selectedStage ? progress.stageStars[selectedStage.id] || 0 : 0}
        onStartStage={(stage) => {
          setSelectedStage(null);
          onStartStageBattle(stage, selectedWorldId);
        }}
        onClose={() => setSelectedStage(null)}
      />

      {/* Traveling Merchant Shop Modal */}
      <CampaignShopModal
        visible={showShop}
        progress={progress}
        onUpdateProgress={(updated) => setProgress(updated)}
        onClose={() => setShowShop(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090D16',
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    backgroundColor: '#0D1117',
    borderBottomWidth: 1,
    borderBottomColor: '#21262D',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 6,
    paddingHorizontal: 10,
    minHeight: 36,
    backgroundColor: '#161B22',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  backBtnText: {
    color: '#C9D1D9',
    fontSize: 12,
    fontWeight: '600',
  },
  headerTitleBox: {
    alignItems: 'center',
  },
  headerTitle: {
    color: '#F0F6FC',
    fontSize: 15.5,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    color: '#D4A359',
    fontSize: 10.5,
    fontWeight: '600',
  },
  shopBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#161B22',
    paddingHorizontal: 10,
    paddingVertical: 6,
    minHeight: 36,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  shopBtnText: {
    color: '#58A6FF',
    fontSize: 12,
    fontWeight: '700',
  },
  resourceStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#0D1117',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#21262D',
  },
  resourcePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  resourceIcon: {
    fontSize: 14,
  },
  resourceText: {
    color: '#C9D1D9',
    fontSize: 11.5,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  guideBox: {
    backgroundColor: '#161B22',
    borderRadius: 10,
    padding: 14,
    marginHorizontal: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  guideTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  guideTitle: {
    color: '#D4A359',
    fontSize: 12,
    fontWeight: '700',
  },
  guideText: {
    color: '#8B949E',
    fontSize: 11.5,
    lineHeight: 16.5,
    marginBottom: 6,
  },
  bold: {
    color: '#F0F6FC',
    fontWeight: '700',
  },
});
