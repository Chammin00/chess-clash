import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  useWindowDimensions,
} from 'react-native';
import { GameThemeId, PlayerChessProfile, ThemeConfig, PieceType } from '../types';
import { THEME_CONFIGS, getKingdomGlyph } from '../themes';
import { getTierColor } from '../services/chessMMRService';
import { VectorPiece } from '../components/VectorPiece';
import { GlyphIcon } from '../../components/GlyphIcon';

interface ChessHubScreenProps {
  profile: PlayerChessProfile;
  selectedThemeId: GameThemeId;
  onSelectTheme: (themeId: GameThemeId) => void;
  onStartRankedMatch: (themeId: GameThemeId) => void;
  onStartPracticeMatch: (
    themeId: GameThemeId,
    engine: 'stockfish' | 'maia' | 'alphazero',
    botMmr: number
  ) => void;
  onStartPassAndPlay: (themeId: GameThemeId) => void;
  onOpenCampaign?: () => void;
  onBackToMainMenu: () => void;
}

export const ChessHubScreen: React.FC<ChessHubScreenProps> = ({
  profile,
  selectedThemeId,
  onSelectTheme,
  onStartRankedMatch,
  onStartPracticeMatch,
  onStartPassAndPlay,
  onOpenCampaign,
  onBackToMainMenu,
}) => {
  const { width } = useWindowDimensions();
  const isDesktopGrid = width >= 860;

  const [selectedThemeForModal, setSelectedThemeForModal] = useState<ThemeConfig | null>(null);
  const [showPracticeModal, setShowPracticeModal] = useState(false);
  const [practiceEngine, setPracticeEngine] = useState<'stockfish' | 'maia' | 'alphazero'>('stockfish');
  const [practiceMmr, setPracticeMmr] = useState(1400);

  const themeList = Object.values(THEME_CONFIGS);
  const currentTheme = THEME_CONFIGS[selectedThemeId];
  const currentStat = profile.themeStats[selectedThemeId] || {
    mmr: 1000,
    tier: 'Bronze' as const,
    wins: 0,
    losses: 0,
    draws: 0,
    streak: 0,
    peakMmr: 1000,
  };

  const heroAccent = currentTheme.highlightColor || currentTheme.primaryColor;

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBackToMainMenu}>
          <GlyphIcon name="back" size={14} color="#8B949E" />
          <Text style={styles.backBtnText}>Lobby</Text>
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={styles.headerTitle}>Ten Kingdoms</Text>
          <Text style={styles.headerSubtitle}>Ranked & Campaign Chess</Text>
        </View>
        <View style={styles.overallMmrBadge}>
          <Text style={styles.overallMmrLabel}>MMR</Text>
          <Text style={styles.overallMmrValue}>{profile.overallMmr}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* 1-Player Story Campaign Panel */}
        {onOpenCampaign && (
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.storyModeBanner}
            onPress={onOpenCampaign}
          >
            <View style={styles.storyBannerLeft}>
              <View style={styles.storyIconBadge}>
                <GlyphIcon name="map" size={20} color="#D4A359" />
              </View>
              <View style={styles.storyTextCol}>
                <View style={styles.storyTitleRow}>
                  <Text style={styles.storyBannerTitle}>Story Campaign</Text>
                  <View style={styles.storyBadge}>
                    <Text style={styles.storyBadgeText}>10 Worlds</Text>
                  </View>
                </View>
                <Text style={styles.storyBannerSub}>
                  Progress across 10 realms, defeat fortress bosses, and unlock tactical items.
                </Text>
              </View>
            </View>
            <GlyphIcon name="arrow" size={16} color="#D4A359" />
          </TouchableOpacity>
        )}

        {/* Selected Kingdom Panel */}
        <View
          style={[
            styles.heroCard,
            { borderTopWidth: 2, borderTopColor: currentTheme.primaryColor },
          ]}
        >
          <View style={styles.heroHeader}>
            <View
              style={[
                styles.heroBannerIcon,
                {
                  borderColor: `${currentTheme.primaryColor}66`,
                  backgroundColor: '#0D1117',
                },
              ]}
            >
              <GlyphIcon
                name={getKingdomGlyph(currentTheme.id)}
                size={22}
                color={heroAccent}
              />
            </View>
            <View style={styles.heroTitleCol}>
              <Text style={styles.heroName}>{currentTheme.name}</Text>
              <Text style={styles.heroTagline}>{currentTheme.tagline}</Text>
            </View>
            <TouchableOpacity
              style={styles.loreBtn}
              onPress={() => setSelectedThemeForModal(currentTheme)}
            >
              <Text style={styles.loreBtnText}>Pieces & Lore</Text>
              <GlyphIcon name="info" size={13} color="#58A6FF" />
            </TouchableOpacity>
          </View>

          {/* Player Stats for Selected Kingdom */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Tier</Text>
              <View style={styles.tierValueRow}>
                <GlyphIcon name="trophy" size={13} color={getTierColor(currentStat.tier)} />
                <Text style={[styles.statValue, { color: getTierColor(currentStat.tier), marginLeft: 5 }]}>
                  {currentStat.tier}
                </Text>
              </View>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Rating</Text>
              <Text style={[styles.statValue, { color: '#58A6FF' }]}>{currentStat.mmr}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Record</Text>
              <Text style={styles.statValue}>
                {currentStat.wins}W · {currentStat.losses}L
              </Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Streak</Text>
              <View style={styles.tierValueRow}>
                {currentStat.streak > 0 && (
                  <GlyphIcon name="flame" size={12} color="#3FB950" style={{ marginRight: 3 }} />
                )}
                <Text style={[styles.statValue, { color: '#3FB950' }]}>
                  {currentStat.streak > 0 ? `+${currentStat.streak}` : '-'}
                </Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtonsCol}>
            <TouchableOpacity
              style={[styles.playRankedBtn, { backgroundColor: currentTheme.primaryColor }]}
              onPress={() => onStartRankedMatch(selectedThemeId)}
            >
              <GlyphIcon name="bolt" size={16} color="#FFFFFF" />
              <Text style={styles.playRankedBtnText}>Play Ranked</Text>
            </TouchableOpacity>

            <View style={styles.secondaryActionRow}>
              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={() => setShowPracticeModal(true)}
              >
                <GlyphIcon name="cpu" size={14} color="#C9D1D9" />
                <Text style={styles.secondaryBtnText}>AI Practice</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={() => onStartPassAndPlay(selectedThemeId)}
              >
                <GlyphIcon name="users" size={14} color="#C9D1D9" />
                <Text style={styles.secondaryBtnText}>Pass & Play</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* 10 Kingdoms Selector Grid */}
        <Text style={styles.sectionHeader}>Kingdoms</Text>

        <View style={styles.themeGrid}>
          {themeList.map((t) => {
            const isSelected = t.id === selectedThemeId;
            const stat = profile.themeStats[t.id] || { mmr: 1000, tier: 'Bronze' };
            const kingdomColor = t.highlightColor || t.primaryColor;

            return (
              <TouchableOpacity
                key={t.id}
                style={[
                  styles.themeCard,
                  isDesktopGrid ? styles.themeCardDesktop : styles.themeCardMobile,
                  isSelected && {
                    borderColor: t.primaryColor,
                    borderWidth: 1.5,
                    backgroundColor: '#1C222B',
                  },
                ]}
                onPress={() => onSelectTheme(t.id)}
              >
                <View style={styles.themeCardHeader}>
                  <View
                    style={[
                      styles.kingdomSocket,
                      {
                        borderColor: `${t.primaryColor}55`,
                        backgroundColor: '#0D1117',
                      },
                    ]}
                  >
                    <GlyphIcon name={getKingdomGlyph(t.id)} size={15} color={kingdomColor} />
                  </View>
                  <View style={styles.themeCardTierBadge}>
                    <Text style={[styles.themeCardTierText, { color: getTierColor(stat.tier) }]}>
                      {stat.tier}
                    </Text>
                  </View>
                </View>
                <Text style={styles.themeCardName} numberOfLines={1}>
                  {t.name}
                </Text>
                <View style={styles.themeCardFooterRow}>
                  <Text style={styles.themeCardFaction}>{t.factionBanner}</Text>
                  <Text style={styles.themeCardMmr}>{stat.mmr} MMR</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* AI Opponents Box */}
        <View style={styles.engineExplainerBox}>
          <View style={styles.engineExplainerHeader}>
            <GlyphIcon name="cpu" size={14} color="#58A6FF" />
            <Text style={styles.engineExplainerTitle}>AI Opponents</Text>
          </View>
          <Text style={styles.engineItem}>
            • <Text style={styles.boldText}>Stockfish:</Text> Alpha-beta search with piece-square evaluation and tactical capture quiescence.
          </Text>
          <Text style={styles.engineItem}>
            • <Text style={styles.boldText}>Maia:</Text> Calibrated human-like move selection scaled to match rating bands.
          </Text>
          <Text style={styles.engineItem}>
            • <Text style={styles.boldText}>AlphaZero:</Text> Monte Carlo Tree Search using UCB1 selection and rollouts.
          </Text>
        </View>
      </ScrollView>

      {/* Piece Lore & Abilities Modal */}
      <Modal
        visible={selectedThemeForModal !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedThemeForModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedThemeForModal && (
              <>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTitleWrap}>
                    <GlyphIcon
                      name={getKingdomGlyph(selectedThemeForModal.id)}
                      size={18}
                      color={selectedThemeForModal.highlightColor || selectedThemeForModal.primaryColor}
                    />
                    <Text style={styles.modalTitle}>{selectedThemeForModal.name}</Text>
                  </View>
                  <TouchableOpacity onPress={() => setSelectedThemeForModal(null)} style={styles.modalCloseBtn}>
                    <GlyphIcon name="close" size={16} color="#8B949E" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.modalLoreText}>{selectedThemeForModal.lore}</Text>

                {selectedThemeForModal.factionModifier && (
                  <View
                    style={[
                      styles.factionTraitBox,
                      { borderColor: selectedThemeForModal.primaryColor },
                    ]}
                  >
                    <Text
                      style={[
                        styles.factionTraitTitle,
                        { color: selectedThemeForModal.highlightColor },
                      ]}
                    >
                      Faction Trait · {selectedThemeForModal.factionModifier.name}
                    </Text>
                    <Text style={styles.factionTraitDesc}>
                      {selectedThemeForModal.factionModifier.effect}
                    </Text>
                  </View>
                )}

                <ScrollView style={styles.modalPieceList}>
                  {Object.entries(selectedThemeForModal.pieces).map(([type, piece]) => (
                    <View key={type} style={styles.modalPieceItem}>
                      <View style={{ width: 44, height: 44, justifyContent: 'center', alignItems: 'center' }}>
                        <VectorPiece type={type as PieceType} color="white" size={34} />
                      </View>
                      <View style={styles.modalPieceInfo}>
                        <View style={styles.modalPieceNameRow}>
                          <Text style={styles.modalPieceTitle}>{piece.title}</Text>
                          <Text style={styles.modalPieceType}>({type})</Text>
                        </View>
                        <Text style={styles.modalPieceAbility}>{piece.specialAbility}</Text>
                        <Text style={styles.modalPieceDesc}>
                          {piece.description} · {piece.moveRadius}
                        </Text>
                      </View>
                    </View>
                  ))}
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* AI Practice Configuration Modal */}
      <Modal
        visible={showPracticeModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowPracticeModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.practiceModalContent}>
            <View style={styles.practiceTitleRow}>
              <GlyphIcon name="cpu" size={18} color="#58A6FF" />
              <Text style={styles.practiceModalTitle}>Practice Match</Text>
            </View>
            <Text style={styles.practiceModalSubtitle}>
              Select an AI engine and target rating
            </Text>

            <Text style={styles.inputLabel}>Engine</Text>
            <View style={styles.enginePickerRow}>
              {[
                { id: 'stockfish', label: 'Stockfish' },
                { id: 'maia', label: 'Maia' },
                { id: 'alphazero', label: 'AlphaZero' },
              ].map((eng) => (
                <TouchableOpacity
                  key={eng.id}
                  style={[
                    styles.engineOptionBtn,
                    practiceEngine === eng.id && styles.engineOptionActive,
                  ]}
                  onPress={() => setPracticeEngine(eng.id as any)}
                >
                  <Text
                    style={[
                      styles.engineOptionText,
                      practiceEngine === eng.id && styles.engineOptionActiveText,
                    ]}
                  >
                    {eng.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.inputLabel}>Rating: {practiceMmr}</Text>
            <View style={styles.mmrPickerRow}>
              {[800, 1200, 1500, 1800, 2200, 2600].map((rating) => (
                <TouchableOpacity
                  key={rating}
                  style={[
                    styles.mmrOptionBtn,
                    practiceMmr === rating && styles.mmrOptionActive,
                  ]}
                  onPress={() => setPracticeMmr(rating)}
                >
                  <Text
                    style={[
                      styles.mmrOptionText,
                      practiceMmr === rating && styles.mmrOptionActiveText,
                    ]}
                  >
                    {rating}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.startPracticeBtn}
              onPress={() => {
                setShowPracticeModal(false);
                onStartPracticeMatch(selectedThemeId, practiceEngine, practiceMmr);
              }}
            >
              <Text style={styles.startPracticeBtnText}>Start Practice</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setShowPracticeModal(false)}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090D16',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    borderRadius: 6,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
  },
  backBtnText: {
    color: '#C9D1D9',
    fontSize: 12,
    fontWeight: '600',
  },
  titleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    color: '#F0F6FC',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    color: '#8B949E',
    fontSize: 10.5,
    fontWeight: '600',
  },
  overallMmrBadge: {
    backgroundColor: '#161B22',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#30363D',
  },
  overallMmrLabel: {
    color: '#8B949E',
    fontSize: 9,
    fontWeight: '700',
  },
  overallMmrValue: {
    color: '#58A6FF',
    fontSize: 13,
    fontWeight: '800',
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  storyModeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#161B22',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#30363D',
    borderLeftWidth: 3,
    borderLeftColor: '#D4A359',
  },
  storyBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  storyIconBadge: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#0D1117',
    borderWidth: 1,
    borderColor: '#30363D',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  storyTextCol: {
    flex: 1,
  },
  storyTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  storyBannerTitle: {
    color: '#F0F6FC',
    fontSize: 14,
    fontWeight: '700',
  },
  storyBadge: {
    backgroundColor: '#0D1117',
    borderWidth: 1,
    borderColor: '#D4A35966',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 5,
  },
  storyBadgeText: {
    color: '#D4A359',
    fontSize: 10,
    fontWeight: '700',
  },
  storyBannerSub: {
    color: '#8B949E',
    fontSize: 11,
    marginTop: 3,
    fontWeight: '500',
  },
  heroCard: {
    backgroundColor: '#161B22',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  heroBannerIcon: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  heroTitleCol: {
    flex: 1,
  },
  heroName: {
    color: '#F0F6FC',
    fontSize: 17,
    fontWeight: '800',
  },
  heroTagline: {
    color: '#8B949E',
    fontSize: 11.5,
    fontWeight: '500',
    marginTop: 1,
  },
  loreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#0D1117',
    borderWidth: 1,
    borderColor: '#30363D',
    paddingHorizontal: 10,
    paddingVertical: 7,
    minHeight: 34,
    borderRadius: 6,
  },
  loreBtnText: {
    color: '#58A6FF',
    fontSize: 11.5,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#0D1117',
    borderWidth: 1,
    borderColor: '#21262D',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  statBox: {
    alignItems: 'center',
  },
  statLabel: {
    color: '#8B949E',
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 3,
  },
  tierValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statValue: {
    color: '#F0F6FC',
    fontSize: 13,
    fontWeight: '700',
  },
  actionButtonsCol: {
    gap: 8,
  },
  playRankedBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    minHeight: 46,
    borderRadius: 8,
    alignItems: 'center',
  },
  playRankedBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryActionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#0D1117',
    paddingVertical: 11,
    minHeight: 42,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#30363D',
  },
  secondaryBtnText: {
    color: '#C9D1D9',
    fontSize: 12.5,
    fontWeight: '600',
  },
  sectionHeader: {
    color: '#F0F6FC',
    fontSize: 13,
    fontWeight: '700',
  },
  themeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  themeCard: {
    backgroundColor: '#161B22',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  themeCardDesktop: {
    width: '18.8%',
    flexGrow: 1,
  },
  themeCardMobile: {
    width: '48%',
    flexGrow: 1,
  },
  themeCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  kingdomSocket: {
    width: 30,
    height: 30,
    borderRadius: 7,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeCardTierBadge: {
    backgroundColor: '#0D1117',
    borderWidth: 1,
    borderColor: '#21262D',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  themeCardTierText: {
    fontSize: 10,
    fontWeight: '700',
  },
  themeCardName: {
    color: '#F0F6FC',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  themeCardFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  themeCardFaction: {
    color: '#6E7681',
    fontSize: 9.5,
    fontWeight: '700',
  },
  themeCardMmr: {
    color: '#8B949E',
    fontSize: 10.5,
    fontWeight: '600',
  },
  engineExplainerBox: {
    backgroundColor: '#0D1117',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#30363D',
    marginBottom: 12,
  },
  engineExplainerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  engineExplainerTitle: {
    color: '#58A6FF',
    fontSize: 12,
    fontWeight: '700',
  },
  engineItem: {
    color: '#8B949E',
    fontSize: 11.5,
    lineHeight: 16,
    marginBottom: 6,
  },
  boldText: {
    color: '#F0F6FC',
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(1, 4, 9, 0.8)',
    justifyContent: 'center',
    padding: 16,
  },
  modalContent: {
    backgroundColor: '#0D1117',
    borderRadius: 10,
    padding: 16,
    maxHeight: '80%',
    borderWidth: 1,
    borderColor: '#30363D',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalTitle: {
    color: '#F0F6FC',
    fontSize: 17,
    fontWeight: '800',
  },
  modalCloseBtn: {
    padding: 6,
  },
  modalLoreText: {
    color: '#8B949E',
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 10,
  },
  factionTraitBox: {
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  factionTraitTitle: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  factionTraitDesc: {
    color: '#C9D1D9',
    fontSize: 11.5,
  },
  modalPieceList: {
    marginTop: 4,
  },
  modalPieceItem: {
    flexDirection: 'row',
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#21262D',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    alignItems: 'center',
  },
  modalPieceInfo: {
    flex: 1,
  },
  modalPieceNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  modalPieceTitle: {
    color: '#F0F6FC',
    fontSize: 13,
    fontWeight: '700',
  },
  modalPieceType: {
    color: '#6E7681',
    fontSize: 10.5,
    fontWeight: '600',
  },
  modalPieceAbility: {
    color: '#D4A359',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  modalPieceDesc: {
    color: '#8B949E',
    fontSize: 10.5,
    marginTop: 1,
  },
  practiceModalContent: {
    backgroundColor: '#0D1117',
    borderRadius: 10,
    padding: 18,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  practiceTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  practiceModalTitle: {
    color: '#F0F6FC',
    fontSize: 17,
    fontWeight: '800',
  },
  practiceModalSubtitle: {
    color: '#8B949E',
    fontSize: 12,
    marginBottom: 16,
  },
  inputLabel: {
    color: '#8B949E',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 4,
  },
  enginePickerRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 14,
  },
  engineOptionBtn: {
    flex: 1,
    backgroundColor: '#161B22',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#30363D',
  },
  engineOptionActive: {
    backgroundColor: '#1F6FEB',
    borderColor: '#58A6FF',
  },
  engineOptionText: {
    color: '#8B949E',
    fontSize: 12,
    fontWeight: '600',
  },
  engineOptionActiveText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  mmrPickerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 18,
  },
  mmrOptionBtn: {
    width: '31%',
    backgroundColor: '#161B22',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#30363D',
  },
  mmrOptionActive: {
    backgroundColor: '#238636',
    borderColor: '#3FB950',
  },
  mmrOptionText: {
    color: '#8B949E',
    fontSize: 12,
    fontWeight: '600',
  },
  mmrOptionActiveText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  startPracticeBtn: {
    backgroundColor: '#1F6FEB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  startPracticeBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  cancelBtn: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: '#8B949E',
    fontSize: 13,
    fontWeight: '600',
  },
});
