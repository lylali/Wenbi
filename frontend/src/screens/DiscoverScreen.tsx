import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Text } from '../components/ui';
import { WorkCardSmall, WorkListItem } from '../components/reader/WorkCard';
import { Colors, Spacing, Radii } from '../theme/tokens';
import { fetchWorks } from '../services/works.service';
import { Work } from '../types';

export default function DiscoverScreen() {
  const router = useRouter();
  const [works, setWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadWorks();
  }, []);

  async function loadWorks() {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchWorks();
      setWorks(result.data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  const featured = works[0];
  const shorts = works.filter((w) => w.type === 'short').slice(0, 3);
  const novels = works.filter((w) => w.type === 'novel');

  function goToWork(id: string) {
    router.push(`/work/${id}`);
  }

  if (loading) {
    return (
      <Screen style={styles.center}>
        <ActivityIndicator color={Colors.purple} />
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen style={styles.center}>
        <Text variant="tertiary">{error}</Text>
        <TouchableOpacity onPress={loadWorks} style={styles.retryBtn}>
          <Text variant="purple">重试</Text>
        </TouchableOpacity>
      </Screen>
    );
  }

  return (
    <Screen>
      {/* Nav */}
      <View style={styles.nav}>
        <Text size="2xl" weight="medium">发现</Text>
        <View style={styles.navActions}>
          <Text size="xl" variant="tertiary">🔍</Text>
          <Text size="xl" variant="tertiary">🔔</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search bar */}
        <TouchableOpacity style={styles.search}>
          <Text variant="tertiary" size="base">搜索小说、作者...</Text>
        </TouchableOpacity>

        {/* Featured hero card */}
        {featured && (
          <TouchableOpacity
            style={styles.hero}
            onPress={() => goToWork(featured.id)}
            activeOpacity={0.9}
          >
            {/* Decorative orbs */}
            <View style={styles.heroOrb} />
            <View style={styles.heroOrb2} />

            <Text size="xs" style={styles.heroEyebrow}>本周精选</Text>
            <Text
              size="2xl"
              weight="medium"
              style={styles.heroTitle}
            >
              {featured.title}
            </Text>
            <Text size="xs" style={styles.heroSub}>
              {featured.author?.penName} · {featured.chapterCount}章 ·{' '}
              {featured.type === 'novel' ? '连载中' : '完结'}
            </Text>
            <View style={styles.heroTags}>
              <View style={styles.heroTagHi}>
                <Text size="xs" style={{ color: Colors.t0 }}>热门</Text>
              </View>
              {featured.genres.slice(0, 2).map((g) => (
                <View key={g} style={styles.heroTagNormal}>
                  <Text size="xs" style={{ color: 'rgba(255,255,255,0.6)' }}>{g}</Text>
                </View>
              ))}
            </View>
          </TouchableOpacity>
        )}

        {/* Short stories row */}
        {shorts.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text size="base" weight="medium">最新短篇</Text>
              <Text size="sm" variant="purple">全部</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.hscroll}
            >
              {shorts.map((w) => (
                <WorkCardSmall key={w.id} work={w} onPress={() => goToWork(w.id)} />
              ))}
            </ScrollView>
          </>
        )}

        {/* Novel list */}
        {novels.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text size="base" weight="medium">热门连载</Text>
              <Text size="sm" variant="purple">全部</Text>
            </View>
            {novels.map((w) => (
              <WorkListItem key={w.id} work={w} onPress={() => goToWork(w.id)} />
            ))}
          </>
        )}

        <View style={{ height: Spacing['3xl'] }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  retryBtn: { marginTop: Spacing.md },
  nav: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navActions: { flexDirection: 'row', gap: Spacing.lg },
  search: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    backgroundColor: Colors.bg1,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 0.5,
    borderColor: Colors.bg3,
  },
  hero: {
    marginHorizontal: Spacing.lg,
    marginBottom: 18,
    borderRadius: Radii.lg,
    backgroundColor: Colors.heroBase,
    padding: 20,
    overflow: 'hidden',
  },
  heroOrb: {
    position: 'absolute',
    right: -20,
    top: -20,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.heroOrb,
    opacity: 0.6,
  },
  heroOrb2: {
    position: 'absolute',
    right: 18,
    top: 16,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.heroOrb2,
  },
  heroEyebrow: {
    color: Colors.goldMd,
    letterSpacing: 2,
    marginBottom: 8,
  },
  heroTitle: {
    color: Colors.white,
    letterSpacing: -0.4,
    marginBottom: 5,
  },
  heroSub: { color: 'rgba(255,255,255,0.45)' },
  heroTags: { flexDirection: 'row', gap: 6, marginTop: 14 },
  heroTagHi: {
    backgroundColor: Colors.goldMd,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  heroTagNormal: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingBottom: 10,
  },
  hscroll: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    gap: 10,
  },
});
