import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MmrEngine } from '../services/mmrEngine';
import { RankTier } from '../types/mmr';
import { GlyphIcon, GlyphName } from './GlyphIcon';

interface Props {
  mmr: number;
  size?: 'small' | 'medium' | 'large';
  showMmrText?: boolean;
}

function getTierGlyph(tier: RankTier): GlyphName {
  switch (tier) {
    case 'Bronze':
    case 'Silver':
    case 'Platinum':
      return 'shield';
    case 'Gold':
    case 'Champion':
      return 'trophy';
    case 'Diamond':
      return 'gem';
    case 'Legend':
    case 'Sage':
      return 'star';
    case 'Master':
      return 'bolt';
    case 'Grandmaster':
    default:
      return 'crown';
  }
}

export const RankBadge: React.FC<Props> = ({ mmr, size = 'medium', showMmrText = true }) => {
  const tierInfo = MmrEngine.getTierInfo(mmr);
  const roman = MmrEngine.getDivisionRoman(tierInfo.division);

  const isSmall = size === 'small';
  const isLarge = size === 'large';

  return (
    <View style={[styles.container, isSmall && styles.containerSmall, isLarge && styles.containerLarge]}>
      <View style={[styles.badgeCircle, isSmall && styles.badgeCircleSmall, isLarge && styles.badgeCircleLarge, { borderColor: tierInfo.badgeColor }]}>
        <GlyphIcon
          name={getTierGlyph(tierInfo.tier)}
          size={isSmall ? 13 : isLarge ? 20 : 16}
          color={tierInfo.badgeColor}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.tierName, { color: tierInfo.badgeColor }, isSmall && styles.textSmall]}>
          {tierInfo.tier} {tierInfo.tier !== 'Sage' && tierInfo.tier !== 'Grandmaster' && tierInfo.tier !== 'Master' ? roman : ''}
        </Text>
        {showMmrText && (
          <Text style={[styles.mmrText, isSmall && styles.mmrTextSmall]}>
            {mmr} MMR
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161B22',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#30363D',
  },
  containerSmall: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  containerLarge: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  badgeCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D1117',
    marginRight: 8,
  },
  badgeCircleSmall: {
    width: 26,
    height: 26,
    borderRadius: 13,
  },
  badgeCircleLarge: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  textContainer: {
    justifyContent: 'center',
  },
  tierName: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  textSmall: {
    fontSize: 11,
  },
  mmrText: {
    fontSize: 11,
    color: '#8B949E',
    fontWeight: '600',
  },
  mmrTextSmall: {
    fontSize: 9.5,
  },
});
