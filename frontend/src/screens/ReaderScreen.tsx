import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, Text } from '../components/ui';
import { Colors, Spacing } from '../theme/tokens';
import { fetchChapter } from '../services/works.service';
import { ChapterWithNav } from '../types';

export default function ReaderScreen() {
  const { id, order } = useLocalSearchParams<{ id: string; order: string }>();
  const router = useRouter();
  const orderNum = parseInt(order ?? '1', 10);

  const [chapter, setChapter] = useState<ChapterWithNav | null>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    if (id && orderNum) loadChapter(id, orderNum);
  }, [id, orderNum]);

  async function loadChapter(workId: string, ord: number) {
    try {
      setLoading(true);
      const ch = await fetchChapter(workId, ord);
      setChapter(ch as ChapterWithNav);
    } finally {
      setLoading(false);
    }
  }

  function navigateChapter(newOrder: number) {
    router.replace(`/work/${id}/chapter/${newOrder}`);
  }

  function handleScroll(event: any) {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const scrollableHeight = contentSize.height - layoutMeasurement.height;
    if (scrollableHeight <= 0) return; // content fits on screen, no scroll
    const pct = contentOffset.y / scrollableHeight;
    setProgress(Math.max(0, Math.min(1, pct)));
  }

  if (loading) {
    return (
      <Screen style={{ alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={Colors.purple} />
      </Screen>
    );
  }

  if (!chapter) {
    return (
      <Screen style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text variant="tertiary">章节加载失败</Text>
      </Screen>
    );
  }

  const paragraphs = chapter.content.split('\n\n').filter(Boolean);

  return (
    <Screen>
      {/* Top nav */}
      <View style={styles.topNav}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text size="lg" variant="secondary">←</Text>
        </TouchableOpacity>
        <Text size="sm" variant="tertiary" style={{ flex: 1, textAlign: 'center' }} numberOfLines={1}>
          {chapter.title}
        </Text>
        <TouchableOpacity>
          <Text size="lg" variant="secondary">⋯</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <Text size="lg" weight="medium" style={styles.chapterTitle}>
          {chapter.title}
        </Text>
        {paragraphs.map((para, i) => (
          <Text
            key={i}
            size="lg"
            variant="secondary"
            weight="light"
            style={styles.para}
          >
            {para.trim()}
          </Text>
        ))}
        <View style={{ height: Spacing['3xl'] }} />
      </ScrollView>

      {/* Bottom nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          onPress={() => chapter.prevOrder != null && navigateChapter(chapter.prevOrder)}
          disabled={chapter.prevOrder == null}
        >
          <Text size="lg" style={{ color: chapter.prevOrder != null ? Colors.t1 : Colors.bg3 }}>
            ←
          </Text>
        </TouchableOpacity>

        <View style={styles.progressWrap}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>

        <Text size="xs" variant="tertiary">{Math.round(progress * 100)}%</Text>

        <TouchableOpacity
          onPress={() => chapter.nextOrder != null && navigateChapter(chapter.nextOrder)}
          disabled={chapter.nextOrder == null}
        >
          <Text size="lg" style={{ color: chapter.nextOrder != null ? Colors.t0 : Colors.bg3 }}>
            →
          </Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.bg3,
    gap: 12,
  },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 20 },
  chapterTitle: {
    letterSpacing: -0.2,
    marginBottom: 18,
    color: Colors.t0,
  },
  para: {
    lineHeight: 30,
    marginBottom: 16,
  },
  bottomNav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 9,
    borderTopWidth: 0.5,
    borderTopColor: Colors.bg3,
  },
  progressWrap: {
    flex: 1,
    height: 2,
    backgroundColor: Colors.bg2,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.gold,
    borderRadius: 2,
  },
});
