import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text, Badge } from '../ui';
import { Colors, Spacing, Radii } from '../../theme/tokens';
import { Work } from '../../types';
import { formatCount } from '../../utils/format';

// ─── Small book cover thumbnail ───────────────────────────────────────────────

const COVER_COLORS: Record<string, string> = {
  '历史': Colors.purpleLt,
  '武侠': Colors.purpleLt,
  '都市': Colors.goldLt,
  '现实': Colors.goldLt,
  '玄幻': '#EEF6FB',
  '悬疑': '#F5F0F8',
  '言情': '#FDF0F4',
  '科幻': '#F0F8F0',
};

function getCoverColor(genres: string[]): string {
  return COVER_COLORS[genres[0]] ?? Colors.bg1;
}

// ─── Horizontal card (used in discovery scroll row) ──────────────────────────

export function WorkCardSmall({
  work,
  onPress,
}: {
  work: Work;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.small} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.smallCover, { backgroundColor: getCoverColor(work.genres) }]}>
        <View style={[styles.coverBar, { backgroundColor: work.type === 'novel' ? Colors.purple : Colors.gold }]} />
      </View>
      <Text size="sm" weight="medium" numberOfLines={1} style={styles.smallTitle}>
        {work.title}
      </Text>
      <Text size="xs" variant="tertiary" numberOfLines={1}>
        {work.author?.penName ?? ''}
      </Text>
    </TouchableOpacity>
  );
}

// ─── List item card (used in main list) ──────────────────────────────────────

export function WorkListItem({
  work,
  onPress,
}: {
  work: Work;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.listItem} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.listCover, { backgroundColor: getCoverColor(work.genres) }]}>
        <View style={[styles.coverBar, { backgroundColor: work.type === 'novel' ? Colors.purple : Colors.gold }]} />
      </View>
      <View style={styles.listInfo}>
        <View style={styles.listTags}>
          {work.genres.slice(0, 1).map((g) => (
            <Badge key={g} variant="purple">{g}</Badge>
          ))}
          {work.type === 'novel' && (
            <Badge variant="gold">连载</Badge>
          )}
        </View>
        <Text size="md" weight="medium" numberOfLines={1}>{work.title}</Text>
        <Text size="xs" variant="tertiary" numberOfLines={2} style={{ lineHeight: 16 }}>
          {work.description}
        </Text>
        <View style={styles.listStats}>
          <Text size="xs" variant="tertiary">👁 {formatCount(work.viewCount)}</Text>
          <Text size="xs" variant="tertiary">♡ {formatCount(work.likeCount)}</Text>
          <Text size="xs" variant="tertiary">☆ {formatCount(work.collectCount)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  small: {
    width: 76,
  },
  smallCover: {
    width: 76,
    height: 100,
    borderRadius: Radii.md,
    borderWidth: 0.5,
    borderColor: Colors.bg3,
    marginBottom: 7,
    overflow: 'hidden',
    position: 'relative',
  },
  smallTitle: {
    marginBottom: 2,
  },
  coverBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
  },
  listItem: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.bg3,
  },
  listCover: {
    width: 50,
    height: 66,
    borderRadius: Radii.sm,
    borderWidth: 0.5,
    borderColor: Colors.bg3,
    flexShrink: 0,
    overflow: 'hidden',
  },
  listInfo: {
    flex: 1,
    gap: 4,
    justifyContent: 'center',
  },
  listTags: {
    flexDirection: 'row',
    gap: 4,
  },
  listStats: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
});
