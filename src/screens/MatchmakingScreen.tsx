import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { RankBadge } from '../components/RankBadge';
import { PlayerProfile } from '../types/mmr';
import { MatchmakerService, OpponentMatchCandidate } from '../services/matchmakerService';
import { GlyphIcon } from '../components/GlyphIcon';

interface Props {
  playerProfile: PlayerProfile;
  onMatchFound: (opponent: OpponentMatchCandidate) => void;
  onCancel: () => void;
}

export const MatchmakingScreen: React.FC<Props> = ({
  playerProfile,
  onMatchFound,
  onCancel,
}) => {
  const [seconds, setSeconds] = useState(0);
  const [matchCandidate, setMatchCandidate] = useState<OpponentMatchCandidate | null>(null);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    // Search queue timer
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Trigger match discovery after simulated queue wait (3 to 6 seconds)
    if (seconds >= 3 && !matchCandidate) {
      const opp = MatchmakerService.findOpponent(playerProfile.mmr, seconds);
      setMatchCandidate(opp);
    }
  }, [seconds, matchCandidate, playerProfile.mmr]);

  useEffect(() => {
    if (!matchCandidate) return;

    const timer = setInterval(() => {
      setCountdown(c => (c > 0 ? c - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [matchCandidate]);

  useEffect(() => {
    if (matchCandidate && countdown === 0) {
      onMatchFound(matchCandidate);
    }
  }, [matchCandidate, countdown, onMatchFound]);

  const searchTolerance = 40 + Math.min(250, seconds * 20);

  return (
    <View style={styles.container}>
      {!matchCandidate ? (
        /* Searching State */
        <View style={styles.searchingBox}>
          <View style={styles.radarRing}>
            <ActivityIndicator size="large" color="#58A6FF" />
          </View>

          <Text style={styles.searchingTitle}>Finding Opponent</Text>
          <Text style={styles.queueTimer}>
            00:{seconds < 10 ? `0${seconds}` : seconds}
          </Text>

          <View style={styles.criteriaBox}>
            <Text style={styles.criteriaText}>
              Target Rating · {playerProfile.mmr} MMR (±{searchTolerance})
            </Text>
            <Text style={styles.criteriaSub}>Rift Duel matchmaking</Text>
          </View>

          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      ) : (
        /* Match Found Splash */
        <View style={styles.matchFoundBox}>
          <View style={styles.matchFoundBanner}>
            <GlyphIcon name="duel" size={16} color="#F0F6FC" />
            <Text style={styles.matchFoundText}>Match Found</Text>
          </View>

          <View style={styles.versusRow}>
            {/* Player Side */}
            <View style={styles.sideCard}>
              <View style={[styles.avatarCircle, { borderColor: '#58A6FF' }]}>
                <GlyphIcon name="user" size={22} color="#58A6FF" />
              </View>
              <Text numberOfLines={1} style={styles.sideName}>{playerProfile.name}</Text>
              <RankBadge mmr={playerProfile.mmr} size="small" />
            </View>

            <View style={styles.vsBadge}>
              <Text style={styles.vsText}>VS</Text>
            </View>

            {/* Opponent Side */}
            <View style={styles.sideCard}>
              <View style={[styles.avatarCircle, { borderColor: '#C83E4D' }]}>
                <GlyphIcon name="skull" size={22} color="#C83E4D" />
              </View>
              <Text numberOfLines={1} style={styles.sideName}>{matchCandidate.name}</Text>
              <RankBadge mmr={matchCandidate.mmr} size="small" />
            </View>
          </View>

          <View style={styles.countdownPill}>
            <Text style={styles.countdownText}>
              Starting in {countdown}s
            </Text>
          </View>
        </View>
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
  searchingBox: {
    alignItems: 'center',
    width: '100%',
  },
  radarRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 1,
    borderColor: '#30363D',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
    backgroundColor: '#161B22',
  },
  searchingTitle: {
    color: '#F0F6FC',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
  },
  queueTimer: {
    color: '#8B949E',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 20,
  },
  criteriaBox: {
    backgroundColor: '#161B22',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#30363D',
    alignItems: 'center',
    marginBottom: 28,
    width: '100%',
    maxWidth: 320,
  },
  criteriaText: {
    color: '#58A6FF',
    fontSize: 12.5,
    fontWeight: '700',
  },
  criteriaSub: {
    color: '#8B949E',
    fontSize: 11,
    marginTop: 4,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: '#30363D',
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 11,
    backgroundColor: '#161B22',
  },
  cancelText: {
    color: '#C9D1D9',
    fontSize: 13,
    fontWeight: '600',
  },
  matchFoundBox: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
  },
  matchFoundBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 8,
    marginBottom: 28,
  },
  matchFoundText: {
    color: '#F0F6FC',
    fontSize: 15,
    fontWeight: '800',
  },
  versusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 32,
  },
  sideCard: {
    backgroundColor: '#161B22',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    width: 144,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  avatarCircle: {
    width: 46,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#0D1117',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  sideName: {
    color: '#F0F6FC',
    fontSize: 12.5,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  vsBadge: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#0D1117',
    borderWidth: 1,
    borderColor: '#30363D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  vsText: {
    color: '#D4A359',
    fontSize: 13,
    fontWeight: '800',
  },
  countdownPill: {
    backgroundColor: '#161B22',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  countdownText: {
    color: '#58A6FF',
    fontSize: 12.5,
    fontWeight: '700',
  },
});
