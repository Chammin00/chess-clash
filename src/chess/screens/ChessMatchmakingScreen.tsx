import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { ChessBotProfile, GameThemeId, PlayerChessProfile } from '../types';
import { THEME_CONFIGS, getKingdomGlyph } from '../themes';
import { ChessMMRService, getTierColor } from '../services/chessMMRService';
import { GlyphIcon } from '../../components/GlyphIcon';

interface ChessMatchmakingScreenProps {
  themeId: GameThemeId;
  profile: PlayerChessProfile;
  onOpponentFound: (opponent: ChessBotProfile) => void;
  onCancel: () => void;
}

export const ChessMatchmakingScreen: React.FC<ChessMatchmakingScreenProps> = ({
  themeId,
  profile,
  onOpponentFound,
  onCancel,
}) => {
  const theme = THEME_CONFIGS[themeId];
  const themeStat = profile.themeStats[themeId] || { mmr: 1000, tier: 'Bronze' };

  const [matchedOpponent, setMatchedOpponent] = useState<ChessBotProfile | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    // Simulate matchmaking search time (1.2 to 2.2 seconds)
    const matchTimer = setTimeout(() => {
      const opp = ChessMMRService.findMatchmakingOpponent(themeStat.mmr);
      setMatchedOpponent(opp);
      setCountdown(3);
    }, 1600);

    return () => clearTimeout(matchTimer);
  }, [themeStat.mmr]);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 800);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && matchedOpponent) {
      onOpponentFound(matchedOpponent);
    }
  }, [countdown, matchedOpponent]);

  return (
    <View style={styles.container}>
      {/* Kingdom Header */}
      <View style={styles.kingdomHeader}>
        <View style={[styles.kingdomEmblem, { borderColor: `${theme.primaryColor}66` }]}>
          <GlyphIcon
            name={getKingdomGlyph(themeId)}
            size={24}
            color={theme.highlightColor || theme.primaryColor}
          />
        </View>
        <Text style={styles.kingdomName}>{theme.name}</Text>
        <Text style={styles.matchmakingTitle}>Ranked Match</Text>
      </View>

      <View style={styles.matchupContainer}>
        {/* Player Profile Card */}
        <View style={[styles.playerCard, { borderColor: theme.primaryColor }]}>
          <View style={styles.avatarSocket}>
            <GlyphIcon name="crown" size={24} color="#D4A359" />
          </View>
          <Text style={styles.playerName}>Commander</Text>
          <View style={styles.tierRow}>
            <GlyphIcon name="trophy" size={13} color={getTierColor(themeStat.tier)} />
            <Text style={[styles.tierText, { color: getTierColor(themeStat.tier), marginLeft: 5 }]}>
              {themeStat.tier}
            </Text>
          </View>
          <Text style={styles.mmrText}>{themeStat.mmr} MMR</Text>
        </View>

        {/* VS / Status Area */}
        <View style={styles.vsContainer}>
          {!matchedOpponent ? (
            <View style={styles.searchingBox}>
              <ActivityIndicator size="large" color={theme.accentColor || '#58A6FF'} />
              <Text style={styles.searchingText}>Finding opponent</Text>
              <Text style={styles.rangeText}>Target range ±150 MMR</Text>
            </View>
          ) : (
            <View style={styles.foundBox}>
              <Text style={styles.vsText}>VS</Text>
              {countdown !== null && (
                <View style={styles.countdownBadge}>
                  <Text style={styles.countdownText}>Starts in {countdown}s</Text>
                </View>
              )}
            </View>
          )}
        </View>

        {/* Opponent Profile Card */}
        <View
          style={[
            styles.playerCard,
            matchedOpponent
              ? { borderColor: '#C83E4D' }
              : { borderColor: '#30363D', borderStyle: 'dashed' },
          ]}
        >
          {matchedOpponent ? (
            <>
              <View style={styles.avatarSocket}>
                <GlyphIcon name="cpu" size={24} color="#58A6FF" />
              </View>
              <Text style={styles.playerName}>{matchedOpponent.name}</Text>
              <View style={styles.engineBadge}>
                <Text style={styles.engineBadgeText}>
                  {matchedOpponent.engine.toUpperCase()}
                </Text>
              </View>
              <Text style={styles.mmrText}>{matchedOpponent.mmr} MMR</Text>
              <Text style={styles.quoteText}>"{matchedOpponent.quote}"</Text>
            </>
          ) : (
            <View style={styles.opponentPlaceholder}>
              <View style={styles.avatarSocket}>
                <GlyphIcon name="users" size={22} color="#6E7681" />
              </View>
              <Text style={styles.placeholderText}>Locating opponent...</Text>
            </View>
          )}
        </View>
      </View>

      {/* Cancel Button */}
      {!matchedOpponent && (
        <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090D16',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  kingdomHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  kingdomEmblem: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#161B22',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  kingdomName: {
    color: '#F0F6FC',
    fontSize: 20,
    fontWeight: '800',
  },
  matchmakingTitle: {
    color: '#8B949E',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  matchupContainer: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
    gap: 16,
  },
  playerCard: {
    width: '100%',
    backgroundColor: '#161B22',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  avatarSocket: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#0D1117',
    borderWidth: 1,
    borderColor: '#30363D',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  playerName: {
    color: '#F0F6FC',
    fontSize: 16,
    fontWeight: '700',
  },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  tierText: {
    fontSize: 12,
    fontWeight: '700',
  },
  mmrText: {
    color: '#58A6FF',
    fontSize: 12.5,
    fontWeight: '700',
  },
  quoteText: {
    color: '#8B949E',
    fontSize: 11.5,
    marginTop: 6,
    textAlign: 'center',
  },
  engineBadge: {
    backgroundColor: '#0D1117',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  engineBadgeText: {
    color: '#58A6FF',
    fontSize: 10,
    fontWeight: '700',
  },
  opponentPlaceholder: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  placeholderText: {
    color: '#8B949E',
    fontSize: 12.5,
    fontWeight: '600',
  },
  vsContainer: {
    alignItems: 'center',
  },
  searchingBox: {
    alignItems: 'center',
    gap: 6,
  },
  searchingText: {
    color: '#F0F6FC',
    fontSize: 13,
    fontWeight: '700',
  },
  rangeText: {
    color: '#8B949E',
    fontSize: 11.5,
  },
  foundBox: {
    alignItems: 'center',
  },
  vsText: {
    color: '#D4A359',
    fontSize: 20,
    fontWeight: '800',
  },
  countdownBadge: {
    backgroundColor: '#238636',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 4,
  },
  countdownText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  cancelButton: {
    marginTop: 24,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
  },
  cancelButtonText: {
    color: '#C9D1D9',
    fontSize: 13,
    fontWeight: '600',
  },
});
