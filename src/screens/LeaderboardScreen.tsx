import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { RankBadge } from '../components/RankBadge';
import { LeaderboardEntry, PlayerProfile } from '../types/mmr';
import { StorageService } from '../services/storageService';
import { GlyphIcon } from '../components/GlyphIcon';

interface Props {
  playerProfile: PlayerProfile;
  onBack: () => void;
}

export const LeaderboardScreen: React.FC<Props> = ({ playerProfile, onBack }) => {
  const leaderboard = StorageService.generateLeaderboard(playerProfile);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <GlyphIcon name="back" size={14} color="#8B949E" />
          <Text style={styles.backText}>Lobby</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Leaderboard</Text>
        <View style={{ width: 64 }} />
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {leaderboard.map(entry => (
          <View
            key={entry.rank}
            style={[styles.rowCard, entry.isPlayer && styles.playerHighlight]}
          >
            <View style={styles.rankCol}>
              <Text style={[styles.rankNumber, entry.rank <= 3 && styles.topThreeRank]}>
                #{entry.rank}
              </Text>
            </View>

            <View style={styles.nameCol}>
              <Text numberOfLines={1} style={[styles.playerName, entry.isPlayer && styles.playerNameHighlight]}>
                {entry.name}
              </Text>
              <Text style={styles.winRateText}>{entry.winRate}% Win Rate</Text>
            </View>

            <RankBadge mmr={entry.mmr} size="small" />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090D16',
    paddingTop: 4,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#0D1117',
    borderBottomWidth: 1,
    borderBottomColor: '#21262D',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    minHeight: 36,
    backgroundColor: '#161B22',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  backText: {
    color: '#C9D1D9',
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    color: '#F0F6FC',
    fontSize: 15,
    fontWeight: '800',
  },
  list: {
    padding: 16,
    gap: 8,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161B22',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  playerHighlight: {
    borderColor: '#58A6FF',
    backgroundColor: 'rgba(88, 166, 255, 0.08)',
    borderWidth: 1.5,
  },
  rankCol: {
    width: 36,
  },
  rankNumber: {
    color: '#8B949E',
    fontSize: 13,
    fontWeight: '700',
  },
  topThreeRank: {
    color: '#D4A359',
    fontSize: 15,
  },
  nameCol: {
    flex: 1,
    paddingHorizontal: 8,
  },
  playerName: {
    color: '#F0F6FC',
    fontSize: 13,
    fontWeight: '700',
  },
  playerNameHighlight: {
    color: '#58A6FF',
  },
  winRateText: {
    color: '#8B949E',
    fontSize: 10.5,
    marginTop: 2,
  },
});
