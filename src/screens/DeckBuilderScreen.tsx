import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { CardView } from '../components/CardView';
import { CARD_COLLECTION, getCardById } from '../config/cards';
import { Card } from '../types/card';
import { SoundService } from '../services/soundService';
import { AppFeedback } from '../components/AppFeedbackProvider';
import { GlyphIcon } from '../components/GlyphIcon';

interface Props {
  currentDeckIds: string[];
  onSaveDeck: (newDeckIds: string[]) => void;
  onBack: () => void;
}

export const DeckBuilderScreen: React.FC<Props> = ({
  currentDeckIds,
  onSaveDeck,
  onBack,
}) => {
  const [deckIds, setDeckIds] = useState<string[]>([...currentDeckIds]);
  const [filterType, setFilterType] = useState<'all' | 'unit' | 'spell'>('all');

  const deckCards = deckIds.map(id => getCardById(id)).filter((c): c is Card => !!c);

  const availableCards = CARD_COLLECTION.filter(card => {
    if (filterType !== 'all' && card.type !== filterType) return false;
    return true;
  });

  const handleRemoveFromDeck = (index: number) => {
    if (deckIds.length <= 10) {
      AppFeedback.notify('Deck Minimum', 'Your deck must contain at least 10 cards.', 'warning');
      return;
    }
    SoundService.playButtonClick();
    const updated = [...deckIds];
    updated.splice(index, 1);
    setDeckIds(updated);
  };

  const handleAddToDeck = (cardId: string) => {
    if (deckIds.length >= 15) {
      AppFeedback.notify('Deck Limit', 'Maximum deck size is 15 cards.', 'warning');
      return;
    }
    const count = deckIds.filter(id => id === cardId).length;
    if (count >= 2) {
      AppFeedback.notify(
        'Duplicate Limit',
        'You can only have up to 2 copies of the same card in your deck.',
        'warning'
      );
      return;
    }
    SoundService.playCardDrop();
    setDeckIds(prev => [...prev, cardId]);
  };

  const handleSave = () => {
    onSaveDeck(deckIds);
    AppFeedback.notify('Deck Saved', 'Your battle deck has been saved.', 'success');
    onBack();
  };

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <GlyphIcon name="back" size={14} color="#8B949E" />
          <Text style={styles.backText}>Lobby</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Deck Builder · {deckIds.length}/15</Text>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <GlyphIcon name="check" size={13} color="#FFFFFF" />
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      {/* Active Deck Strip */}
      <View style={styles.deckSection}>
        <Text style={styles.sectionHeader}>Active Deck · Tap card to remove</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.deckScroll}>
          {deckCards.map((card, idx) => (
            <CardView
              key={'deck_' + idx}
              card={card}
              compact
              onPress={() => handleRemoveFromDeck(idx)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {(['all', 'unit', 'spell'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.filterTab, filterType === tab && styles.filterTabActive]}
            onPress={() => setFilterType(tab)}
          >
            <Text style={[styles.filterTabText, filterType === tab && styles.filterTabTextActive]}>
              {tab === 'all' ? 'All' : tab === 'unit' ? 'Units' : 'Spells'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Collection Catalog */}
      <Text style={styles.collectionHeader}>Card Collection · Tap card to add</Text>
      <ScrollView contentContainerStyle={styles.catalogGrid} showsVerticalScrollIndicator={false}>
        {availableCards.map(card => {
          const inDeckCount = deckIds.filter(id => id === card.id).length;
          return (
            <View key={card.id} style={styles.cardWrapper}>
              <CardView card={card} onPress={() => handleAddToDeck(card.id)} />
              <View style={styles.inDeckBadge}>
                <Text style={styles.inDeckText}>{inDeckCount}/2 in deck</Text>
              </View>
            </View>
          );
        })}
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
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#238636',
    borderWidth: 1,
    borderColor: '#3FB950',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
    minHeight: 36,
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  deckSection: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#21262D',
  },
  sectionHeader: {
    color: '#8B949E',
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  deckScroll: {
    paddingHorizontal: 12,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 10,
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
  },
  filterTabActive: {
    backgroundColor: '#1F6FEB',
    borderColor: '#58A6FF',
  },
  filterTabText: {
    color: '#8B949E',
    fontSize: 11.5,
    fontWeight: '600',
  },
  filterTabTextActive: {
    color: '#FFFFFF',
  },
  collectionHeader: {
    color: '#8B949E',
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 16,
    marginTop: 2,
    marginBottom: 8,
  },
  catalogGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingBottom: 24,
    gap: 8,
  },
  cardWrapper: {
    alignItems: 'center',
    marginBottom: 8,
  },
  inDeckBadge: {
    backgroundColor: '#1E293B',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  inDeckText: {
    color: '#94A3B8',
    fontSize: 9,
    fontWeight: '700',
  },
});
